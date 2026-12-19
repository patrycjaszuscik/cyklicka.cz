(function () {
  'use strict';

  const PILLARS = [
    { n: 1, c: 'var(--d1)', slug: 'hormony', posts: 10,
      cs: { name: 'Hormonální gramotnost', desc: 'Co dělá který hormon, kdy ho máš nejvíc a jak si přečíst výsledky z odběru.' },
      en: { name: 'Hormone literacy', desc: 'What each hormone does, when it peaks, and how to read your own lab results.' } },
    { n: 2, c: 'var(--d3)', slug: 'disruptory', posts: 14,
      cs: { name: 'Endokrinní disruptory', desc: 'Plasty, kosmetika, pesticidy. Co je prokázané, co se sleduje a co je strašení.' },
      en: { name: 'Endocrine disruptors', desc: 'Plastics, cosmetics, pesticides. What is established, what is watched, what is scaremongering.' } },
    { n: 3, c: 'var(--d8)', slug: 'jidlo', posts: 13,
      cs: { name: 'Jídlo a metabolismus', desc: 'Bílkoviny, krevní cukr, vláknina, železo — a odkud je vzít z normálního jídla.' },
      en: { name: 'Food & metabolism', desc: 'Protein, blood sugar, fibre, iron — and where to get them from actual food.' } },
    { n: 4, c: 'var(--d5)', slug: 'rezim', posts: 12,
      cs: { name: 'Pohyb, spánek a světlo', desc: 'Největší páky, které nejsou doplněk: zátěž, ranní světlo, regenerace, stres.' },
      en: { name: 'Movement, sleep & light', desc: 'The biggest levers that aren’t a supplement: load, morning light, recovery, stress.' } },
    { n: 5, c: 'var(--d2)', slug: 'faze-zivota', posts: 10,
      cs: { name: 'Fáze života', desc: 'Od dospívání po menopauzu. Perimenopauza začíná dřív, než čekáš.' },
      en: { name: 'Life stages', desc: 'From puberty to menopause. Perimenopause starts earlier than you think.' } },
    { n: 6, c: 'var(--d4)', slug: 'diagnozy', posts: 10,
      cs: { name: 'Diagnózy a co s nimi', desc: 'PCOS, endometrióza, štítná žláza, ferritin. Co si nechat vyšetřit a na co se ptát.' },
      en: { name: 'Conditions', desc: 'PCOS, endometriosis, thyroid, ferritin. What to get tested and what to ask.' } },
    { n: 7, c: 'var(--d7)', slug: 'mitochondrie', posts: 9,
      cs: { name: 'Mitochondrie a buněčná energie', desc: 'Proč jsi unavená, i když spíš. Jak se energie v buňce vyrábí a co ji brzdí.' },
      en: { name: 'Mitochondria & cellular energy', desc: 'Why you’re tired even when you sleep. How cells make energy, and what blocks it.' } },
    { n: 8, c: 'var(--d6)', slug: 'vyzkum', posts: 6,
      cs: { name: 'Jak číst výzkum', desc: 'Kdo studii zaplatil, co znamená „riziko o 40 % vyšší" a jak číst etiketu.' },
      en: { name: 'How to read research', desc: 'Who funded the study, what “40% higher risk” means, and how to read a label.' } }
  ];

  const POSTS = [
    { c: 'var(--d3)', art: 'tiers', read: 12, src: 31, status: 'draft',
      cs: { tag: 'Endokrinní disruptory', title: 'Endokrinní disruptory: co to je a proč se týkají hlavně žen',
            lede: 'Tři kategorie místo jednoho poplachu: co je prokázané, co se sleduje a co je marketing se strachem.' },
      en: { tag: 'Endocrine disruptors', title: 'Endocrine disruptors: what they are, and why they hit women hardest',
            lede: 'Three categories instead of one alarm: established, under watch, and fear marketing.' } },
    { c: 'var(--d2)', art: 'timeline', read: 14, src: 26, status: 'draft',
      cs: { tag: 'Fáze života', title: 'Perimenopauza začíná dřív, než čekáš — první signály',
            lede: 'Deset let před poslední menstruací se začne měnit progesteron. Většina žen to přičítá stresu.' },
      en: { tag: 'Life stages', title: 'Perimenopause starts earlier than you think — the first signals',
            lede: 'Progesterone starts shifting a decade before the last period. Most women put it down to stress.' } },
    { c: 'var(--d1)', art: 'curve', read: 11, src: 22, status: 'draft',
      cs: { tag: 'Hormonální gramotnost', title: 'Čtyři fáze cyklu: co se v těle děje den po dni',
            lede: 'Jedna křivka, čtyři hormony, 28 dní. Základ, na který navazuje všechno ostatní.' },
      en: { tag: 'Hormone literacy', title: 'The four cycle phases: what happens day by day',
            lede: 'One curve, four hormones, 28 days. The foundation everything else builds on.' } },
    { c: 'var(--d5)', art: 'bars', read: 16, src: 38, status: 'plan',
      cs: { tag: 'Pohyb, spánek a světlo', title: 'Deset změn s největším dopadem — seřazených podle síly důkazů',
            lede: 'Ne podle toho, co se dobře sdílí. Podle toho, co skutečně vyšlo v randomizovaných studiích.' },
      en: { tag: 'Movement, sleep & light', title: 'Ten highest-impact changes — ranked by strength of evidence',
            lede: 'Not by what shares well. By what actually held up in randomised trials.' } },
    { c: 'var(--d3)', art: 'leaf', read: 13, src: 29, status: 'plan',
      cs: { tag: 'Endokrinní disruptory', title: 'Pesticidy a herbicidy v jídle: co platí v EU a co si Češka může odpustit',
            lede: 'Atrazin je v EU zakázaný od roku 2004. Většina amerických poplachů se na české jídlo nevztahuje.' },
      en: { tag: 'Endocrine disruptors', title: 'Pesticides in food: what EU rules actually mean for you',
            lede: 'Atrazine has been banned in the EU since 2004. Most American alarm doesn’t apply here.' } },
    { c: 'var(--d7)', art: 'cell', read: 12, src: 24, status: 'plan',
      cs: { tag: 'Mitochondrie', title: 'Proč jsi pořád unavená, i když spíš dost',
            lede: 'Energie se nevyrábí ve svalu ani v hlavě, ale v mitochondriích. Co je brzdí a co je naopak množí.' },
      en: { tag: 'Mitochondria', title: 'Why you’re always tired even when you sleep enough',
            lede: 'Energy isn’t made in muscle or in your head — it’s made in mitochondria. What slows them, what multiplies them.' } }
  ];

  const T = {
    cs: { min: 'min čtení', srcs: 'zdrojů', articles: 'článků', draft: 'Rozpracováno', plan: 'Plánováno' },
    en: { min: 'min read', srcs: 'sources', articles: 'articles', draft: 'In draft', plan: 'Planned' }
  };

  const ART = {
    curve: '<path d="M4 54 C 14 54, 20 16, 34 14 C 48 12, 50 44, 58 40 C 66 36, 68 20, 72 26" fill="none" stroke="var(--tc)" stroke-width="2.4" stroke-linecap="round" opacity=".85"/><path d="M4 64 C 20 64, 30 62, 42 50 C 54 38, 58 30, 72 58" fill="none" stroke="var(--tc)" stroke-width="2.4" stroke-linecap="round" opacity=".4"/>',
    tiers: '<rect x="6" y="12" width="64" height="14" rx="4" fill="var(--tc)" opacity=".85"/><rect x="6" y="32" width="48" height="14" rx="4" fill="var(--tc)" opacity=".5"/><rect x="6" y="52" width="28" height="14" rx="4" fill="var(--tc)" opacity=".25"/>',
    timeline: '<line x1="8" y1="38" x2="68" y2="38" stroke="var(--tc)" stroke-width="2" opacity=".3"/><circle cx="16" cy="38" r="4.5" fill="var(--tc)" opacity=".3"/><circle cx="32" cy="38" r="6" fill="var(--tc)" opacity=".55"/><circle cx="50" cy="38" r="8" fill="var(--tc)" opacity=".85"/><circle cx="66" cy="38" r="4.5" fill="var(--tc)" opacity=".4"/>',
    bars: '<rect x="8" y="46" width="11" height="24" rx="3" fill="var(--tc)" opacity=".28"/><rect x="24" y="34" width="11" height="36" rx="3" fill="var(--tc)" opacity=".45"/><rect x="40" y="20" width="11" height="50" rx="3" fill="var(--tc)" opacity=".65"/><rect x="56" y="8" width="11" height="62" rx="3" fill="var(--tc)" opacity=".9"/>',
    leaf: '<path d="M38 68 C 38 44, 48 20, 68 10 C 70 36, 58 62, 38 68 Z" fill="var(--tc)" opacity=".7"/><path d="M38 68 C 32 48, 20 34, 8 30 C 10 50, 22 64, 38 68 Z" fill="var(--tc)" opacity=".32"/>',
    cell: '<ellipse cx="38" cy="38" rx="30" ry="19" fill="none" stroke="var(--tc)" stroke-width="2.2" opacity=".8"/><path d="M14 38 q 6 -11 12 0 q 6 11 12 0 q 6 -11 12 0 q 6 11 12 0" fill="none" stroke="var(--tc)" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>'
  };

  let lang = 'cs';

  function render() {
    const t = T[lang];

    document.getElementById('pillars').innerHTML = PILLARS.map(function (p) {
      return '<button type="button" class="pillar" style="--tc:' + p.c + '">' +
        '<span class="pillar-n">' + String(p.n).padStart(2, '0') + '</span>' +
        '<h3>' + p[lang].name + '</h3>' +
        '<p>' + p[lang].desc + '</p>' +
        '<span class="pillar-foot"><span><b>' + p.posts + '</b> ' + t.articles + '</span>' +
        '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span>' +
      '</button>';
    }).join('');

    document.getElementById('posts').innerHTML = POSTS.map(function (p) {
      return '<button type="button" class="post" style="--tc:' + p.c + '">' +
        '<span class="post-art"><svg viewBox="0 0 76 76" aria-hidden="true">' + ART[p.art] + '</svg></span>' +
        '<span class="post-copy">' +
          '<span class="post-tag">' + p[lang].tag + '</span>' +
          '<h3>' + p[lang].title + '</h3>' +
          '<p>' + p[lang].lede + '</p>' +
          '<span class="post-meta">' +
            '<span class="badge-soon">' + t[p.status] + '</span>' +
            '<span>' + p.read + ' ' + t.min + '</span>' +
            '<span class="dot"></span>' +
            '<span>' + p.src + ' ' + t.srcs + '</span>' +
          '</span>' +
        '</span>' +
      '</button>';
    }).join('');

    document.querySelectorAll('[data-cs]').forEach(function (el) {
      const v = el.getAttribute('data-' + lang);
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-cs-ph]').forEach(function (el) {
      const v = el.getAttribute('data-' + lang + '-ph');
      if (v !== null) el.placeholder = v;
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.segmented button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  document.querySelectorAll('.segmented button').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.dataset.lang; render(); });
  });

  render();
})();
