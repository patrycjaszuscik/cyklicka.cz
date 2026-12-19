# encoding: utf-8
# Renders _content/posts/*.md into standalone static article pages.
# Articles do NOT load app.js — they are plain HTML sharing app.css, so they
# weigh a few KB instead of 346 and index perfectly.
Encoding.default_external = Encoding::UTF_8
Encoding.default_internal = Encoding::UTF_8
require 'json'
require 'fileutils'
require 'cgi'

ROOT = File.expand_path(File.join(File.dirname(__FILE__), '..'))
SITE = 'https://cyklicka.cz'

def e(s) CGI.escapeHTML(s.to_s) end
def attr(s) CGI.escapeHTML(s.to_s).gsub("\n", ' ') end

# ── front matter ────────────────────────────────────────────────────────
# Deliberately a small hand-rolled subset, not YAML: top-level `key: value`,
# one level of nesting, and `[a, b]` lists. Nothing here needs more.
def parse_front(text)
  raise 'missing front matter' unless text.start_with?("---\n")
  _, fm, body = text.split(/^---\s*$\n/, 3)
  meta, cur = {}, nil
  fm.each_line do |line|
    next if line.strip.empty?
    if line =~ /\A(\S[^:]*):\s*(.*)$/
      k, v = $1, $2.strip
      cur = nil
      if v.empty?
        meta[k] = {}; cur = k
      else
        meta[k] = v =~ /\A\[(.*)\]\z/ ? $1.split(',').map(&:strip) : v.gsub(/\A["']|["']\z/, '')
      end
    elsif line =~ /\A\s+(\S[^:]*):\s*(.*)$/ && cur
      meta[cur][$1] = $2.strip.gsub(/\A["']|["']\z/, '')
    elsif line =~ /\A\s*-\s+(.*)$/ && cur
      (meta[cur] = [] unless meta[cur].is_a?(Array)) if meta[cur].is_a?(Hash) && meta[cur].empty?
      meta[cur] << $1.strip
    end
  end
  [meta, body]
end

# ── inline markdown ─────────────────────────────────────────────────────
def inline(s)
  s = e(s)
  s = s.gsub(/\[([^\]]+)\]\(([^)]+)\)/) { %{<a href="#{$2}">#{$1}</a>} }
  s = s.gsub(/\*\*(.+?)\*\*/m) { "<strong>#{$1}</strong>" }
  s = s.gsub(/(?<![\w*])\*([^*\n]+)\*(?![\w*])/) { "<em>#{$1}</em>" }
  s = s.gsub(/`([^`]+)`/) { "<code>#{$1}</code>" }
  s
end

# An inline SVG's <style> is DOCUMENT-scoped, not scoped to the SVG. Two
# figures using the same class names (.hd, .bd, ...) silently overwrite each
# other. So scope every rule under a unique root class at inline time — that
# way new figures can never collide, whatever they call their classes.
def scope_svg(svg, key)
  root = 'fg-' + key.gsub(/[^a-z0-9]+/, '-')
  svg = svg.sub(/<svg\b/) { %{<svg class="#{root}"} }
  svg.gsub(%r{<style>(.*?)</style>}m) do
    css = $1.gsub(/^([ \t]*)([^@\s][^{}]*?)[ \t]*\{/) do
      indent, sel = $1, $2
      scoped = sel.split(',').map { |s| "svg.#{root} #{s.strip}" }.join(', ')
      "#{indent}#{scoped} {"
    end
    "<style>#{css}</style>"
  end
end

# A figure ships two variants: a wide one for desktop and a 2:3 vertical one
# that is both the mobile rendering and the Pinterest pin. CSS picks.
def fig_html(figs, name, extra = '')
  f = figs[name]
  return '' unless f
  wide = f[:wide] ? %{<div class="fig-wide">#{scope_svg(f[:wide], name + "-w")}</div>} : ''
  tall = f[:tall] ? %{<div class="fig-tall">#{scope_svg(f[:tall], name + "-t")}</div>} : ''
  tall = wide.sub('fig-wide', 'fig-tall') if tall.empty?
  %{<figure class="fig #{extra}">#{wide}#{tall}</figure>}
end

# Turns one section's markdown into HTML. Lists, blockquotes, paragraphs,
# h3s and {{figure:x}} markers — that's the whole supported set.
def blocks(md, figs)
  out, buf, mode = [], [], nil
  flush = lambda do
    next if buf.empty?
    case mode
    when :ul then out << "<ul>" + buf.map { |b| "<li>#{inline(b)}</li>" }.join + "</ul>"
    when :ol then out << "<ol>" + buf.map { |b| "<li>#{inline(b)}</li>" }.join + "</ol>"
    when :bq then out << "<blockquote><p>#{inline(buf.join(' '))}</p></blockquote>"
    else          out << "<p>#{inline(buf.join(' '))}</p>"
    end
    buf, mode = [], nil
  end

  md.each_line do |raw|
    line = raw.rstrip
    if line.strip.empty?                        then flush.call
    elsif line =~ /\A\{\{figure:([a-z0-9-]+)\}\}\z/
      flush.call
      out << fig_html(figs, $1)
    elsif line =~ /\A###\s+(.*)/               then flush.call; out << "<h3>#{inline($1)}</h3>"
    elsif line =~ /\A---+\z/                   then flush.call; out << '<hr>'
    elsif line =~ /\A>\s?(.*)/                 then (flush.call if mode && mode != :bq); mode = :bq; buf << $1
    elsif line =~ /\A[-*]\s+(.*)/              then (flush.call if mode && mode != :ul); mode = :ul; buf << $1
    elsif line =~ /\A\d+\.\s+(.*)/             then (flush.call if mode && mode != :ol); mode = :ol; buf << $1
    else
      (flush.call if mode && mode != :p); mode ||= :p; buf << line.strip
    end
  end
  flush.call
  out.join("\n")
end

# ── section splitting ───────────────────────────────────────────────────
QUICK  = ['Rychlá odpověď', 'The short answer']
ACTION = ['Co s tím', 'What to actually do']
SRC    = ['Zdroje', 'Sources']

def sections(body)
  parts = body.split(/^##\s+/)
  intro = parts.shift.to_s
  secs  = parts.map do |p|
    head, rest = p.split("\n", 2)
    { head: head.to_s.strip, body: rest.to_s }
  end
  [intro, secs]
end

def render_lang(meta, body, lang, figs)
  intro, secs = sections(body)
  quick  = secs.find { |s| QUICK.include?(s[:head]) }
  action = secs.find { |s| ACTION.include?(s[:head]) }
  srcs   = secs.find { |s| SRC.include?(s[:head]) }
  main   = secs - [quick, action, srcs].compact

  t = lang == 'cs' ?
    { quick: 'Rychlá odpověď', action: 'Co s tím', srcs: 'Zdroje', more: 'Číst dál',
      rel: 'Souvisí s tím v almanachu', rev: 'Naposledy ověřeno', min: 'min čtení' } :
    { quick: 'The short answer', action: 'What to actually do', srcs: 'Sources', more: 'Read on',
      rel: 'Related in the reference', rev: 'Last reviewed', min: 'min read' }

  h = +''
  if quick
    h << %{<section class="quick"><h2>#{e(t[:quick])}</h2>#{blocks(quick[:body], figs)}</section>}
  end
  h << fig_html(figs, meta['hero_figure'], 'hero-fig')

  main.each_with_index do |s, i|
    h << %{<details class="sec"#{i.zero? ? ' open' : ''}><summary><span>#{e(s[:head])}</span></summary>} +
         %{<div class="sec-body">#{blocks(s[:body], figs)}</div></details>}
  end

  h << %{<section class="action"><h2>#{e(t[:action])}</h2>#{blocks(action[:body], figs)}</section>} if action

  rel = (meta['related'] || [])
  unless rel.empty?
    cards = rel.map do |r|
      path, cs, en = r.split('|').map(&:strip)
      %{<a class="relc" href="/#{path}/"><b>#{e(lang == 'cs' ? cs : (en || cs))}</b><span>/#{e(path)}/</span></a>}
    end
    h << %{<section class="related"><h2>#{e(t[:rel])}</h2><div class="relg">#{cards.join}</div></section>}
  end

  h << %{<section class="srcs-sec"><h2>#{e(t[:srcs])}</h2>#{blocks(srcs[:body], figs)}</section>} if srcs
  h << %{<p class="reviewed">#{e(t[:rev])}: #{e(meta['reviewed'])}</p>}
  h
end

# ── build ───────────────────────────────────────────────────────────────
made = 0
Dir[File.join(ROOT, '_content/posts/*.md')].sort.each do |file|
  meta, body = parse_front(File.read(file, encoding: 'UTF-8'))
  slug, pillar = meta['slug'], meta['pillar']
  draft = meta['status'] != 'live'

  langs = {}
  body.split(/^#\s+/).each do |chunk|
    next if chunk.strip.empty?
    tag, rest = chunk.split("\n", 2)
    langs[tag.to_s.strip.downcase] = rest.to_s if %w[CS EN].include?(tag.to_s.strip)
  end

  langs.each do |lang, text|
    figs = {}
    Dir[File.join(ROOT, "_content/figures/*.#{lang}.svg")].each do |f|
      figs[File.basename(f).sub(".#{lang}.svg", '')] = { wide: File.read(f, encoding: 'UTF-8') }
    end
    Dir[File.join(ROOT, "_content/figures/*.#{lang}.tall.svg")].each do |f|
      k = File.basename(f).sub(".#{lang}.tall.svg", '')
      (figs[k] ||= {})[:tall] = File.read(f, encoding: 'UTF-8')
    end

    m     = meta[lang] || {}
    base  = lang == 'cs' ? "blog/#{pillar}/#{slug}" : "en/blog/#{pillar}/#{slug}"
    url   = "#{SITE}/#{base}/"
    other = lang == 'cs' ? "#{SITE}/en/blog/#{pillar}/#{slug}/" : "#{SITE}/blog/#{pillar}/#{slug}/"
    title = "#{m['title']} | Cyklická"

    ld = {
      '@context' => 'https://schema.org', '@type' => ['Article', 'MedicalWebPage'],
      'headline' => m['title'], 'description' => m['lede'], 'url' => url,
      'inLanguage' => lang == 'cs' ? 'cs-CZ' : 'en',
      'dateModified' => meta['reviewed'],
      'publisher' => { '@type' => 'Organization', 'name' => 'Cyklická', 'url' => SITE }
    }

    page = +<<~HTML
      <!doctype html>
      <html lang="#{lang == 'cs' ? 'cs' : 'en'}">
      <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      #{draft ? %{<meta name="robots" content="noindex, nofollow">} : ''}
      <title>#{attr(title)}</title>
      <meta name="description" content="#{attr(m['lede'])}">
      <link rel="canonical" href="#{url}">
      <link rel="alternate" hreflang="#{lang == 'cs' ? 'en' : 'cs'}" href="#{other}">
      <link rel="alternate" hreflang="#{lang}" href="#{url}">
      <meta property="og:type" content="article">
      <meta property="og:title" content="#{attr(m['title'])}">
      <meta property="og:description" content="#{attr(m['lede'])}">
      <meta property="og:url" content="#{url}">
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Prata&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,500;1,600&display=swap">
      <link rel="stylesheet" href="/app.css">
      <link rel="stylesheet" href="/blog/blog.css">
      <link rel="stylesheet" href="/blog/article.css">
      <script type="application/ld+json">#{JSON.generate(ld)}</script>
      </head>
      <body class="art-page">
      <div class="read-bar" id="read-bar"></div>
      #{draft ? %{<div class="draft-ribbon"><b>#{lang == 'cs' ? 'Náhled — nepublikováno' : 'Preview — not published'}</b></div>} : ''}
      <header class="topbar"><div class="wrap">
        <a class="brand-mark" href="/" style="text-decoration:none">
          <svg class="moon" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="1" opacity=".3"/>
            <path d="M22.4 25.2A11 11 0 0 1 16 5a11 11 0 1 0 6.4 20.2Z" fill="currentColor"/>
            <circle cx="25.5" cy="8" r="1.5" fill="currentColor" opacity=".7"/>
          </svg><span class="brand">Cyklická</span></a>
        <div class="top-actions"><div class="segmented" role="group" aria-label="Jazyk / Language">
          <a href="#{lang == 'cs' ? url : other}" class="seg#{lang == 'cs' ? ' on' : ''}">CS</a>
          <a href="#{lang == 'cs' ? other : url}" class="seg#{lang == 'en' ? ' on' : ''}">EN</a>
        </div></div>
      </div></header>
      <main class="wrap article">
        <a class="back-link" href="/blog/">#{lang == 'cs' ? '← Magazín' : '← Magazine'}</a>
        <p class="art-tag">#{e(meta['pillar_name_' + lang] || pillar)}</p>
        <h1>#{e(m['title'])}</h1>
        <p class="art-lede">#{e(m['lede'])}</p>
        <p class="art-meta">#{e(meta['read_min'])} #{lang == 'cs' ? 'min čtení' : 'min read'}</p>
        #{render_lang(meta, text, lang, figs)}
      </main>
      <script src="/blog/article.js" defer></script>
      </body>
      </html>
    HTML

    dir = File.join(ROOT, base)
    FileUtils.mkdir_p(dir)
    File.write(File.join(dir, 'index.html'), page)
    made += 1
    puts "  #{draft ? 'draft' : 'LIVE '}  /#{base}/"
  end
end
puts "blog pages: #{made}"
