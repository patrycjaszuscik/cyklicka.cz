# encoding: utf-8
Encoding.default_external = Encoding::UTF_8
Encoding.default_internal = Encoding::UTF_8
require 'json'
require 'fileutils'
require 'cgi'

ROOT = File.expand_path('~/cyklicka-site')
SITE = 'https://cyklicka.cz'
routes = JSON.parse(File.read('/tmp/routes.json', encoding: 'UTF-8'))
tpl = File.read(File.join(ROOT, 'index.html'), encoding: 'UTF-8')

def e(s) CGI.escapeHTML(s.to_s) end
def attr(s) CGI.escapeHTML(s.to_s).gsub("\n", ' ') end

def trim(s, n)
  s = s.to_s.gsub(/\s+/, ' ').strip
  return s if s.length <= n
  cut = s[0, n]
  (cut.rindex(' ') ? cut[0, cut.rindex(' ')] : cut) + '…'
end

made = 0
urls = [[SITE + '/', '1.0']]

routes.each do |r|
  path  = r['path']
  url   = "#{SITE}/#{path}/"
  kind  = r['kind']

  case kind
  when 'item'
    title = "#{r['name']} — dávkování, formy a kde ho najdeš v jídle | Cyklická"
    desc  = trim("#{r['blurb']} Dávkování #{r['dose']}. Co to v těle dělá, s čím kombinovat a v jakých potravinách to najdeš.", 155)
    h1    = r['name']
    body  = []
    body << "<p class=\"pr-lead\">#{e(r['blurb'])}</p>"
    body << "<p><strong>Obvyklé dávkování:</strong> #{e(r['dose'])}</p>"
    body << "<p><strong>Hodí se na:</strong> #{e(r['keys'].join(', '))}</p>" unless r['keys'].empty?
    body << "<h2>Co to v těle dělá</h2><p>#{e(r['what'])}</p>"
    body << "<h2>Na co myslet</h2><p>#{e(r['note'])}</p>" if r['note'] && !r['note'].empty?
    if r['food']
      f = r['food']
      rows = f['rows'].map { |n, v| "<li>#{e(n)} — #{e(v)} #{e(f['unit'])} (#{(v.to_f / f['need'].to_f * 100).round} % denní potřeby)</li>" }
      body << "<h2>Kde to najdeš v jídle</h2><p>Na 100 g potraviny, denní potřeba #{e(f['need'])} #{e(f['unit'])}.</p><ul>#{rows.join}</ul>"
    end
    body << "<h2>Souvisí s tématy</h2><p>#{e(r['topics'].join(', '))}</p>" unless r['topics'].empty?
    ld = {
      '@context' => 'https://schema.org', '@type' => 'MedicalWebPage',
      'name' => r['name'], 'url' => url, 'inLanguage' => 'cs-CZ',
      'description' => desc,
      'about' => { '@type' => 'DietarySupplement', 'name' => r['name'],
                   'description' => r['blurb'], 'recommendedIntake' => r['dose'] },
      'audience' => { '@type' => 'PeopleAudience', 'suggestedGender' => 'female' }
    }
  when 'topic'
    title = "#{r['name']} — které živiny pomáhají | Cyklická"
    names = r['items'].map { |i| i['name'] }
    desc  = trim("#{r['name']}: které vitaminy, minerály a byliny s tím souvisí a proč. #{names.first(6).join(', ')}.", 155)
    h1    = r['name']
    body  = []
    body << "<p class=\"pr-lead\">Co se v těle děje a které živiny ti v tom pomůžou. Oblast: #{e(r['world'])}.</p>"
    lis = r['items'].map { |i|
      k = i['keys'].empty? ? '' : " — #{e(i['keys'].join(' · '))}"
      "<li><a href=\"/doplnek/#{e(i['id'])}/\"><strong>#{e(i['name'])}</strong></a>#{k}<br>#{e(i['blurb'])}</li>" }
    body << "<h2>Živiny, které s tím souvisí</h2><ul>#{lis.join}</ul>"
    ld = {
      '@context' => 'https://schema.org', '@type' => 'MedicalWebPage',
      'name' => r['name'], 'url' => url, 'inLanguage' => 'cs-CZ', 'description' => desc,
      'about' => { '@type' => 'MedicalCondition', 'name' => r['name'] },
      'audience' => { '@type' => 'PeopleAudience', 'suggestedGender' => 'female' }
    }
  when 'world'
    title = "#{r['name']} — doplňky stravy pro ženy | Cyklická"
    desc  = trim("#{r['desc']} Témata: #{r['topics'].map { |t| t['name'] }.join(', ')}.", 155)
    h1    = r['name']
    body  = ["<p class=\"pr-lead\">#{e(r['desc'])}</p>",
             "<h2>Témata v této oblasti</h2><ul>" +
             r['topics'].map { |t| "<li><a href=\"/tema/#{e(t['id'])}/\">#{e(t['name'])}</a></li>" }.join + "</ul>"]
    ld = { '@context' => 'https://schema.org', '@type' => 'CollectionPage',
           'name' => r['name'], 'url' => url, 'inLanguage' => 'cs-CZ', 'description' => desc }
  when 'phase'
    title = "#{r['name']} — co tělu pomáhá | Cyklická"
    desc  = trim("#{r['name']} (#{r['season']}): co se v těle děje a které živiny pomáhají. #{r['need']}", 155)
    h1    = "#{r['name']} — #{r['season']}"
    body  = ["<p class=\"pr-lead\">#{e(r['body'])}</p>",
             "<p><strong>#{e(r['need'])}</strong></p>",
             "<h2>Co v téhle fázi pomáhá</h2><p>#{e(r['items'].join(', '))}</p>"]
    ld = { '@context' => 'https://schema.org', '@type' => 'MedicalWebPage',
           'name' => r['name'], 'url' => url, 'inLanguage' => 'cs-CZ', 'description' => desc }
  else
    title = "Měsíční cyklus — čtyři fáze a co tělo potřebuje | Cyklická"
    desc  = trim(r['desc'], 155)
    h1    = r['name']
    body  = ["<p class=\"pr-lead\">#{e(r['desc'])}</p>",
             "<h2>Fáze cyklu</h2><ul>" +
             r['topics'].map { |t| "<li><a href=\"/cyklus/faze/#{e(t['id'])}/\">#{e(t['name'])}</a></li>" }.join + "</ul>"]
    ld = { '@context' => 'https://schema.org', '@type' => 'CollectionPage',
           'name' => r['name'], 'url' => url, 'inLanguage' => 'cs-CZ', 'description' => desc }
  end

  crumbs = { '@context' => 'https://schema.org', '@type' => 'BreadcrumbList',
    'itemListElement' => [
      { '@type' => 'ListItem', 'position' => 1, 'name' => 'Cyklická', 'item' => SITE + '/' },
      { '@type' => 'ListItem', 'position' => 2, 'name' => h1, 'item' => url } ] }

  page = tpl.dup
  page.sub!(%r{<title>.*?</title>}m, "<title>#{e(title)}</title>")
  page.sub!(%r{<meta name="description" content=".*?">}m, %{<meta name="description" content="#{attr(desc)}">})
  page.sub!(%r{<link rel="canonical" href=".*?">}, %{<link rel="canonical" href="#{url}">})
  page.sub!(%r{<meta property="og:url" content=".*?">}, %{<meta property="og:url" content="#{url}">})
  page.sub!(%r{<meta property="og:title" content=".*?">}m, %{<meta property="og:title" content="#{attr(title)}">})
  page.sub!(%r{<meta property="og:description" content=".*?">}m, %{<meta property="og:description" content="#{attr(desc)}">})
  page.sub!(%r{<meta name="twitter:title" content=".*?">}m, %{<meta name="twitter:title" content="#{attr(title)}">})
  page.sub!(%r{<meta name="twitter:description" content=".*?">}m, %{<meta name="twitter:description" content="#{attr(desc)}">})
  page.sub!('</head>', "<script type=\"application/ld+json\">#{JSON.generate(ld)}</script>\n<script type=\"application/ld+json\">#{JSON.generate(crumbs)}</script>\n</head>")

  pre = %{<div id="prerender"><article><h1>#{e(h1)}</h1>#{body.join}<p><a href="/">Zpět na Cyklickou</a></p></article></div>}
  page.sub!('</body>', pre + "\n</body>")

  dir = File.join(ROOT, path)
  FileUtils.mkdir_p(dir)
  File.write(File.join(dir, 'index.html'), page)
  made += 1
  urls << [url, kind == 'item' ? '0.8' : '0.7']
end

sm = +%{<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n}
urls.each { |u, p| sm << "  <url>\n    <loc>#{u}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>#{p}</priority>\n  </url>\n" }
sm << "</urlset>\n"
File.write(File.join(ROOT, 'sitemap.xml'), sm)

puts "pages: #{made}   sitemap urls: #{urls.length}"
