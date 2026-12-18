
(function () {

  const ICON = {
    bookmark: '<path d="M6.6 4.4h10.8v15.2l-5.4-3.9-5.4 3.9V4.4Z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M14.5 5 7.5 12l7 7"/>',
    arrow: '<path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5"/>',
    chevron: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    meal: '<path d="M5 3v7a2.5 2.5 0 0 0 5 0V3M7.5 10v11"/><path d="M18 3c-2 1.4-2.8 3.4-2.5 6.2.2 1.6 1.2 2.2 2.5 1.8V21"/>',
    fasting: '<circle cx="12" cy="12" r="8.5"/><path d="m7 17 10-10"/>',
    flask: '<path d="M9.5 3v6.4L5 16.8A3 3 0 0 0 7.6 21.4h8.8a3 3 0 0 0 2.6-4.6l-4.5-7.4V3"/><path d="M8.6 3h6.8M7.4 14.6h9.2"/>',
    trend: '<path d="M3.5 18.5 9 10l3.8 4.6L16 9.4l4.5 6.2"/><circle cx="9" cy="10" r="1.5"/><circle cx="16" cy="9.4" r="1.5"/>',
    mortar: '<path d="M4.2 10.2h15.6a7.8 7.8 0 0 1-15.6 0Z"/><path d="M12 18v3M8.6 21h6.8"/><path d="M14.8 10.2 18.6 3.4"/>',
    check: '<path d="M5 12.6 9.6 17.2 19 6.8"/>'
  };

  /* named experts get a full name, field and a link to their own work */
  const EXPERTS = {
    huberman: { n: 'Andrew Huberman, Ph.D.', r: { cs: 'neurovědec, Stanford University', en: 'neuroscientist, Stanford University' }, u: 'https://www.hubermanlab.com' },
    patrick: { n: 'Rhonda Patrick, Ph.D.', r: { cs: 'biomedicínská vědkyně', en: 'biomedical scientist' }, u: 'https://www.foundmyfitness.com' },
    sims: { n: 'Stacy Sims, Ph.D.', r: { cs: 'fyzioložka zátěže, specialistka na ženský trénink', en: 'exercise physiologist, female-athlete specialist' }, u: 'https://www.drstacysims.com' },
    asprey: { n: 'Dave Asprey', r: { cs: 'autor a podnikatel, zakladatel Bulletproof', en: 'author and entrepreneur, founder of Bulletproof' }, u: 'https://daveasprey.com' },
    sinclair: { n: 'David Sinclair, Ph.D.', r: { cs: 'genetik, Harvard Medical School', en: 'geneticist, Harvard Medical School' }, u: 'https://lifespanbook.com' }
  };

  function expertLink(key) {
    const e = EXPERTS[key];
    if (!e) return '';
    return '<a class="expert" href="' + e.u + '" target="_blank" rel="noopener noreferrer">' +
      '<b>' + e.n + '</b><span>' + e.r[lang] + '</span></a>';
  }

  /* which experts are quoted in each supplement's biohacking view */
  const CITED = {
    'vitamin-d3': ['patrick'], 'omega-3': ['patrick'], magnesium: ['huberman'],
    creatine: ['sims', 'patrick'], protein: ['sims'], glycine: ['huberman'],
    taurine: ['patrick'], nad: ['sinclair', 'asprey'], collagen: ['patrick']
  };

  const PERSPECTIVES = [
    { id: 'clinical', icon: 'flask', color: 'var(--accent)', label: 'pClinical', sub: 'pClinicalSub' },
    { id: 'biohack', icon: 'trend', color: 'var(--accent)', label: 'pBiohack', sub: 'pBiohackSub' },
    { id: 'folk', icon: 'mortar', color: 'var(--accent)', label: 'pFolk', sub: 'pFolkSub' }
  ];

  /* monochrome glyph system — inherits the surrounding colour */
  const GLYPH = {
    wStage: '<circle cx="24" cy="24" r="15"/><path d="M24 9a15 15 0 0 1 0 30"/><circle cx="24" cy="24" r="4"/>',
    wBody: '<circle cx="24" cy="9" r="5"/><path d="M15.5 20.5c0-3.6 3.6-6 8.5-6s8.5 2.4 8.5 6c0 5-3.4 7-3.4 11.5 0 3.8 2.3 6 2.3 10.5H16.6c0-4.5 2.3-6.7 2.3-10.5 0-4.5-3.4-6.5-3.4-11.5Z"/>',
    wHealth: '<path d="M24 41S8 30.5 8 20.5A8 8 0 0 1 24 16a8 8 0 0 1 16 4.5C40 30.5 24 41 24 41Z"/><path d="M12 23.5h6l3-5.5 4.5 11 3-5.5h7"/>',
    wHerbs: '<path d="M24 42V19"/><path d="M22.5 27c-7-1.5-11-6-12-13 7 1.5 11 6 12 13Z"/><path d="M25.5 23c7-1.5 11-6 12-13-7 1.5-11 6-12 13Z"/><circle cx="24" cy="12" r="5"/>',
    wLife: '<circle cx="30" cy="10" r="5"/><path d="M27 18c-4 1-7 4-9 8l-6 3M27 18c4 0 6 2 7 6l4 4M21 28l-1 8-6 6M26 29l6 5 1 9"/>',
    compass: '<circle cx="24" cy="24" r="17"/><path d="m31.5 16.5-4.5 10.5-10.5 4.5 4.5-10.5 10.5-4.5Z"/><circle cx="24" cy="24" r="2.5"/>',
    teens: '<path d="M24 42V21"/><path d="M22.5 25c-.5-8-5.5-13-14-14 .5 8.5 5.5 13.5 14 14Z"/><path d="M25.5 20c.5-8.5 5.5-13.5 14-14-.5 9-5.5 14-14 14Z"/>',
    cycle: '<circle cx="24" cy="24" r="16" stroke-dasharray="3 6"/><path d="M24 15c4 5 6.5 8.5 6.5 11.5a6.5 6.5 0 0 1-13 0c0-3 2.5-6.5 6.5-11.5Z"/>',
    fertility: '<circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="4"/><path d="M24 6v4M24 38v4M6 24h4M38 24h4M11 11l3 3M34 34l3 3M37 11l-3 3M14 34l-3 3"/>',
    pregnancy: '<circle cx="18" cy="10" r="5"/><path d="M18 17c-1 4-1 7 0 9"/><circle cx="25" cy="31" r="11"/><path d="M15 25c-4 6-3 12 1 17"/><circle cx="26" cy="31" r="4"/>',
    postpartum: '<circle cx="17" cy="12" r="6"/><path d="M9 42c0-9 4-14 8-14s8 5 8 14"/><circle cx="33" cy="26" r="5"/><path d="M26 42c0-6 3-9 7-9s7 3 7 9"/><path d="M23 23c3-2 6-2.5 9-1.5"/>',
    adult25: '<circle cx="24" cy="24" r="5"/><path d="M24 19c0-6 2-9 0-14-2 5 0 8 0 14ZM24 29c0 6-2 9 0 14 2-5 0-8 0-14ZM19 24c-6 0-9-2-14 0 5 2 8 0 14 0ZM29 24c6 0 9 2 14 0-5-2-8 0-14 0Z"/>',
    peri: '<circle cx="9" cy="24" r="5"/><circle cx="24" cy="24" r="10"/><path d="M24 14a10 10 0 0 1 0 20Z" fill="currentColor" stroke="none"/><circle cx="39" cy="24" r="5" fill="currentColor" stroke="none"/>',
    meno: '<path d="M11 29a13 13 0 0 1 26 0"/><path d="M5 29h38"/><path d="M24 5v5M10 11l3.5 3.5M38 11l-3.5 3.5M3 24h5M40 24h5"/><path d="M12 36h9M27 36h9"/>',
    skin: '<path d="M24 6c8 9.5 12.5 15.5 12.5 21.5a12.5 12.5 0 1 1-25 0C11.5 21.5 16 15.5 24 6Z"/><path d="M18 28a6 6 0 0 0 4.5 7"/>',
    hair: '<path d="M15 9c-6 8.5-7 21-3 34M24 6c-3 9.5-3 22.5 0 36M33 9c6 8.5 7 21 3 34"/>',
    bone: '<path d="M18 30 30 18"/><circle cx="14.5" cy="30" r="5"/><circle cx="18.5" cy="34" r="5"/><circle cx="29.5" cy="14.5" r="5"/><circle cx="33.5" cy="18.5" r="5"/>',
    muscle: '<path d="M10 19c5-4 12-4 16.5 0 4.5 4.5 7.5 7.5 10.5 8.5 3 1 3 4.5.5 6.5-3.5 2.5-9 2-13-.5-1 4.5-4.5 7-9 7-6 0-10-4.5-10-11 0-4.5 1.5-8 4.5-10.5Z"/>',
    gut: '<path d="M14 7v11a6 6 0 0 0 12 0v-2a6 6 0 0 1 12 0v9a15 15 0 0 1-15 15h-5"/>',
    heart: '<path d="M24 41S8 30.5 8 20.5A8 8 0 0 1 24 16a8 8 0 0 1 16 4.5C40 30.5 24 41 24 41Z"/><path d="M12 23.5h6l3-5.5 4.5 11 3-5.5h7"/>',
    nerves: '<circle cx="18" cy="24" r="7"/><path d="M11 21 4 16M11 28l-6 5M18.5 17 15 8M19 31l-2.5 9M25 24h10"/><circle cx="39" cy="24" r="5"/>',
    immunity: '<path d="M24 5 39 11v11.5C39 31 32.5 38 24 41c-8.5-3-15-10-15-18.5V11L24 5Z"/><path d="M24 32s-7-4.5-7-9a4 4 0 0 1 7-2.3 4 4 0 0 1 7 2.3c0 4.5-7 9-7 9Z"/>',
    hormonal: '<circle cx="24" cy="24" r="15" stroke-dasharray="46 26"/><circle cx="24" cy="24" r="8.5" stroke-dasharray="27 17"/><circle cx="24" cy="24" r="3"/>',
    mood: '<path d="M24 41c-5-8.5-5-15.5 0-23.5 5 8 5 15 0 23.5Z"/><path d="M24 41c7.5 0 13.5-4.5 13.5-10-5-2-9.5 0-13.5 10ZM24 41c-7.5 0-13.5-4.5-13.5-10 5-2 9.5 0 13.5 10Z"/>',
    sleep: '<path d="M39 29A15 15 0 0 1 20 10 15 15 0 1 0 39 29Z"/><path d="m35 6 1.2 3.4L39.6 11l-3.4 1.2L35 15.6l-1.2-3.4L30.4 11l3.4-1.2L35 6Z"/>',
    energy: '<path d="M28 4 13 26h8.5l-1.5 18L35 22h-8.5L28 4Z"/>',
    reproductive: '<circle cx="24" cy="18" r="10"/><path d="M24 28v13M18 36h12"/>',
    adaptogens: '<path d="M24 12c4.5 0 8 3.5 8 7.5 0 5-3 7.5-3 11.5 0 3-2 5.5-5 5.5s-5-2.5-5-5.5c0-4-3-6.5-3-11.5 0-4 3.5-7.5 8-7.5Z"/><path d="M21 35c-2 4.5-5.5 7-10 8 1-4.5 4.5-7.5 10-8ZM27 35c2 4.5 5.5 7 10 8-1-4.5-4.5-7.5-10-8Z"/><path d="M24 12c-1-4.5 1-8 5.5-9 .5 4.5-1.5 8-5.5 9Z"/>',
    herbsHormone: '<path d="M24 42V18"/><path d="M22.5 30c-6-1.5-9.5-5-10.5-11 6 1.5 9.5 5 10.5 11ZM25.5 26c6-1.5 9.5-5 10.5-11-6 1.5-9.5 5-10.5 11Z"/><circle cx="24" cy="11" r="5"/><circle cx="17" cy="15.5" r="3.5"/><circle cx="31" cy="15.5" r="3.5"/>',
    herbsCalm: '<path d="M24 42V23"/><ellipse cx="24" cy="13" rx="5.5" ry="10"/><path d="M22.5 32c-5-1-8-4-9-9 5 1 8 4 9 9ZM25.5 36c5-1 8-4 9-9-5 1-8 4-9 9Z"/>',
    strength: '<rect x="18" y="20" width="12" height="8" rx="4"/><rect x="9" y="15" width="8" height="18" rx="4"/><rect x="31" y="15" width="8" height="18" rx="4"/><path d="M5 20v8M43 20v8"/>',
    hiit: '<circle cx="24" cy="28" r="14"/><path d="M13 28h5l3-5.5 4.5 11 3-5.5h6.5"/><path d="M20 6h8M24 10v4M36.5 13.5 40 10"/>',
    recovery: '<circle cx="24" cy="24" r="14" stroke-dasharray="62 26"/><path d="m32 7 6 4-6 4"/><path d="M24 33s-7-4.5-7-9a4 4 0 0 1 7-2.3 4 4 0 0 1 7 2.3c0 4.5-7 9-7 9Z"/>',
    stress: '<circle cx="24" cy="21" r="13"/><path d="M24 21a4 4 0 1 1-3.5-4 7.5 7.5 0 1 0 8 8.5"/><path d="M14 39c4 3 16 3 20 0"/>',
    calm: '<circle cx="24" cy="24" r="15"/><path d="M13 24c3-4 6-4 9 0s6 4 9 0"/><path d="M15 31c2.5-3.5 5-3.5 7.5 0"/>',
    plate: '<circle cx="24" cy="26" r="15"/><circle cx="24" cy="26" r="9"/><path d="M8 7v9a3 3 0 0 0 6 0V7M11 16v10"/>',
    tired: '<rect x="6" y="16" width="30" height="16" rx="5"/><path d="M40 21.5v5"/><rect x="11" y="21" width="6" height="6" rx="2" fill="currentColor" stroke="none"/>',
    insomnia: '<path d="M33 31A13.5 13.5 0 0 1 17 15 13.5 13.5 0 1 0 33 31Z"/><path d="M32 7h7l-7 8h7"/><path d="M41 19h4.5l-4.5 5.5h4.5"/>',
    overwhelm: '<path d="M7 15c8.5 0 8.5 8 0 8s-8.5 8 0 8"/><path d="M15 31h26"/><path d="M15 15c6-4 12.5-4 18.5 0"/>',
    pms: '<circle cx="24" cy="24" r="15" stroke-dasharray="4 6"/><path d="M24 16c3.5 4.5 5.5 7.5 5.5 10a5.5 5.5 0 0 1-11 0c0-2.5 2-5.5 5.5-10Z"/>',
    flashes: '<path d="M24 7c6 7.5 9.5 11.5 9.5 15.5a9.5 9.5 0 0 1-19 0c0-2.2 1-4.3 3.2-6.3 0 3.2 2 4.2 3.2 3.1 1.2-1.1-1-6.3 3.1-12.3Z"/><path d="M7 36c2-2 4-2 6 0s4 2 6 0M29 36c2-2 4-2 6 0s4 2 6 0"/>',
    mirror: '<ellipse cx="24" cy="19" rx="12" ry="14"/><path d="M24 33v9M18 42h12"/><path d="m33 9 1.3 3.5 3.5 1.3-3.5 1.3L33 18.6l-1.3-3.5-3.5-1.3 3.5-1.3L33 9Z"/>',
    joint: '<path d="M14 6v10.5a8 8 0 0 0 8 8h4a8 8 0 0 1 8 8V42"/><circle cx="24" cy="24" r="5.5"/>',
    none: '<circle cx="24" cy="24" r="15"/><path d="M16 24h16"/>'
  };
  const art = (k) => '<svg class="art" viewBox="0 0 48 48" aria-hidden="true">' + (GLYPH[k] || GLYPH.none) + '</svg>';

  const svg = (k, cls) => '<svg class="' + (cls || 'icon') + '" viewBox="0 0 24 24">' + (ICON[k] || '') + '</svg>';

  /* ═══ taxonomy ═══ */
  const WORLDS = [
    { id: 'cycle', special: 'cycle', color: 'var(--d1)',
      cs: { name: 'Měsíční cyklus', desc: 'Čtyři fáze, čtyři různé potřeby. Co tělu chybí kdy.' },
      en: { name: 'Monthly cycle', desc: 'Four phases, four different needs. What to take when.' } },
    { id: 'stage', art: 'wStage', color: 'var(--d2)',
      cs: { name: 'Fáze života', desc: 'Od prvního cyklu po menopauzu — tělo chce v každé fázi něco jiného.' },
      en: { name: 'Life stage', desc: 'From the first cycle to menopause — the body asks for different things.' } },
    { id: 'body', art: 'wBody', color: 'var(--d3)',
      cs: { name: 'Tělo', desc: 'Pleť, vlasy, kosti, svaly, trávení.' },
      en: { name: 'Body', desc: 'Skin, hair, bones, muscles, digestion.' } },
    { id: 'health', art: 'wHealth', color: 'var(--d4)',
      cs: { name: 'Zdraví', desc: 'Srdce, nervy, imunita, hormony, spánek.' },
      en: { name: 'Health', desc: 'Heart, nerves, immunity, hormones, sleep.' } },
    { id: 'herbs', art: 'wHerbs', color: 'var(--d6)',
      cs: { name: 'Byliny a adaptogeny', desc: 'Rostlinná podpora — co umí a kde být opatrná.' },
      en: { name: 'Herbs & adaptogens', desc: 'Plant support — what it can do, and where to be careful.' } },
    { id: 'life', art: 'wLife', color: 'var(--d5)',
      cs: { name: 'Životní styl', desc: 'Sport, HIIT, regenerace, stres.' },
      en: { name: 'Lifestyle', desc: 'Sport, HIIT, recovery, stress.' } }
  ];

  const TOPICS = [
    { id: 'teens', world: 'stage', art: 'teens', cs: { name: 'Dospívání', sub: '13–24' }, en: { name: 'Teens', sub: '13–24' } },
    { id: 'cycle', world: 'stage', art: 'cycle', cs: { name: 'Menstruační cyklus', sub: 'PMS, křeče' }, en: { name: 'Monthly cycle', sub: 'PMS, cramps' } },
    { id: 'preconception', world: 'stage', art: 'fertility', cs: { name: 'Před otěhotněním', sub: 'plodnost' }, en: { name: 'Pre-pregnancy', sub: 'fertility' } },
    { id: 'pregnancy', world: 'stage', art: 'pregnancy', cs: { name: 'Těhotenství' }, en: { name: 'Pregnancy' } },
    { id: 'postpartum', world: 'stage', art: 'postpartum', cs: { name: 'Po porodu', sub: 'kojení' }, en: { name: 'Postpartum', sub: 'nursing' } },
    { id: 'adult25', world: 'stage', art: 'adult25', cs: { name: 'Dospělost', sub: '25–40' }, en: { name: 'Adult years', sub: '25–40' } },
    { id: 'peri', world: 'stage', art: 'peri', cs: { name: 'Perimenopauza', sub: '40+' }, en: { name: 'Perimenopause', sub: '40+' } },
    { id: 'meno', world: 'stage', art: 'meno', cs: { name: 'Menopauza', sub: '50+' }, en: { name: 'Menopause', sub: '50+' } },
    { id: 'skin', world: 'body', art: 'skin', cs: { name: 'Pleť' }, en: { name: 'Skin' } },
    { id: 'acne', world: 'body', art: 'skin', cs: { name: 'Akné', sub: 'hormonální pleť' }, en: { name: 'Acne', sub: 'hormonal skin' } },
    { id: 'hair', world: 'body', art: 'hair', cs: { name: 'Vlasy a nehty' }, en: { name: 'Hair & nails' } },
    { id: 'bone', world: 'body', art: 'bone', cs: { name: 'Kosti a klouby' }, en: { name: 'Bones & joints' } },
    { id: 'muscle', world: 'body', art: 'muscle', cs: { name: 'Svaly' }, en: { name: 'Muscles' } },
    { id: 'gut', world: 'body', art: 'gut', cs: { name: 'Trávení' }, en: { name: 'Digestion' } },
    { id: 'heart', world: 'health', art: 'heart', cs: { name: 'Srdce a cévy' }, en: { name: 'Heart' } },
    { id: 'nerves', world: 'health', art: 'nerves', cs: { name: 'Nervový systém' }, en: { name: 'Nervous system' } },
    { id: 'immunity', world: 'health', art: 'immunity', cs: { name: 'Imunita' }, en: { name: 'Immunity' } },
    { id: 'hormonal', world: 'health', art: 'hormonal', cs: { name: 'Hormony' }, en: { name: 'Hormones' } },
    { id: 'mind', world: 'health', art: 'mood', cs: { name: 'Mysl a nálada' }, en: { name: 'Mind & mood' } },
    { id: 'sleep', world: 'health', art: 'sleep', cs: { name: 'Spánek' }, en: { name: 'Sleep' } },
    { id: 'energy', world: 'health', art: 'energy', cs: { name: 'Energie' }, en: { name: 'Energy' } },
    { id: 'mito', world: 'health', art: 'energy', cs: { name: 'Mitochondrie', sub: 'buněčná energie' }, en: { name: 'Mitochondria', sub: 'cellular energy' } },
    { id: 'pcos', world: 'health', art: 'hormonal', cs: { name: 'PCOS', sub: 'syndrom polycystických vaječníků' }, en: { name: 'PCOS', sub: 'polycystic ovary syndrome' } },
    { id: 'endo', world: 'health', art: 'reproductive', cs: { name: 'Endometrióza', sub: 'bolest, záněty' }, en: { name: 'Endometriosis', sub: 'pain, inflammation' } },
    { id: 'thyroid', world: 'health', art: 'hormonal', cs: { name: 'Štítná žláza', sub: 'hypo i hyper' }, en: { name: 'Thyroid', sub: 'under and over' } },
    { id: 'poi', world: 'health', art: 'meno', cs: { name: 'Předčasná menopauza', sub: 'POI, do 40 let' }, en: { name: 'Early menopause', sub: 'POI, before 40' } },
    { id: 'mushrooms', world: 'herbs', art: 'adaptogens', cs: { name: 'Léčivé houby', sub: 'reishi, korálovec, cordyceps' }, en: { name: 'Medicinal mushrooms', sub: 'reishi, lion\'s mane, cordyceps' } },
    { id: 'adaptogens', world: 'herbs', art: 'adaptogens', cs: { name: 'Adaptogeny', sub: 'stres, výkon' }, en: { name: 'Adaptogens', sub: 'stress, performance' } },
    { id: 'herbsHormone', world: 'herbs', art: 'herbsHormone', cs: { name: 'Byliny pro hormony', sub: 'cyklus, přechod' }, en: { name: 'Hormone herbs', sub: 'cycle, menopause' } },
    { id: 'herbsCalm', world: 'herbs', art: 'herbsCalm', cs: { name: 'Byliny pro klid', sub: 'spánek, nervy' }, en: { name: 'Calming herbs', sub: 'sleep, nerves' } },
    { id: 'strength', world: 'life', art: 'strength', cs: { name: 'Silový trénink' }, en: { name: 'Strength training' } },
    { id: 'hiit', world: 'life', art: 'hiit', cs: { name: 'HIIT a vytrvalost' }, en: { name: 'HIIT & endurance' } },
    { id: 'recovery', world: 'life', art: 'recovery', cs: { name: 'Regenerace' }, en: { name: 'Recovery' } },
    { id: 'stress', world: 'life', art: 'stress', cs: { name: 'Stres a vyhoření' }, en: { name: 'Stress & burnout' } }
  ];

  /* ═══ items — dose is structured, not a sentence ═══ */
  const ITEMS = [
    { id: 'vitamin-d3', art: 'immunity', key: 'immunity', tier: 'core', when: 'any', food: 'with', ev: 3,
      d: { v: '800–2 000', u: 'IU', per: 'winterDaily' },
      topics: ['teens','adult25','peri','meno','pregnancy','bone','immunity','mind','pcos','poi','thyroid'],
      cs: { name: 'Vitamin D3', blurb: 'Pomáhá tělu vstřebat vápník, podporuje imunitu a náladu. Přes zimu ho má většina z nás málo.', note: 'Kolik potřebujete, závisí na slunci a typu pleti. Před vyššími dávkami je fajn nechat si změřit hladinu.' },
      en: { name: 'Vitamin D3', blurb: 'Helps the body absorb calcium, and supports immunity and mood. Most of us run low in winter.', note: 'How much you need depends on sun and skin tone. Worth testing before going higher.' } },

    { id: 'magnesium', art: 'sleep', key: 'sleep', tier: 'core', when: 'evening', food: 'any', ev: 3,
      d: { v: '200–400', u: 'mg', per: 'daily' },
      topics: ['cycle','adult25','peri','meno','sleep','mind','muscle','recovery','stress','pcos','endo'],
      cs: { name: 'Hořčík', blurb: 'Uvolňuje napjaté svaly, menstruační křeče a večerní neklid v hlavě.', note: 'Citrát může ve vyšších dávkách projímat. Glycinát je k trávení šetrnější.' },
      en: { name: 'Magnesium', blurb: 'Loosens tense muscles, period cramps, and a restless mind in the evening.', note: 'Citrate can loosen stools at higher doses. Glycinate is gentler.' } },

    { id: 'iron', art: 'energy', key: 'energy', tier: 'core', when: 'morning', food: 'empty', ev: 3,
      d: { v: '18', u: 'mg', per: 'daily' },
      topics: ['teens','cycle','preconception','pregnancy','postpartum','adult25','energy','hiit','thyroid'],
      cs: { name: 'Železo', blurb: 'Nahrazuje to, co odnese menstruace. Nízké železo bývá nejčastější důvod, proč jste pořád unavená.', note: 'Berte s vitaminem C a mimo kávu či čaj. Nejdřív si ale nechte změřit krev — železo navíc tělu nesvědčí.' },
      en: { name: 'Iron', blurb: 'Replaces what your period takes. Low iron is the most common reason for constant tiredness.', note: 'Take with vitamin C, away from coffee or tea. Test first — extra iron is not harmless.' } },

    { id: 'omega-3', art: 'heart', key: 'heart', tier: 'core', when: 'any', food: 'with', ev: 3,
      d: { v: '250–1 000', u: 'mg', per: 'daily' },
      topics: ['pregnancy','postpartum','adult25','peri','meno','heart','mind','skin','nerves','recovery','pcos','endo','acne'],
      cs: { name: 'Omega-3', blurb: 'Podporuje srdce, mozek, náladu i pokožku. Jedna z mála věcí, které dávají smysl v každém věku.', note: 'Z řas je rostlinná varianta. U rybího oleje hledejte nezávislé testování na těžké kovy.' },
      en: { name: 'Omega-3', blurb: 'Supports heart, brain, mood, and skin. One of the few things that make sense at any age.', note: 'Algae oil is the plant version. For fish oil, look for third-party testing.' } },

    { id: 'b12', art: 'energy', key: 'energy', tier: 'core', when: 'morning', food: 'any', ev: 3,
      d: { v: '2,4–100', u: 'µg', per: 'daily' },
      topics: ['teens','adult25','peri','meno','energy','nerves','mind'],
      cs: { name: 'Vitamin B12', blurb: 'Drží v chodu nervy a přeměnu jídla na energii. Z rostlin ho nezískáte.', note: 'Pokud nejíte maso nebo berete léky na žaludeční kyselinu, hladinu si čas od času zkontrolujte.' },
      en: { name: 'Vitamin B12', blurb: 'Keeps nerves running and turns food into energy. Plants do not provide it.', note: 'If you skip meat or take acid-reducing medication, check your levels now and then.' } },

    { id: 'protein', art: 'muscle', key: 'strength', tier: 'core', when: 'any', food: 'any', ev: 3,
      d: { v: '1,4–2', u: 'g/kg', per: 'daily' },
      topics: ['strength','hiit','recovery','muscle','peri','meno','postpartum'],
      cs: { name: 'Bílkoviny', blurb: 'Nejdůležitější stavební materiál pro svaly, vlasy i hormony. Potřeba roste s tréninkem a s věkem.', note: 'Prášek jen doplňuje jídlo. Po čtyřicítce svaly reagují hůř, proto potřeba stoupá.' },
      en: { name: 'Protein', blurb: 'The key building material for muscle, hair, and hormones. Needs rise with training and age.', note: 'Powder only tops up real food. After 40 muscle responds less, so the need goes up.' } },

    { id: 'folate', art: 'reproductive', key: 'pregnancy', tier: 'core', when: 'any', food: 'any', ev: 3,
      d: { v: '400–800', u: 'µg', per: 'daily' },
      topics: ['preconception','pregnancy'],
      cs: { name: 'Kyselina listová', blurb: 'Jedna z mála věcí, kterou je dobré začít užívat ještě před otěhotněním — chrání vývoj nervové trubice.', note: 'Metylovaná forma (metylfolát) může některým ženám vyhovovat lépe.' },
      en: { name: 'Folate (B9)', blurb: 'One of the few things worth starting before you conceive — it protects neural tube development.', note: 'The methylated form may suit some women better.' } },

    { id: 'creatine', art: 'strength', key: 'strength', tier: 'core', when: 'any', food: 'any', ev: 3,
      d: { v: '3–5', u: 'g', per: 'daily' },
      topics: ['strength','hiit','muscle','peri','meno','mind','adult25','recovery'],
      cs: { name: 'Kreatin', blurb: 'Nejlépe prozkoumaný doplněk pro sílu. U žen se navíc zkoumá pro energii mozku v přechodu.', note: 'Nedělá „vodu pod kůží". Užívá se každý den, na čase nezáleží.' },
      en: { name: 'Creatine', blurb: 'The best-researched supplement for strength. In women it is also studied for brain energy.', note: 'It does not cause puffiness. Take it daily — timing does not matter.' } },

    { id: 'calcium', art: 'bone', key: 'bone', tier: 'support', when: 'any', food: 'with', ev: 3,
      d: { v: '1 000–1 200', u: 'mg', per: 'daily' },
      topics: ['teens','peri','meno','bone','pregnancy','poi'],
      cs: { name: 'Vápník', blurb: 'Kosti se budují do třicítky a pak je potřeba je udržet — hlavně když začne klesat estrogen.', note: 'Nejdřív strava. Velké dávky rozdělte do dne, vstřebají se lépe.' },
      en: { name: 'Calcium', blurb: 'Bone is built before 30 and then needs keeping — especially as estrogen falls.', note: 'Food first. Split large doses across the day.' } },

    { id: 'vitamin-c', art: 'immunity', key: 'immunity', tier: 'support', when: 'any', food: 'any', ev: 3,
      d: { v: '65–90', u: 'mg', per: 'daily' },
      topics: ['teens','adult25','immunity','skin','hiit'],
      cs: { name: 'Vitamin C', blurb: 'Antioxidant, který navíc pomáhá vstřebat železo a tvořit kolagen.', note: 'Nad 2 000 mg denně už jen zatěžuje trávení.' },
      en: { name: 'Vitamin C', blurb: 'An antioxidant that also helps absorb iron and build collagen.', note: 'Above 2,000 mg a day it only upsets digestion.' } },

    { id: 'zinc', art: 'immunity', key: 'immunity', tier: 'support', when: 'evening', food: 'with', ev: 2,
      d: { v: '8–11', u: 'mg', per: 'daily' },
      topics: ['teens','preconception','immunity','skin','hair','thyroid','pcos','acne'],
      cs: { name: 'Zinek', blurb: 'Podporuje imunitu, hojení pleti a hormony, které řídí pravidelný cyklus.', note: 'Zinek a měď soutěží ve střevě o stejný přenašeč, takže dlouhodobě vysoké dávky zinku mohou měď vytlačit. Nad 25 mg denně se proto hlídá poměr zinek : měď, obvykle 10–15 : 1.' },
      en: { name: 'Zinc', blurb: 'Supports immunity, skin healing, and the hormones behind a regular cycle.', note: 'High doses long-term deplete copper — a balanced multivitamin is safer.' } },

    { id: 'b6', art: 'hormonal', key: 'cycle', tier: 'support', when: 'morning', food: 'with', ev: 2,
      d: { v: '1,3–10', u: 'mg', per: 'daily' },
      topics: ['cycle','pregnancy','mind','hormonal','endo'],
      cs: { name: 'Vitamin B6', blurb: 'Podílí se na tvorbě serotoninu. Zkoumaný na PMS i na ranní nevolnost.', note: 'Dlouhodobě nad 50 mg denně může dráždit nervy — vyšší dávky jen krátce a s lékařem.' },
      en: { name: 'Vitamin B6', blurb: 'Involved in making serotonin. Studied for PMS and morning sickness.', note: 'Above 50 mg daily long-term can irritate nerves — short term only, with a doctor.' } },

    { id: 'iodine', art: 'hormonal', key: 'hormonal', tier: 'support', when: 'morning', food: 'any', ev: 3,
      d: { v: '150–220', u: 'µg', per: 'daily' },
      topics: ['preconception','pregnancy','hormonal','thyroid'],
      cs: { name: 'Jód', blurb: 'Štítná žláza ho potřebuje, aby vyrobila hormony. V těhotenství řídí vývoj mozku dítěte.', note: 'Málo i moc škodí stejně — nekombinujte více zdrojů najednou.' },
      en: { name: 'Iodine', blurb: 'The thyroid needs it to make hormones. In pregnancy it drives fetal brain development.', note: 'Too little and too much both harm — do not stack sources.' } },

    { id: 'choline', art: 'reproductive', key: 'pregnancy', tier: 'support', when: 'any', food: 'with', ev: 2,
      d: { v: '450', u: 'mg', per: 'daily' },
      topics: ['pregnancy','preconception','nerves'],
      cs: { name: 'Cholin', blurb: 'Stavební kámen mozku miminka a jedna z nejčastěji chybějících živin v těhotenství.', note: 'Ve stravě ho nejvíc najdete ve vejcích.' },
      en: { name: 'Choline', blurb: 'A building block of the baby\'s brain and one of the most missed nutrients in pregnancy.', note: 'Eggs are the richest food source.' } },

    { id: 'k2', art: 'bone', key: 'bone', tier: 'support', when: 'any', food: 'with', ev: 2,
      d: { v: '90–120', u: 'µg', per: 'daily' },
      topics: ['peri','meno','bone','heart','poi'],
      cs: { name: 'Vitamin K2', blurb: 'Pomáhá poslat vápník do kostí místo do cév. Dobře se doplňuje s vitaminem D.', note: 'Pokud berete léky na ředění krve, nejdřív se zeptejte lékaře.' },
      en: { name: 'Vitamin K2', blurb: 'Helps send calcium into bone instead of arteries. Pairs well with vitamin D.', note: 'Ask your doctor first if you take blood thinners.' } },

    { id: 'collagen', art: 'skin', key: 'skin', tier: 'support', when: 'any', food: 'any', ev: 2,
      d: { v: '2,5–15', u: 'g', per: 'daily' },
      topics: ['adult25','peri','meno','skin','bone','recovery','hair','poi'],
      cs: { name: 'Kolagen', blurb: 'Podpora pružnosti pleti a pohodlí kloubů ve chvíli, kdy vlastní tvorba zpomaluje.', note: 'Nejlepší důkazy má hydratace pleti. Účinek se buduje 8–12 týdnů, ne přes noc.' },
      en: { name: 'Collagen', blurb: 'Supports skin elasticity and joint comfort as your own production slows.', note: 'Best evidence is for skin hydration. It builds over 8–12 weeks, not overnight.' } },

    { id: 'biotin', art: 'hair', key: 'hair', tier: 'support', when: 'any', food: 'any', ev: 1,
      d: { v: '30', u: 'µg', per: 'daily' },
      topics: ['teens','adult25','hair','postpartum'],
      cs: { name: 'Biotin', blurb: 'Součást keratinu, ze kterého jsou vlasy a nehty. Pomáhá hlavně tam, kde opravdu chybí.', note: 'Vysoké dávky zkreslují krevní testy štítné žlázy — zmiňte je před odběrem.' },
      en: { name: 'Biotin', blurb: 'Part of the keratin in hair and nails. It mainly helps if you are actually short.', note: 'High doses skew thyroid blood tests — mention it before testing.' } },

    { id: 'probiotics', art: 'gut', key: 'gut', tier: 'support', when: 'morning', food: 'empty', ev: 2,
      d: { v: '1–20', u: 'mld. CFU', per: 'daily' },
      topics: ['pregnancy','postpartum','adult25','gut','immunity','skin','endo','acne'],
      cs: { name: 'Probiotika', blurb: 'Podpora střevní rovnováhy a se správnými kmeny i poševního mikrobiomu.', note: 'Důležitější než počet bakterií je konkrétní kmen — hledejte ten zkoumaný pro váš cíl.' },
      en: { name: 'Probiotics', blurb: 'Support gut balance and, with the right strains, the vaginal microbiome.', note: 'The strain matters more than the count — look for one studied for your goal.' } },

    { id: 'coq10', art: 'energy', key: 'energy', tier: 'support', when: 'morning', food: 'with', ev: 2,
      d: { v: '100–200', u: 'mg', per: 'daily' },
      topics: ['preconception','peri','meno','heart','energy','hiit','pcos'],
      cs: { name: 'Koenzym Q10', blurb: 'Pohání energii v buňkách. Zkoumaný pro kvalitu vajíček i zdraví srdce.', note: 'Forma ubichinol se po čtyřicítce obvykle vstřebává lépe.' },
      en: { name: 'CoQ10', blurb: 'Powers energy inside cells. Studied for egg quality and heart health.', note: 'The ubiquinol form usually absorbs better after 40.' } },

    { id: 'selenium', art: 'hormonal', key: 'hormonal', tier: 'support', when: 'any', food: 'with', ev: 2,
      d: { v: '55–70', u: 'µg', per: 'daily' },
      topics: ['pregnancy','peri','hormonal','immunity','thyroid'],
      cs: { name: 'Selen', blurb: 'Štítná žláza ho potřebuje, aby svůj hormon přepnula do aktivní formy.', note: 'Bezpečné rozmezí je úzké — nekombinujte para ořechy a doplněk naráz.' },
      en: { name: 'Selenium', blurb: 'The thyroid needs it to switch its hormone into the active form.', note: 'The safe range is narrow — do not stack Brazil nuts with a supplement.' } },

    { id: 'inositol', art: 'reproductive', key: 'cycle', tier: 'support', when: 'morning', food: 'any', ev: 2,
      d: { v: '2–4', u: 'g', per: 'daily' },
      topics: ['cycle','preconception','adult25','hormonal','pcos','acne'],
      cs: { name: 'Myo-inositol', blurb: 'Zkoumaný na podporu ovulace a citlivost na inzulin, hlavně u PCOS.', note: 'Obvykle dobře snášený, na horní hranici dávky může zlobit trávení.' },
      en: { name: 'Myo-inositol', blurb: 'Studied for ovulation support and insulin sensitivity, mainly in PCOS.', note: 'Usually well tolerated; the top of the range can upset digestion.' } },

    { id: 'l-theanine', art: 'herbsCalm', key: 'herbsCalm', tier: 'support', when: 'any', food: 'any', ev: 2,
      d: { v: '100–200', u: 'mg', per: 'daily' },
      topics: ['adult25','stress','mind','sleep','herbsCalm','nerves'],
      cs: { name: 'L-theanin', blurb: 'Aminokyselina ze zeleného čaje. Zklidní, ale neuspí — často se pojí s kávou.', note: 'Dobře snášený. Účinek je jemný, ne dramatický.' },
      en: { name: 'L-theanine', blurb: 'An amino acid from green tea. Calms without making you sleepy — often paired with coffee.', note: 'Well tolerated. The effect is gentle, not dramatic.' } },

    { id: 'melatonin', art: 'sleep', key: 'sleep', tier: 'support', when: 'evening', food: 'any', ev: 3,
      d: { v: '0,5–3', u: 'mg', per: 'beforeBed' },
      topics: ['adult25','peri','meno','sleep'],
      cs: { name: 'Melatonin', blurb: 'Krátkodobá pomoc s usínáním, když noc ruší návaly nebo myšlenky na plný plyn.', note: 'Začněte tou nejnižší dávkou. Ranní malátnost znamená, že je jí moc.' },
      en: { name: 'Melatonin', blurb: 'Short-term help falling asleep when flashes or racing thoughts break the night.', note: 'Start at the lowest dose. Morning grogginess means it is too much.' } },

    { id: 'reishi', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'evening', food: 'any', ev: 2,
      d: { v: '1–1,5', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','sleep','stress','immunity','adaptogens','mind'],
      cs: { name: 'Reishi', blurb: 'V čínské medicíně „houba nesmrtelnosti" (ling-č\'). Dnes se zkoumá pro spánek, zklidnění a podporu imunity.', note: 'Hořká chuť je znakem kvality — pochází z triterpenů. Může mírně ředit krev, pozor při antikoagulanciích.' },
      en: { name: 'Reishi', blurb: 'The "mushroom of immortality" in Chinese medicine. Studied today for sleep, calm and immune support.', note: 'The bitterness is a quality marker — it comes from triterpenes. It can thin blood slightly; care with anticoagulants.' } },

    { id: 'lions-mane', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'morning', food: 'any', ev: 2,
      d: { v: '1–3', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','nerves','mind','stress','adaptogens','mito'],
      cs: { name: 'Korálovec (Lion\'s Mane)', blurb: 'Jediná houba zkoumaná pro růst nervových buněk — stimuluje tvorbu NGF, růstového faktoru nervů.', note: 'Účinek se buduje týdny, ne dny. U citlivých lidí zpočátku svědění kůže — to je hlášený, ale vzácný efekt.' },
      en: { name: 'Lion\'s Mane', blurb: 'The one mushroom studied for nerve growth — it stimulates NGF, the nerve growth factor.', note: 'Effects build over weeks, not days. Some report mild skin itching at first — reported but uncommon.' } },

    { id: 'cordyceps', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'morning', food: 'any', ev: 2,
      d: { v: '1–3', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','energy','hiit','recovery','adaptogens','mito'],
      cs: { name: 'Cordyceps', blurb: 'V TCM houba na „doplnění plic a ledvin". Dnes se zkoumá pro využití kyslíku a vytrvalostní výkon.', note: 'Kupujte CS-4 nebo militaris — divoký cordyceps sinensis je extrémně drahý a často falšovaný. Ne večer, může budit.' },
      en: { name: 'Cordyceps', blurb: 'In Chinese medicine a mushroom to "tonify lung and kidney". Studied now for oxygen use and endurance.', note: 'Buy CS-4 or militaris — wild cordyceps sinensis is extremely expensive and often faked. Not in the evening, it can keep you up.' } },

    { id: 'tremella', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'any', food: 'any', ev: 1,
      d: { v: '1–2', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','skin','hair','adaptogens'],
      cs: { name: 'Tremella (stříbrné ucho)', blurb: 'Houba, kterou čínské císařovny používaly na pleť. Její polysacharidy vážou vodu podobně jako kyselina hyaluronová.', note: 'Dat u lidí je málo, většina studií je laboratorních. Dobře snášená, nejčastěji jako prášek do nápojů.' },
      en: { name: 'Tremella (snow fungus)', blurb: 'The mushroom Chinese empresses used for their skin. Its polysaccharides hold water much like hyaluronic acid.', note: 'Human data is thin, most studies are lab-based. Well tolerated, usually taken as a powder in drinks.' } },

    { id: 'chaga', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'morning', food: 'any', ev: 1,
      d: { v: '1–2', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','immunity','skin','adaptogens','gut'],
      cs: { name: 'Chaga', blurb: 'Sibiřská „houba nesmrtelnosti" rostoucí na břízách. Nejvyšší naměřená antioxidační kapacita ze všech hub.', note: 'Obsahuje oxaláty — při sklonu k ledvinovým kamenům opatrně a ne dlouhodobě denně. Tradičně se vaří jako čaj, ne jí.' },
      en: { name: 'Chaga', blurb: 'The Siberian "mushroom of immortality" that grows on birch. The highest measured antioxidant capacity of any mushroom.', note: 'High in oxalates — go carefully with a history of kidney stones, and not daily long term. Traditionally simmered as tea, never eaten raw.' } },

    { id: 'turkey-tail', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'any', food: 'any', ev: 2,
      d: { v: '2–3', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','immunity','gut','adaptogens'],
      cs: { name: 'Outkovka pestrá', blurb: 'Nejlépe prozkoumaná léčivá houba vůbec. Její frakce PSK je v Japonsku registrovaná jako doplňková léčba a podává se souběžně s onkologickou péčí.', note: 'To neznamená, že houba léčí rakovinu — jde o doplněk k léčbě, vždy pod dohledem lékaře. Zároveň je silné prebiotikum pro střevo.' },
      en: { name: 'Turkey tail', blurb: 'The best-researched medicinal mushroom there is. Its PSK fraction is registered in Japan as an adjuvant given alongside cancer care.', note: 'That does not mean the mushroom treats cancer — it is an adjunct used under medical supervision. It is also a strong gut prebiotic.' } },

    { id: 'shiitake', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'any', food: 'with', ev: 2,
      d: { v: '1–3', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','immunity','heart','gut','adaptogens'],
      cs: { name: 'Shiitake', blurb: 'Jediná z léčivých hub, která je zároveň běžnou potravinou. Její lentinan se zkoumá pro imunitu, eritadenin pro cholesterol.', note: 'U citlivých lidí může syrová nebo nedovařená způsobit „shiitake dermatitidu" — pruhovitou vyrážku. Tepelná úprava problém řeší.' },
      en: { name: 'Shiitake', blurb: 'The one medicinal mushroom that is also an everyday food. Lentinan is studied for immunity, eritadenin for cholesterol.', note: 'Raw or undercooked it can cause "shiitake dermatitis" — a striped rash — in sensitive people. Cooking solves it.' } },

    { id: 'maitake', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'morning', food: 'any', ev: 2,
      d: { v: '1–3', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','immunity','pcos','hormonal','adaptogens'],
      cs: { name: 'Maitake', blurb: 'Houba zvaná „tančící" — podle radosti sběračů, kteří ji našli. Její D-frakce se zkoumá pro imunitu a u PCOS pro podporu ovulace.', note: 'Může snižovat krevní cukr — při cukrovce nebo lécích na glykémii konzultujte s lékařem.' },
      en: { name: 'Maitake', blurb: 'The "dancing mushroom", named for the joy of those who found it. Its D-fraction is studied for immunity and, in PCOS, for ovulation.', note: 'It can lower blood sugar — check with a doctor if you are diabetic or on glucose medication.' } },

    { id: 'poria', art: 'adaptogens', key: 'mushrooms', tier: 'adapto', when: 'evening', food: 'any', ev: 1,
      d: { v: '1–3', u: 'g extraktu', per: 'daily' },
      topics: ['mushrooms','sleep','stress','gut','adaptogens'],
      cs: { name: 'Poria (fu-ling)', blurb: 'Jedna z nejčastějších bylin celé čínské medicíny. Tradičně „odvádí vlhkost", zklidňuje mysl a podporuje trávení.', note: 'Mírně močopudná. Klinických studií je málo, většina znalostí pochází z tisícileté praxe TCM receptur.' },
      en: { name: 'Poria (fu ling)', blurb: 'One of the most prescribed herbs in all of Chinese medicine. Traditionally it "drains dampness", calms the mind and settles digestion.', note: 'Mildly diuretic. Clinical studies are few; most knowledge comes from a millennium of TCM formulas.' } },

    { id: 'nad', art: 'energy', key: 'mito', tier: 'support', when: 'morning', food: 'any', ev: 1,
      d: { v: '250–500', u: 'mg', per: 'daily' },
      topics: ['mito','energy','peri','meno','mind'],
      cs: { name: 'NMN a NR (NAD+)', blurb: 'Suroviny pro NAD+ — molekulu, bez které buňka nevyrobí energii. Její hladina s věkem klesá zhruba na polovinu.', note: 'U myší působivé, u lidí zatím malé studie. Drahé. Zvyšuje NAD+ v krvi, ale že se tím zpomalí stárnutí, prokázané není.' },
      en: { name: 'NMN and NR (NAD+)', blurb: 'Raw material for NAD+, the molecule a cell needs to make energy. Levels roughly halve with age.', note: 'Impressive in mice, small human studies so far. Expensive. It raises NAD+, but slowing ageing is unproven.' } },

    { id: 'pqq', art: 'energy', key: 'mito', tier: 'support', when: 'morning', food: 'with', ev: 2,
      d: { v: '10–20', u: 'mg', per: 'daily' },
      topics: ['mito','energy','mind','sleep'],
      cs: { name: 'PQQ', blurb: 'Jediná látka zkoumaná pro tvorbu zcela nových mitochondrií, ne jen pro jejich opravu.', note: 'Studie jsou malé, ale konzistentní u únavy a spánku. Často se kombinuje s koenzymem Q10.' },
      en: { name: 'PQQ', blurb: 'The one compound studied for building brand-new mitochondria rather than just repairing them.', note: 'Studies are small but consistent for fatigue and sleep. Usually paired with CoQ10.' } },

    { id: 'ala', art: 'energy', key: 'mito', tier: 'support', when: 'morning', food: 'empty', ev: 2,
      d: { v: '300–600', u: 'mg', per: 'daily' },
      topics: ['mito','pcos','nerves','skin','energy'],
      cs: { name: 'Kyselina alfa-lipoová', blurb: 'Antioxidant, který pracuje uvnitř mitochondrií a umí recyklovat vitaminy C a E zpět do aktivní formy.', note: 'Snižuje glykémii — při cukrovce nebo hypoglykémiích opatrně. Nejlépe nalačno, s jídlem se vstřebá hůř.' },
      en: { name: 'Alpha-lipoic acid', blurb: 'An antioxidant that works inside mitochondria and recycles vitamins C and E back to active form.', note: 'It lowers blood sugar — take care with diabetes. Best fasted; food cuts absorption.' } },

    { id: 'glycine', art: 'herbsCalm', key: 'sleep', tier: 'support', when: 'evening', food: 'any', ev: 2,
      d: { v: '3', u: 'g', per: 'beforeBed' },
      topics: ['sleep','mind','skin','recovery','nerves'],
      cs: { name: 'Glycin', blurb: 'Aminokyselina, která před spaním mírně sníží tělesnou teplotu — a tím usnadní usínání. Zároveň je stavebním kamenem kolagenu.', note: 'Levný, sladký na chuť, dobře snášený. Kombinuje se s hořčíkem a theaninem jako večerní trojice.' },
      en: { name: 'Glycine', blurb: 'An amino acid that gently lowers body temperature before bed, which helps you drop off. Also a building block of collagen.', note: 'Cheap, sweet-tasting, well tolerated. Often stacked with magnesium and theanine at night.' } },

    { id: 'taurine', art: 'heart', key: 'mito', tier: 'support', when: 'any', food: 'any', ev: 2,
      d: { v: '1–3', u: 'g', per: 'daily' },
      topics: ['heart','mito','energy','recovery','nerves'],
      cs: { name: 'Taurin', blurb: 'Aminokyselina, která chrání mitochondrie a podílí se na regulaci vápníku v srdci. Hladina klesá s věkem.', note: 'U zvířat prodloužil život, u lidí zatím jen data na tlak a výkon. Bezpečný i ve vyšších dávkách.' },
      en: { name: 'Taurine', blurb: 'An amino acid that protects mitochondria and helps regulate calcium in the heart. Levels fall with age.', note: 'It extended life in animals; in humans we only have blood pressure and performance data. Safe at higher doses.' } },

    { id: 'berberine', art: 'herbsHormone', key: 'pcos', tier: 'herb', when: 'morning', food: 'with', ev: 2,
      d: { v: '500', u: 'mg 2–3×', per: 'daily' },
      topics: ['pcos','hormonal','gut','herbsHormone','heart'],
      cs: { name: 'Berberin', blurb: 'Rostlinný alkaloid s účinkem na krevní cukr, který se u PCOS srovnává s metforminem.', note: 'Není to bylinka na doplnění — působí jako lék. Silně ovlivňuje jaterní enzymy a jiné léky. V těhotenství nevhodný.' },
      en: { name: 'Berberine', blurb: 'A plant alkaloid that acts on blood sugar and gets compared with metformin in PCOS.', note: 'Not a gentle herb — it behaves like a drug, strongly affects liver enzymes and other medication. Not in pregnancy.' } },

    { id: 'ginger', art: 'herbsCalm', key: 'herbsCalm', tier: 'herb', when: 'any', food: 'with', ev: 2,
      d: { v: '750–2 000', u: 'mg', per: 'daily' },
      topics: ['cycle','pregnancy','gut','herbsCalm','endo'],
      cs: { name: 'Zázvor', blurb: 'Jedna z mála bylin, kde se tradiční použití a klinické studie opravdu potkávají — menstruační bolest a nevolnost.', note: 'Na menstruační bolest se studoval první 3–4 dny cyklu. V těhotenství na nevolnost obvykle v nižších dávkách.' },
      en: { name: 'Ginger', blurb: 'One of the few herbs where tradition and trials actually meet — period pain and nausea.', note: 'Studied for the first 3–4 days of the period. Lower doses are usual for pregnancy nausea.' } },

    { id: 'saffron', art: 'herbsCalm', key: 'herbsCalm', tier: 'herb', when: 'any', food: 'any', ev: 2,
      d: { v: '30', u: 'mg', per: 'daily' },
      topics: ['cycle','mind','stress','herbsCalm','hormonal'],
      cs: { name: 'Šafrán', blurb: 'Bylina s překvapivě slušnými daty na PMS a menstruační bolest — a zároveň jedna z nejdražších na světě.', note: 'Kvůli ceně se často falšuje. Kupujte standardizovaný extrakt od ověřeného výrobce.' },
      en: { name: 'Saffron', blurb: 'A herb with surprisingly decent data for PMS and period pain — and the priciest spice on earth.', note: 'Widely adulterated because of the price. Buy a standardised extract from a reputable source.' } },

    { id: 'nac', art: 'immunity', key: 'hormonal', tier: 'support', when: 'morning', food: 'empty', ev: 2,
      d: { v: '600–1 800', u: 'mg', per: 'daily' },
      topics: ['pcos','hormonal','mito','immunity','preconception','acne'],
      cs: { name: 'NAC', blurb: 'Prekurzor glutathionu, hlavního antioxidantu těla. Zkoumaný u PCOS pro metabolické i reprodukční ukazatele.', note: 'Není náhrada za metformin ani za léčbu. Výsledky studií se hodně liší.' },
      en: { name: 'NAC', blurb: 'A precursor to glutathione, the body\'s main antioxidant. Studied in PCOS for metabolic and reproductive markers.', note: 'Not a replacement for metformin or medical treatment. Study results vary widely.' } },

    { id: 'cranberry', art: 'immunity', key: 'immunity', tier: 'support', when: 'any', food: 'any', ev: 2,
      d: { v: '36', u: 'mg PAC', per: 'daily' },
      topics: ['immunity','gut','adult25','meno'],
      cs: { name: 'Brusinky', blurb: 'U žen s opakovanými záněty močových cest pravděpodobně snižují riziko dalšího zánětu.', note: 'Prevence není léčba. Na už probíhající zánět brusinky nefungují — ten patří k lékaři.' },
      en: { name: 'Cranberry', blurb: 'In women with recurrent UTIs it probably lowers the risk of the next one.', note: 'Prevention is not treatment. It does not clear an active infection — that needs a doctor.' } },

    { id: 'd-mannose', art: 'immunity', key: 'immunity', tier: 'support', when: 'any', food: 'any', ev: 1,
      d: { v: '2', u: 'g', per: 'daily' },
      topics: ['immunity','adult25'],
      cs: { name: 'D-manóza', blurb: 'Roky doporučovaná na prevenci zánětů močových cest. Velká studie z roku 2024 ale rozdíl proti placebu nenašla.', note: 'Uvádíme ji proto, že se pořád hodně prodává — ne proto, že bychom ji doporučovali.' },
      en: { name: 'D-mannose', blurb: 'Recommended for years to prevent UTIs. A large 2024 trial found no difference from placebo.', note: 'We list it because it still sells well — not because we recommend it.' } },

    { id: 'vitamin-a', art: 'skin', key: 'skin', tier: 'support', when: 'any', food: 'with', ev: 3,
      d: { v: '700', u: 'µg RAE', per: 'daily' },
      topics: ['skin','immunity','pregnancy','hair','acne'],
      cs: { name: 'Vitamin A', blurb: 'Nezbytný pro zrak, pleť a imunitu. V těhotenství ale platí opak pravidla „víc je líp".', note: 'Nadbytek retinolu v těhotenství poškozuje plod. Beta-karoten z jídla se posuzuje jinak než retinol z doplňků.' },
      en: { name: 'Vitamin A', blurb: 'Essential for vision, skin, and immunity. In pregnancy the "more is better" rule flips entirely.', note: 'Excess retinol harms the fetus. Beta-carotene from food is treated differently from retinol in supplements.' } },

    { id: 'electrolytes', art: 'hiit', key: 'hiit', tier: 'support', when: 'any', food: 'any', ev: 2,
      d: { v: '300–1 000', u: 'mg', per: 'perHour' },
      topics: ['hiit','strength','recovery','energy','cycle'],
      cs: { name: 'Elektrolyty', blurb: 'Sodík, draslík a hořčík, které odcházejí potem. Bez nich přijde slabost a křeče.', note: 'Potřeba roste v horku a při delším tréninku. S vysokým tlakem sodík opatrně.' },
      en: { name: 'Electrolytes', blurb: 'The sodium, potassium, and magnesium that leave in sweat. Without them come cramps.', note: 'Needs rise in heat and on long sessions. Go easy on sodium with high blood pressure.' } },

    { id: 'ashwagandha', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'evening', food: 'with', ev: 2,
      d: { v: '300–600', u: 'mg', per: 'daily' },
      topics: ['adult25','peri','stress','mind','sleep','adaptogens','recovery'],
      cs: { name: 'Ashwagandha', blurb: 'Bylina zkoumaná pro odolnost vůči stresu a klidnější hladinu kortizolu.', note: 'Může tlumit — zkuste nejdřív večerní dávku. V těhotenství se jí vyhněte.' },
      en: { name: 'Ashwagandha', blurb: 'A herb studied for stress resilience and calmer cortisol.', note: 'Can be sedating — try an evening dose first. Avoid in pregnancy.' } },

    { id: 'rhodiola', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'empty', ev: 2,
      d: { v: '200–400', u: 'mg', per: 'daily' },
      topics: ['adaptogens','stress','energy','hiit','mind'],
      cs: { name: 'Rozchodnice', blurb: 'Adaptogen zkoumaný na únavu z vyčerpání a soustředění pod tlakem.', note: 'Ráno, ne večer — jinak může rušit spánek. Ne spolu s antidepresivy bez lékaře.' },
      en: { name: 'Rhodiola', blurb: 'An adaptogen studied for burnout fatigue and focus under pressure.', note: 'Morning, not evening. Not alongside antidepressants without a doctor.' } },

    { id: 'maca', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'any', ev: 1,
      d: { v: '1,5–3', u: 'g', per: 'daily' },
      topics: ['adaptogens','peri','meno','energy','hormonal','mind'],
      cs: { name: 'Maca', blurb: 'Peruánská hlíza tradičně užívaná pro energii, náladu a libido v přechodu.', note: 'Není hormonální — působí spíš na energii než přímo na estrogen.' },
      en: { name: 'Maca', blurb: 'A Peruvian root traditionally used for energy, mood, and libido in menopause.', note: 'Not hormonal — it works on energy rather than estrogen.' } },

    { id: 'vitex', art: 'herbsHormone', key: 'herbsHormone', tier: 'herb', when: 'morning', food: 'empty', ev: 2,
      d: { v: '20–40', u: 'mg', per: 'daily' },
      topics: ['cycle','preconception','adult25','peri','hormonal','herbsHormone'],
      cs: { name: 'Vitex (drmek)', blurb: 'Tradičně užívaný na zmírnění PMS a nepravidelný cyklus.', note: 'Ovlivňuje hormony — nekombinujte s antikoncepcí ani léky na plodnost bez lékaře.' },
      en: { name: 'Vitex (chasteberry)', blurb: 'Traditionally used for PMS and an irregular cycle.', note: 'Acts on hormones — not with contraception or fertility medication unsupervised.' } },

    { id: 'black-cohosh', art: 'herbsHormone', key: 'herbsHormone', tier: 'herb', when: 'any', food: 'with', ev: 2,
      d: { v: '20–40', u: 'mg', per: 'daily' },
      topics: ['peri','meno','hormonal','herbsHormone','sleep','poi'],
      cs: { name: 'Ploštičník', blurb: 'Jedna z nejvíc prozkoumaných bylin na návaly horka a noční pocení.', note: 'Při potížích s játry se nejdřív zeptejte lékaře. Účinek přichází za 4–8 týdnů.' },
      en: { name: 'Black cohosh', blurb: 'One of the most studied herbs for hot flashes and night sweats.', note: 'Ask a doctor first with liver issues. Effects take 4–8 weeks.' } },

    { id: 'sage', art: 'herbsCalm', key: 'herbsCalm', tier: 'herb', when: 'any', food: 'with', ev: 1,
      d: { v: '280–340', u: 'mg', per: 'daily' },
      topics: ['herbsCalm','meno','peri','hormonal','sleep'],
      cs: { name: 'Šalvěj', blurb: 'Tradičně užívaná na noční pocení a návaly.', note: 'Držte se standardizovaných extraktů, ne silic ve velkém.' },
      en: { name: 'Sage', blurb: 'Traditionally used for night sweats and flashes.', note: 'Stick to standardised extracts rather than large amounts of the oil.' } },

    { id: 'epo', art: 'herbsHormone', key: 'herbsHormone', tier: 'herb', when: 'any', food: 'with', ev: 1,
      d: { v: '500–1 300', u: 'mg', per: 'daily' },
      topics: ['peri','meno','cycle','hormonal','herbsHormone'],
      cs: { name: 'Pupalkový olej', blurb: 'Tradičně užívaný na citlivá prsa a návaly v perimenopauze.', note: 'Důkazy jsou smíšené — berte ho jako jemnou možnost, ne jistotu.' },
      en: { name: 'Evening primrose', blurb: 'Traditionally used for breast tenderness and flashes in perimenopause.', note: 'Evidence is mixed — a gentle option, not a certainty.' } },

    { id: 'red-clover', art: 'herbsHormone', key: 'herbsHormone', tier: 'herb', when: 'any', food: 'with', ev: 1,
      d: { v: '40–80', u: 'mg', per: 'daily' },
      topics: ['herbsHormone','meno','peri','hormonal','bone'],
      cs: { name: 'Červený jetel', blurb: 'Rostlinné izoflavony, tradičně užívané na návaly horka.', note: 'Fytoestrogeny — při hormonálně citlivých onemocněních jen po konzultaci.' },
      en: { name: 'Red clover', blurb: 'Plant isoflavones, traditionally used for hot flashes.', note: 'Phytoestrogens — only with advice if you have a hormone-sensitive condition.' } },

    { id: 'shatavari', art: 'herbsHormone', key: 'adaptogens', tier: 'adapto', when: 'any', food: 'with', ev: 1,
      d: { v: '500–1 000', u: 'mg', per: 'daily' },
      topics: ['adaptogens','herbsHormone','hormonal','postpartum','peri','cycle'],
      cs: { name: 'Shatavari', blurb: 'Ájurvédská bylina tradičně užívaná pro hormonální rovnováhu a laktaci.', note: 'Důkazů je zatím málo. V těhotenství a při hormonální léčbě se poraďte.' },
      en: { name: 'Shatavari', blurb: 'An Ayurvedic herb traditionally used for hormone balance and lactation.', note: 'Evidence is thin. Check with a doctor in pregnancy or on hormone treatment.' } },

    { id: 'amalaki', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'any', ev: 1,
      d: { v: '1–3', u: 'g', per: 'daily' },
      topics: ['adaptogens','skin','immunity','hair','heart'],
      cs: { name: 'Amalaki (amla)', blurb: 'Indický angrešt a jeden z nejbohatších přírodních zdrojů vitaminu C. V ájurvédě patří mezi rasájany — byliny pro dlouhý život.', note: 'Působí mírně projímavě, začněte menší dávkou. Vitamin C je v něm navázaný na polyfenoly, takže se uvolňuje pomaleji než z tablety.' },
      en: { name: 'Amalaki (amla)', blurb: 'Indian gooseberry and one of the richest natural sources of vitamin C. In Ayurveda it is a rasayana — a herb for long life.', note: 'Mildly laxative, so start small. Its vitamin C is bound to polyphenols and releases more slowly than a tablet.' } },

    { id: 'eleuthero', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'any', ev: 2,
      d: { v: '300–1 200', u: 'mg', per: 'daily' },
      topics: ['adaptogens','energy','hiit','recovery','immunity','stress'],
      cs: { name: 'Eleuthero', blurb: 'Zkoumaný na výdrž a rychlost zotavení po zátěži. Přes lidový název „sibiřský ženšen" to pravý ženšen není.', note: 'Citlivější ženy dokáže přebudit — ráno, ne večer. Dřív se falšoval rostlinou Periploca sepium, proto záleží na původu.' },
      en: { name: 'Eleuthero', blurb: 'Studied for endurance and speed of recovery. Despite the name "Siberian ginseng" it is not a true ginseng.', note: 'Can overstimulate sensitive people — morning, not evening. It used to be adulterated with Periploca sepium, so sourcing matters.' } },

    { id: 'ginseng', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'any', ev: 2,
      d: { v: '200–400', u: 'mg', per: 'daily' },
      topics: ['adaptogens','energy','mind','immunity','stress'],
      cs: { name: 'Ženšen (Panax)', blurb: 'Nejvíc povzbuzující z adaptogenů. Asijský hřeje a nabudí, americký působí mírněji a chladivě.', note: 'Při vysokém tlaku a při warfarinu jen po domluvě s lékařem. Večerní dávka ruší spánek.' },
      en: { name: 'Ginseng (Panax)', blurb: 'The most stimulating of the adaptogens. The Asian root warms and lifts; the American one is milder and cooling.', note: 'Only with medical advice if you have high blood pressure or take warfarin. An evening dose disturbs sleep.' } },

    { id: 'tulsi', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'any', food: 'any', ev: 2,
      d: { v: '300–600', u: 'mg', per: 'daily' },
      topics: ['adaptogens','stress','mind','immunity','sleep'],
      cs: { name: 'Tulsi (bazalka posvátná)', blurb: 'Nejjemnější z adaptogenů — dá se pít jako každodenní čaj. Tradičně se používá na neklidnou hlavu.', note: 'Mírně ředí krev. Před plánovanou operací a při antikoagulanciích ji vysaďte po domluvě s lékařem.' },
      en: { name: 'Tulsi (holy basil)', blurb: 'The gentlest of the adaptogens — mild enough to drink as a daily tea. Traditionally used for a restless mind.', note: 'Mildly blood-thinning. Stop before planned surgery and check with a doctor if you take anticoagulants.' } },

    { id: 'licorice', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'any', ev: 2,
      d: { v: '380–760', u: 'mg', per: 'daily' },
      topics: ['adaptogens','gut','stress','immunity'],
      cs: { name: 'Lékořice', blurb: 'V čínské medicíně se přidává do většiny receptur, aby sladila jejich účinek. Podporuje sliznice a nadledviny.', note: 'Glycyrrhizin zvyšuje krevní tlak a snižuje draslík. Déle než pár týdnů nebo při vysokém tlaku užívejte jen formu DGL, kde je odstraněný.' },
      en: { name: 'Licorice', blurb: 'In Chinese medicine it goes into most formulas to harmonise them. It supports mucous membranes and the adrenals.', note: 'Glycyrrhizin raises blood pressure and lowers potassium. Beyond a few weeks, or with high blood pressure, use the DGL form with it removed.' } },

    { id: 'schisandra', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'with', ev: 2,
      d: { v: '500–1 000', u: 'mg', per: 'daily' },
      topics: ['adaptogens','mind','energy','skin','hormonal'],
      cs: { name: 'Klanopraška čínská', blurb: 'Plod pěti chutí — sladké, kyselé, hořké, ostré i slané. V Číně bylina pro jasnou hlavu a pevnou pleť.', note: 'Při refluxu může dráždit žaludek. Ovlivňuje jaterní enzymy, takže při více lécích najednou se poraďte.' },
      en: { name: 'Schisandra', blurb: 'The five-flavour berry — sweet, sour, bitter, pungent and salty. In China a herb for a clear head and firm skin.', note: 'Can irritate the stomach in reflux. It affects liver enzymes, so check if you take several medicines.' } },

    { id: 'shilajit', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'any', ev: 1,
      d: { v: '250–500', u: 'mg', per: 'daily' },
      topics: ['adaptogens','energy','mito','hiit'],
      cs: { name: 'Shilajit (mumio)', blurb: 'Pryskyřičná hmota, která v létě vytéká z himálajských skal. Bohatá na fulvovou kyselinu a stopové prvky.', note: 'Kvalita se liší nejvíc ze všech doplňků na trhu — levné produkty bývají kontaminované těžkými kovy. Kupujte jen s laboratorním rozborem.' },
      en: { name: 'Shilajit', blurb: 'A resinous substance that seeps from Himalayan rock in summer. Rich in fulvic acid and trace minerals.', note: 'Quality varies more than with almost any other supplement — cheap products are often contaminated with heavy metals. Buy only with a lab report.' } },

    { id: 'he-shou-wu', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'any', food: 'any', ev: 1,
      d: { v: '1–3', u: 'g', per: 'daily' },
      topics: ['adaptogens','hair','skin','mind'],
      cs: { name: 'He shou wu (fo-ti)', blurb: 'Čínský kořen dlouhověkosti. Tradičně se spojuje s vlasy a jejich barvou.', note: 'Ve vyšších dávkách a dlouhodobě může poškodit játra — vodný extrakt víc než alkoholový. Při jaterním onemocnění ho neužívejte.' },
      en: { name: 'He shou wu (fo-ti)', blurb: 'The Chinese root of longevity, traditionally linked with hair and its colour.', note: 'In higher doses and long term it can damage the liver — the water extract more than the alcohol one. Avoid with liver disease.' } },

    { id: 'guduchi', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'any', food: 'any', ev: 1,
      d: { v: '300–600', u: 'mg', per: 'daily' },
      topics: ['adaptogens','immunity','gut','skin'],
      cs: { name: 'Guduchi', blurb: 'Ájurvédská liána, používaná hlavně na imunitu a játra. V textech se jí říká „ta, která chrání tělo".', note: 'Ve větších dávkách zácpa. Při autoimunitním onemocnění se poraďte — imunitu spíš rozbíhá, než tlumí.' },
      en: { name: 'Guduchi', blurb: 'An Ayurvedic vine used mainly for immunity and the liver. The texts call it "the one that protects the body".', note: 'Larger doses constipate. Check first with an autoimmune condition — it tends to rev the immune system rather than calm it.' } },

    { id: 'astragalus', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'any', food: 'any', ev: 2,
      d: { v: '500–1 000', u: 'mg', per: 'daily' },
      topics: ['adaptogens','immunity','heart','energy'],
      cs: { name: 'Kozinec (huang qi)', blurb: 'Jedna z nejpoužívanějších bylin čínské medicíny na „posílení qi". Vaří se do polévek jako běžná surovina.', note: 'Má estrogenní aktivitu a může zasahovat do některé chemoterapie. Při hormonálně citlivém nádoru jen po konzultaci.' },
      en: { name: 'Astragalus (huang qi)', blurb: 'One of the most used Chinese herbs for "strengthening qi". It is simmered into soups as an everyday ingredient.', note: 'It has estrogenic activity and may interfere with some chemotherapy. Only with advice if you have a hormone-sensitive cancer.' } },

    { id: 'mucuna', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'morning', food: 'empty', ev: 2,
      d: { v: '300–500', u: 'mg', per: 'daily' },
      topics: ['adaptogens','mind','nerves','stress'],
      cs: { name: 'Mucuna (sametové boby)', blurb: 'Semena s přirozeným obsahem L-dopy, tedy přímého předstupně dopaminu.', note: 'Není to jemná bylina — zasahuje přímo do dopaminu. Nekombinujte ji s antidepresivy ani s léky na Parkinsonovu chorobu bez lékaře.' },
      en: { name: 'Mucuna (velvet bean)', blurb: 'Seeds naturally high in L-dopa, the direct precursor to dopamine.', note: 'Not a gentle herb — it acts straight on dopamine. Do not combine with antidepressants or Parkinson’s medication without a doctor.' } },

    { id: 'jiaogulan', art: 'adaptogens', key: 'adaptogens', tier: 'adapto', when: 'any', food: 'any', ev: 1,
      d: { v: '300–600', u: 'mg', per: 'daily' },
      topics: ['adaptogens','heart','energy','hiit','mito'],
      cs: { name: 'Jiaogulan', blurb: 'V jižní Číně se jí říká bylina nesmrtelnosti a pije se jako každodenní čaj. Zkoumá se pro krevní oběh a metabolismus.', note: 'Zvyšuje průtok krve — při lécích na ředění krve a při potlačené imunitě opatrně.' },
      en: { name: 'Jiaogulan', blurb: 'In southern China it is called the herb of immortality and drunk as an everyday tea. Studied for circulation and metabolism.', note: 'It increases blood flow — take care alongside blood thinners or immune-suppressing treatment.' } }
  ];

  /* ═══ the monthly cycle ═══ */
  const CYCLE = [
    { id: 'menstruation', color: 'var(--coral)', days: [1, 5], items: ['iron', 'magnesium', 'omega-3', 'b6', 'vitamin-c'],
      cs: { name: 'Menstruace', season: 'Vnitřní zima',
            body: 'Estrogen i progesteron jsou na svém minimu, proto je nálada plochá a chuť na výkon mizí. S krví odchází 15 až 30 mg železa, při silné menstruaci i víc. Děloha se stahuje prostaglandiny, tedy stejnými zánětlivými látkami, které způsobují bolest. Bazální teplota klesá a s ní i schopnost snášet zátěž.',
            need: 'Doplnit železo, zklidnit křeče.' },
      en: { name: 'Menstruation', season: 'Inner winter',
            body: 'Estrogen and progesterone are both at their lowest, which is why mood flattens and drive fades. Between 15 and 30 mg of iron leaves with the blood, more with heavy bleeding. The uterus contracts via prostaglandins, the same inflammatory compounds behind the pain. Basal temperature drops and with it your tolerance for load.',
            need: 'Replace iron, calm the cramps.' } },
    { id: 'follicular', color: 'var(--teal)', days: [6, 13], items: ['protein', 'creatine', 'b12', 'zinc', 'probiotics'],
      cs: { name: 'Folikulární fáze', season: 'Vnitřní jaro',
            body: 'Estrogen stoupá a s ním energie, nálada i chuť zkoušet nové věci. Tělo teď nejlépe snáší zátěž a rychleji se z ní vzpamatuje, takže je to nejlepší okno pro silový trénink. Vyšší estrogen zlepšuje citlivost na inzulin, sacharidy proto zpracujete lépe než ve druhé polovině. Roste i tvorba kolagenu a pleť bývá pevnější.',
            need: 'Stavět sílu, podpořit energii.' },
      en: { name: 'Follicular phase', season: 'Inner spring',
            body: 'Estrogen rises and energy, mood and appetite for new things come with it. Your body handles load best now and recovers faster, making it the best window for strength work. Higher estrogen improves insulin sensitivity, so you handle carbohydrates better than in the second half. Collagen production rises too and skin tends to look firmer.',
            need: 'Build strength, fuel energy.' } },
    { id: 'ovulation', color: 'var(--gold)', days: [14, 16], items: ['electrolytes', 'creatine', 'vitamin-c', 'omega-3', 'coq10'],
      cs: { name: 'Ovulace', season: 'Vnitřní léto',
            body: 'Estrogen vrcholí a krátce po něm stoupá testosteron, odtud nejvíc síly a chuti být mezi lidmi. Tělesná teplota po ovulaci stoupne zhruba o půl stupně a drží se až do menstruace. Víc se potíte, takže rychleji ztrácíte sodík i hořčík. Vazy jsou vlivem estrogenu volnější, což mírně zvyšuje riziko úrazu.',
            need: 'Udržet výkon a hydrataci.' },
      en: { name: 'Ovulation', season: 'Inner summer',
            body: 'Estrogen peaks and testosterone rises just after, hence the most strength and appetite for company. Body temperature climbs about half a degree after ovulation and stays there until your period. You sweat more, so sodium and magnesium leave faster. Ligaments are looser under estrogen, which slightly raises injury risk.',
            need: 'Hold performance and hydration.' } },
    { id: 'luteal', color: 'var(--violet)', days: [17, 28], items: ['magnesium', 'b6', 'calcium', 'vitex', 'l-theanine', 'inositol'],
      cs: { name: 'Luteální fáze', season: 'Vnitřní podzim',
            body: 'Progesteron stoupá, tlumí nervový systém a pak strmě padá, a právě ten pád spouští PMS. Bazální teplota je vyšší, takže se hůř usíná a spánek je mělčí. Tělo spaluje o 100 až 300 kalorií denně víc a hlásí se chutí na sladké. Progesteron zároveň zpomaluje střevo, odtud nadýmání a zadržování vody.',
            need: 'Zmírnit PMS, spát líp.' },
      en: { name: 'Luteal phase', season: 'Inner autumn',
            body: 'Progesterone rises, calms the nervous system, then falls off a cliff, and that fall is what triggers PMS. Basal temperature runs higher, so falling asleep is harder and sleep is lighter. The body burns 100 to 300 more calories a day and asks for it in sugar cravings. Progesterone also slows the gut, which is where bloating and water retention come from.',
            need: 'Ease PMS, sleep better.' } }
  ];

  /* ═══ three perspectives per nutrient ═══ */
  const PERSP = {
    amalaki: {
      cs: { clinical: 'Studie popisují silný antioxidační a protizánětlivý účinek a mírné snížení LDL cholesterolu. Vitamin C tvoří podle rozborů 45 až 75 procent její antioxidační aktivity. Většina dat je zatím z menších prací a ze zvířecích modelů.',
            biohack: 'Bere se jako prášek v ranním nápoji, protože vitamin C je tu navázaný na taniny a uvolňuje se postupně. Často se kombinuje s dalšími dvěma plody do směsi triphala. Kvůli železu se vyplatí brát ji k jídlu s luštěninami nebo listovou zeleninou.',
            folk: 'V ájurvédě je to tonikum pro krev, kosti, játra a plíce. Podle klasických textů posiluje zuby a vlasy a podporuje chuť k jídlu. Patří mezi rasájany, tedy byliny pro obnovu a dlouhý život.' },
      en: { clinical: 'Studies describe strong antioxidant and anti-inflammatory activity and a modest drop in LDL cholesterol. Vitamin C accounts for roughly 45 to 75 percent of its antioxidant capacity. Most data still comes from small trials and animal models.',
            biohack: 'Taken as a powder in a morning drink, since its vitamin C is bound to tannins and releases gradually. Often combined with two other fruits into the triphala blend. Pairing it with beans or leafy greens helps iron absorption.',
            folk: 'In Ayurveda it is a tonic for blood, bone, liver and lung. The classical texts credit it with strengthening teeth and hair and lifting appetite. It sits among the rasayanas — herbs of renewal and long life.' } },
    eleuthero: {
      cs: { clinical: 'Studie sledují vytrvalost, rychlost zotavení a útlum imunity po přetížení tréninkem. Popisuje se také zvýšená aktivita mitochondrií ve svalu. V buněčných modelech tlumil množení rhinovirů a chřipkových virů.',
            biohack: 'Sportovci ho berou v cyklech 6 až 8 týdnů, ráno, často spolu s rhodiolou a klanopraškou. Standardizuje se na eleutherosidy B a E.',
            folk: 'V sovětském výzkumu se testoval u dělníků, pilotů a sportovců jako dostupnější náhrada ženšenu. V čínské medicíně se používá na posílení qi a zahřátí ledvin.' },
      en: { clinical: 'Trials look at endurance, recovery speed and the immune dip that follows overtraining. Raised mitochondrial activity in muscle is also described. In cell models it slowed replication of rhinovirus and influenza.',
            biohack: 'Athletes cycle it 6 to 8 weeks, in the morning, often alongside rhodiola and schisandra. It is standardised to eleutherosides B and E.',
            folk: 'Soviet research tested it on factory workers, pilots and athletes as a more available substitute for ginseng. Chinese medicine uses it to strengthen qi and warm the kidneys.' } },
    ginseng: {
      cs: { clinical: 'Účinnými látkami jsou ginsenosidy, saponiny, které chrání membrány nervových a imunitních buněk. Studie popisují aktivaci makrofágů, vyšší aktivitu NK buněk a mírné zlepšení paměti a pozornosti. Data k srdci a krevnímu tlaku jsou zatím předběžná.',
            biohack: 'Hledá se standardizace na ginsenosidy a cykluje se osm týdnů braní, dva týdny pauza. Asijský druh se bere na vyčerpání, americký na dlouhodobé napětí.',
            folk: 'V čínské medicíně se přes tři tisíce let používá na obnovu jing, tedy základní životní energie. Cherokeeové nazývali americký druh „malý muž" a brali ho jako obecné tonikum i jako bylinu, která posiluje účinek ostatních.' },
      en: { clinical: 'The active compounds are ginsenosides, saponins that protect the membranes of nerve and immune cells. Studies describe macrophage activation, higher NK cell activity and modest gains in memory and attention. Heart and blood pressure data is still preliminary.',
            biohack: 'Look for standardised ginsenosides and cycle eight weeks on, two weeks off. The Asian root is used for depletion, the American one for long-running tension.',
            folk: 'Chinese medicine has used it for over three thousand years to restore jing, the body’s basic vitality. The Cherokee called the American species "little man" and used it as a general tonic and as a herb that strengthens the others.' } },
    tulsi: {
      cs: { clinical: 'Menší randomizované studie popisují pokles úzkosti a vnímaného stresu po šesti až osmi týdnech. Nosnými látkami jsou eugenol a kyselina ursolová. Zkoumá se i mírný vliv na hladinu cukru v krvi.',
            biohack: 'Nejčastěji se pije jako čaj dvakrát denně, protože účinné silice se uvolňují do horké vody lépe než ze suché kapsle.',
            folk: 'V Indii roste u domů a považuje se za posvátnou rostlinu. Tradičně se používá na kašel, horečku a neklidnou mysl. Jméno tulsi znamená „nesrovnatelná".' },
      en: { clinical: 'Small randomised trials describe drops in anxiety and perceived stress after six to eight weeks. The key compounds are eugenol and ursolic acid. A mild effect on blood sugar is also being studied.',
            biohack: 'Most often drunk as tea twice a day, since the active oils release into hot water better than from a dry capsule.',
            folk: 'In India it grows beside houses and is treated as sacred. Traditionally used for cough, fever and a restless mind. The name tulsi means "the incomparable one".' } },
    licorice: {
      cs: { clinical: 'Popisuje se protizánětlivý, antivirový, antialergický a jaterně ochranný účinek. Glycyrrhizin zpomaluje odbourávání kortizolu, což vysvětluje jak podporu při vyčerpání, tak vzestup krevního tlaku. Ve směsích se používá jako zesilovač účinku ostatních bylin.',
            biohack: 'Ranní dávka se volí u lidí s nízkým ranním kortizolem. Forma DGL se cucá před jídlem kvůli žaludeční sliznici a tlak nezvyšuje.',
            folk: 'Theofrastos ji popsal už ve 3. století před naším letopočtem. Latinský název znamená doslova sladký kořen. V čínských recepturách ladí chuť i účinek ostatních bylin a tradičně se užívala na chrapot a vředy.' },
      en: { clinical: 'Anti-inflammatory, antiviral, antiallergic and liver-protective activity is described. Glycyrrhizin slows the breakdown of cortisol, which explains both the support in depletion and the rise in blood pressure. In formulas it is used to potentiate the other herbs.',
            biohack: 'A morning dose suits people with low morning cortisol. The DGL form is chewed before meals for the stomach lining and does not raise blood pressure.',
            folk: 'Theophrastus described it in the third century BCE. Its Latin name literally means sweet root. In Chinese formulas it harmonises both taste and effect, and it was traditionally used for hoarseness and ulcers.' } },
    schisandra: {
      cs: { clinical: 'Lignany, hlavně schisandrin, se zkoumají pro ochranu jater a mírné zlepšení pozornosti a výdrže. Data pocházejí převážně z Asie a z menších studií.',
            biohack: 'Kombinuje se s rhodiolou a eleutherem do trojice, která vzešla ze sovětského výzkumu výkonnosti. Bere se ráno s jídlem.',
            folk: 'V čínské medicíně se říká, že zasahuje všech pět orgánových systémů najednou — odtud pět chutí plodu. Tradičně se používala pro pleť a jako tonikum ledvin.' },
      en: { clinical: 'The lignans, mainly schisandrin, are studied for liver protection and modest gains in attention and stamina. Most data comes from Asia and from small trials.',
            biohack: 'Combined with rhodiola and eleuthero into the trio that came out of Soviet performance research. Taken in the morning with food.',
            folk: 'Chinese medicine holds that it reaches all five organ systems at once — hence the berry’s five flavours. Traditionally used for the skin and as a kidney tonic.' } },
    shilajit: {
      cs: { clinical: 'Menší studie sledují únavu, hladinu CoQ10 v mitochondriích a vstřebávání železa. U žen je dat výrazně méně než u mužů. Účinek se připisuje fulvové kyselině, která funguje jako přenašeč minerálů do buňky.',
            biohack: 'Rozpouští se v teplé, ne vroucí vodě. Bere se ráno, často spolu s CoQ10 nebo hořčíkem.',
            folk: 'V ájurvédě se mu říká přemožitel slabosti. Sbírá se v létě, kdy teplo vytlačí pryskyřici ze skalních spár.' },
      en: { clinical: 'Small studies look at fatigue, mitochondrial CoQ10 and iron uptake. There is far less data in women than in men. The effect is attributed to fulvic acid, which acts as a carrier of minerals into the cell.',
            biohack: 'Dissolve in warm, not boiling water. Taken in the morning, often alongside CoQ10 or magnesium.',
            folk: 'Ayurveda calls it the conqueror of weakness. It is gathered in summer, when heat pushes the resin out of the rock.' } },
    'he-shou-wu': {
      cs: { clinical: 'Zvířecí a menší lidské studie popisují antioxidační a neuroprotektivní účinek a vliv na dermální papily ve vlasovém folikulu. Zároveň jsou v literatuře popsané případy jaterní toxicity, častěji u vodného extraktu.',
            biohack: 'Používá se výhradně upravený kořen, tedy sušený a vařený — surový silně projímá. Bere se v cyklech, ne trvale, a s kontrolou jaterních testů.',
            folk: 'V čínské medicíně posiluje krev, šlachy, ledviny a játra. Taoističtí mniši ho řadili mezi tonika ducha. Jméno odkazuje na muže, kterému po užívání zčernaly vlasy.' },
      en: { clinical: 'Animal and smaller human studies describe antioxidant and neuroprotective effects and action on the dermal papilla in the hair follicle. Cases of liver toxicity are also on record, more often with the water extract.',
            biohack: 'Only the prepared root is used — dried and cooked, since the raw root is strongly laxative. Taken in cycles rather than continuously, with liver tests.',
            folk: 'Chinese medicine uses it to strengthen blood, tendons, kidneys and liver. Daoist monks counted it among the spirit tonics. Its name points to a man whose hair turned black again.' } },
    guduchi: {
      cs: { clinical: 'Studie na zvířatech i u lidí popisují ochranu jater před chemickým poškozením a podporu obnovy jaterních buněk. U revmatoidní artritidy se zkoumá právě proto, že imunitu podle potřeby tlumí i posiluje.',
            biohack: 'Bere se jako prášek nebo odvar ze stonku, obvykle v šestitýdenních cyklech. Kombinuje se s ashwagandhou při vyčerpání s častými infekcemi.',
            folk: 'V ájurvédě patří mezi rasájany a jméno amrita znamená nektar nesmrtelnosti. Tradičně se používala při horečkách a rekonvalescenci.' },
      en: { clinical: 'Animal and human studies describe protection of the liver against chemical damage and support for the regeneration of liver cells. It is studied in rheumatoid arthritis precisely because it both calms and strengthens immunity as needed.',
            biohack: 'Taken as stem powder or decoction, usually in six-week cycles. Combined with ashwagandha in depletion with frequent infections.',
            folk: 'In Ayurveda it is a rasayana, and the name amrita means nectar of immortality. Traditionally used in fevers and convalescence.' } },
    astragalus: {
      cs: { clinical: 'Zkoumá se hlavně pro imunitu a srdce — jedna studie u pacientů se srdečním selháním popsala výrazné zlepšení srdeční funkce po nitrožilním podání. Účinek se připisuje polysacharidům, které stimulují makrofágy a NK buňky.',
            biohack: 'Bere se dlouhodobě a preventivně, ne akutně při infekci. Kořen se dá vařit do vývaru jako běžná surovina.',
            folk: 'Huang qi znamená žlutý vůdce — podle barvy kořene a podle postavení mezi bylinami na posílení qi. V Číně se přidává do polévek celé rodině.' },
      en: { clinical: 'Studied mainly for immunity and the heart — one trial in heart failure patients reported a marked improvement in cardiac function after intravenous use. The effect is attributed to polysaccharides that stimulate macrophages and NK cells.',
            biohack: 'Taken long term and preventively rather than acutely during an infection. The root can be simmered into broth as an ordinary ingredient.',
            folk: 'Huang qi means yellow leader — for the colour of the root and its standing among the qi-strengthening herbs. In China it goes into soup for the whole family.' } },
    mucuna: {
      cs: { clinical: 'Obsahuje L-dopu, přímý předstupeň dopaminu, noradrenalinu a adrenalinu. Klinické studie u Parkinsonovy choroby ukázaly, že přírodní L-dopa se vstřebá rychleji než syntetická levodopa. Menší práce popisují nižší hladinu stresu a zlepšení nálady.',
            biohack: 'Hledá se extrakt standardizovaný na obsah L-dopy, obvykle 15 procent. Bere se nalačno a krátkodobě, ne denně po měsíce.',
            folk: 'Ve Střední Americe se boby praží a melou na nápoj podobný kávě. V Brazílii se semeno používalo na třes, v ájurvédě na neklid a nespavost.' },
      en: { clinical: 'It contains L-dopa, the direct precursor to dopamine, noradrenaline and adrenaline. Clinical trials in Parkinson’s found the natural L-dopa absorbed faster than synthetic levodopa. Smaller studies describe lower stress levels and better mood.',
            biohack: 'Look for an extract standardised to L-dopa, usually 15 percent. Taken fasted and short term, not daily for months.',
            folk: 'In Central America the beans are roasted and ground into a coffee-like drink. In Brazil the seed was used for tremor; in Ayurveda for restlessness and insomnia.' } },
    jiaogulan: {
      cs: { clinical: 'Zkoumá se pro krevní oběh, citlivost na inzulin a buněčnou energii. Popisuje se aktivace AMPK, tedy stejného přepínače, který tělo zapíná při pohybu a hladovění.',
            biohack: 'Pije se jako čaj dvakrát denně nebo se bere jako extrakt před tréninkem kvůli průtoku krve.',
            folk: 'V horách jižní Číny se jí říká bylina nesmrtelnosti — podle oblastí, kde se lidé dožívali vysokého věku a pili ji denně.' },
      en: { clinical: 'Studied for circulation, insulin sensitivity and cellular energy. Activation of AMPK is described — the same switch the body flips during exercise and fasting.',
            biohack: 'Drunk as a tea twice a day, or taken as an extract before training for blood flow.',
            folk: 'In the mountains of southern China it is called the herb of immortality, after regions where people lived long and drank it daily.' } },
    'vitamin-d3': {
      cs: { clinical: 'Při nízké hladině doplnění snižuje riziko zlomenin a infekcí dýchacích cest. U žen, které mají dost, už přínos mizí.',
            biohack: 'Cílí se na hladinu 25-OH-D mezi 75 a 125 nmol/l, tedy výš než laboratorní norma. Kombinuje se s K2 a hořčíkem, bez kterých se vitamin D špatně aktivuje. Rhonda Patrick patří k těm, kdo hladinu měří dvakrát ročně a dávku podle ní upravují.',
            folk: 'Dětem se dával rybí tuk a dospělým se říkalo „choďte na slunce". Obojí mířilo na totéž. V severských zemích se lžíce tresčího oleje podávala povinně ve školách ještě v polovině minulého století.' },
      en: { clinical: 'When levels are low, supplementing lowers fracture and respiratory infection risk. If you are already sufficient, the benefit fades.',
            biohack: 'The target is a 25-OH-D level between 75 and 125 nmol/l, higher than the lab reference. It is paired with K2 and magnesium, without which D activates poorly. Rhonda Patrick is among those who test twice a year and adjust the dose to the result.',
            folk: 'Children got cod liver oil and adults were told to go out in the sun. Both aimed at the same thing. In Nordic countries a spoon of cod liver oil was still handed out in schools in the mid twentieth century.' } },
    magnesium: {
      cs: { clinical: 'Nejlepší data má na svalové křeče, migrénu a usínání — hlavně u žen s nízkým příjmem ze stravy.',
            biohack: 'Glycinát na večer, threonát pro mozek, malát na únavu. Huberman ho řadí mezi látky na usínání, obvykle v kombinaci s theaninem a glycinem. Hořčíkové koupele jsou oblíbené, ale vstřebávání kůží prokázané není.',
            folk: 'Koupele v Epsomské soli se na ztuhlé svaly a neklid používají po generace. Minerální prameny s vysokým obsahem hořčíku byly odedávna cílem lázeňských pobytů. Hořká sůl se zároveň užívala vnitřně jako projímadlo.' },
      en: { clinical: 'Best data covers muscle cramps, migraine, and falling asleep — mainly in women with low dietary intake.',
            biohack: 'Glycinate at night, threonate for the brain, malate for fatigue. Huberman lists it among sleep-onset compounds, usually with theanine and glycine. Magnesium baths are popular, but absorption through skin is unproven.',
            folk: 'Epsom salt baths have been used for stiff muscles and restlessness for generations. Mineral springs rich in magnesium drew spa visitors for centuries. The same bitter salt was taken internally as a laxative.' } },
    iron: {
      cs: { clinical: 'Při prokázaném nedostatku výrazně zlepšuje únavu a výkon. Bez nedostatku nepřináší nic a zatěžuje tělo.',
            biohack: 'Sleduje se ferritin s cílem nad 50 µg/l, ne jen dolní hranice normy. Dávkování obden se vstřebává lépe než denní, protože mezitím klesne hepcidin. U sportovkyň se hlídá i takzvaná footstrike hemolýza při dlouhém běhu.',
            folk: 'Vařilo se v litinových hrncích a jedla se játra — tak se železo doplňovalo dřív.' },
      en: { clinical: 'With proven deficiency it clearly improves fatigue and performance. Without it, there is no benefit and some burden.',
            biohack: 'Ferritin is tracked with a target above 50 mcg/l rather than the bottom of the range. Every-other-day dosing absorbs better than daily, because hepcidin falls in between. In runners, footstrike haemolysis is watched as an extra drain.',
            folk: 'Cooking in cast iron and eating liver were how iron was topped up before supplements.' } },
    'omega-3': {
      cs: { clinical: 'Spolehlivě snižuje triglyceridy a podporuje srdce. U nálady funguje spíš jako doplněk léčby než náhrada.',
            biohack: 'Měří se omega-3 index s cílem 8 až 12 procent. Hlídá se poměr k omega-6 z rostlinných olejů, který je v běžné stravě kolem 15:1 místo 4:1. Rhonda Patrick patří k nejhlasitějším zastáncům vyšších dávek, ale její osobní protokol není doporučení pro všechny.',
            folk: 'Lžíce rybího tuku denně byla u babiček samozřejmost, i když nikdo neznal slovo EPA. V pobřežních kulturách se tučné ryby jedly několikrát týdně bez jakékoli teorie. Inuitská strava upoutala vědce právě nízkým výskytem srdečních nemocí.' },
      en: { clinical: 'Reliably lowers triglycerides and supports the heart. For mood it works alongside treatment, not instead of it.',
            biohack: 'The omega-3 index is measured with a target of 8 to 12 percent. The ratio to omega-6 from seed oils gets watched, since typical diets run near 15:1 instead of 4:1. Rhonda Patrick is among the loudest advocates for higher doses, though her personal protocol is not a general recommendation.',
            folk: 'A daily spoon of cod liver oil was standard long before anyone knew the word EPA. Coastal cultures ate oily fish several times a week without any theory behind it. The Inuit diet first drew researchers because of its low rate of heart disease.' } },
    b12: {
      cs: { clinical: 'Při nedostatku spolehlivě upraví únavu a brnění. Injekce jsou potřeba jen při poruše vstřebávání.',
            biohack: 'Preferuje se metylkobalamin před kyanokobalaminem. Sleduje se homocystein společně s folátem a B6 jako ukazatel metylace. U veganek se měří kyselina methylmalonová, která odhalí deficit dřív než samotná hladina B12.',
            folk: 'Tradiční kuchyně ho dodávala přes vnitřnosti, vejce a kvašené potraviny.' },
      en: { clinical: 'In deficiency it reliably fixes fatigue and tingling. Injections are only needed with absorption problems.',
            biohack: 'Methylcobalamin is preferred over cyanocobalamin. Homocysteine is tracked alongside folate and B6 as a methylation marker. In vegans, methylmalonic acid is measured, since it reveals deficiency earlier than B12 levels do.',
            folk: 'Traditional cooking supplied it through organ meats, eggs, and fermented foods.' } },
    protein: {
      cs: { clinical: 'Vyšší příjem chrání svalovou hmotu při hubnutí i ve vyšším věku — to je nejlépe doložený efekt.',
            biohack: 'Hlídá se leucin v porci, obvykle kolem 2,5 g na jídlo jako spouštěč svalové syntézy. Bílkoviny se rozkládají do tří až čtyř jídel denně místo jedné velké porce. Stacy Sims doporučuje ženám jíst bílkovinu do hodiny po tréninku, na rozdíl od staršího anabolického okna u mužů.',
            folk: 'Vývar z kostí a tvaroh byly odjakživa jídlem pro sílu a rekonvalescenci.' },
      en: { clinical: 'Higher intake protects muscle during weight loss and in later life — the best-documented effect.',
            biohack: 'Leucine per serving gets the attention, usually around 2.5 g per meal as the trigger for muscle synthesis. Protein is spread across three or four meals rather than one large portion. Stacy Sims advises women to eat protein within an hour of training, unlike the older anabolic-window advice aimed at men.',
            folk: 'Bone broth and curd cheese were always the foods for strength and recovery.' } },
    folate: {
      cs: { clinical: 'Jednoznačně snižuje riziko rozštěpu neurální trubice. Patří k nejsilnějším doporučením v těhotenství vůbec.',
            biohack: 'Řeší se varianta genu MTHFR a přechod na metylfolát místo kyseliny listové. Mluví se o „neproměněné kyselině listové" v krvi, jejíž význam ale zůstává nejasný. CDC i nadále uvádí, že varianta MTHFR není důvod se kyselině listové vyhýbat.',
            folk: 'Zelená listová zelenina se těhotným doporučovala dávno předtím, než se folát objevil.' },
      en: { clinical: 'Clearly reduces neural tube defects. One of the strongest recommendations in all of pregnancy care.',
            biohack: 'The MTHFR variant and switching to methylfolate instead of folic acid are the talking points. Unmetabolised folic acid in blood gets discussed, though its significance remains unclear. Public health guidance still states that an MTHFR variant is no reason to avoid folic acid.',
            folk: 'Leafy greens were recommended in pregnancy long before folate was discovered.' } },
    creatine: {
      cs: { clinical: 'Opakovaně potvrzený přínos pro sílu a objem tréninku, u žen stejně jako u mužů. Metaanalýza u žen po menopauze ukázala větší nárůst svalové hmoty ve spojení se silovým tréninkem. U kostní hustoty zatím jasný efekt prokázaný nebyl.',
            biohack: 'Nově se zkoumá vliv na náladu, nevyspání a energii mozku v přechodu. Stacy Sims doporučuje aktivním ženám 3 až 5 g denně a řadí ho mezi nejdůležitější doplňky po čtyřicítce. Rhonda Patrick ho má ve svém denním stacku v dávce 5 g.',
            folk: 'Maso a ryby byly vždycky „jídlo pro sílu". Kreatin je přesně to, co obsahují.' },
      en: { clinical: 'Repeatedly confirmed benefit for strength and training volume, in women as much as men. A meta-analysis in postmenopausal women showed greater lean mass gains when combined with resistance training. A clear effect on bone density has not been established.',
            biohack: 'Newer work looks at mood, sleep deprivation and brain energy in menopause. Stacy Sims recommends 3 to 5 g a day for active women and counts it among the most important supplements after 40. Rhonda Patrick takes 5 g daily as part of her own stack.',
            folk: 'Meat and fish were always strength food. Creatine is exactly what they carry.' } },
    calcium: {
      cs: { clinical: 'Samotný vápník zlomeninám brání jen málo. Funguje ve dvojici s vitaminem D a se zátěží kostí.',
            biohack: 'Preferuje se vápník z jídla a přidává se K2, aby mířil do kostí, ne do cév. Diskutuje se o riziku kalcifikace tepen při vysokých dávkách z doplňků. Doporučuje se spočítat příjem ze stravy a doplňovat jen rozdíl.',
            folk: 'Mák, mandle a mléčné výrobky byly tradiční „kostní" jídlo.' },
      en: { clinical: 'Calcium alone does little for fractures. It works paired with vitamin D and with loading the bone.',
            biohack: 'Food calcium is preferred, with K2 added so it lands in bone rather than arteries. The risk of arterial calcification from high supplemental doses gets debated. The advice is to calculate dietary intake and supplement only the shortfall.',
            folk: 'Poppy seed, almonds, and dairy were the traditional bone foods.' } },
    'vitamin-c': {
      cs: { clinical: 'Nachlazení nezastaví, ale může ho mírně zkrátit. Jasně prokázaná je pomoc se vstřebáváním železa.',
            biohack: 'Řeší se lipozomální formy a dělení dávky, protože vstřebávání má strop.',
            folk: 'Šípkový čaj a kysané zelí byly zimní zásobou vitaminu C.' },
      en: { clinical: 'It will not stop a cold but may shorten it slightly. The proven part is helping iron absorption.',
            biohack: 'Liposomal forms and split dosing get attention, since absorption has a ceiling.',
            folk: 'Rosehip tea and sauerkraut were the winter vitamin C store.' } },
    zinc: {
      cs: { clinical: 'Zkrácení nachlazení má data u pastilek užitých v prvních hodinách, ne u tablet po týdnu.',
            biohack: 'Sleduje se poměr zinku a mědi, obvykle kolem 15:1, aby dlouhodobé doplňování nevyčerpalo měď. Používá se „chuťový test" na odhad nedostatku, i když jeho spolehlivost je sporná. Večer s jídlem bývá snášený lépe než nalačno.',
            folk: 'Dýňová semínka a ústřice měly odjakživa pověst jídla pro plodnost.' },
      en: { clinical: 'Shortening a cold has data for lozenges in the first hours, not tablets a week in.',
            biohack: 'The zinc-to-copper ratio is tracked, usually near 15:1, so long-term supplementing does not deplete copper. A taste test is used to guess status, though its reliability is debatable. Evening with food is usually tolerated better than fasted.',
            folk: 'Pumpkin seeds and oysters always had a reputation as fertility foods.' } },
    b6: {
      cs: { clinical: 'Má data na zmírnění PMS i na ranní nevolnost v těhotenství, často v kombinaci s doxylaminem.',
            biohack: 'Doporučuje se aktivní forma P5P a hlídá se, aby dlouhodobá dávka nepřekročila 50 mg.',
            folk: 'Na nevolnost se tradičně sahalo po zázvoru. B6 míří na stejný cíl jinou cestou.' },
      en: { clinical: 'Has data for easing PMS and for morning sickness, often combined with doxylamine.',
            biohack: 'The active P5P form is preferred, with long-term doses kept under 50 mg.',
            folk: 'Ginger was the traditional answer to nausea. B6 aims at the same target another way.' } },
    iodine: {
      cs: { clinical: 'Doplnění v těhotenství chrání vývoj mozku dítěte. Nadbytek naopak může spustit poruchu štítné žlázy.',
            biohack: 'Testuje se jód z moči, hlavně u žen, které nepoužívají jodizovanou sůl.',
            folk: 'Mořské řasy a jodizovaná sůl patří k nejstarším veřejným zdravotním opatřením vůbec.' },
      en: { clinical: 'Supplementing in pregnancy protects fetal brain development. Excess can trigger thyroid trouble.',
            biohack: 'Urinary iodine is tested, especially by women avoiding iodised salt.',
            folk: 'Seaweed and iodised salt are among the oldest public health measures anywhere.' } },
    choline: {
      cs: { clinical: 'Vyšší příjem v těhotenství se v některých studiích pojí s lepší pamětí u dětí.',
            biohack: 'Sleduje se spolu s omega-3 jako stavebnice buněčných membrán a acetylcholinu.',
            folk: 'Vejce byla vždycky jídlo pro těhotné. Ne náhodou jsou nejbohatším zdrojem cholinu.' },
      en: { clinical: 'Higher intake in pregnancy links to better infant memory in some trials.',
            biohack: 'Tracked with omega-3 as the building set for cell membranes and acetylcholine.',
            folk: 'Eggs were always food for expectant mothers. They are also the richest choline source.' } },
    k2: {
      cs: { clinical: 'Data na hustotu kostí jsou slibná, ale studie jsou menší a většinou japonské.',
            biohack: 'Populární je forma MK-7 spolu s D3, kvůli „směrování" vápníku mimo cévy.',
            folk: 'Natto, kysané zelí a zrající sýry dodávaly K2 dávno předtím, než ho někdo pojmenoval.' },
      en: { clinical: 'Bone density data is promising, but trials are smaller and largely Japanese.',
            biohack: 'MK-7 with D3 is the popular pairing, for steering calcium away from arteries.',
            folk: 'Natto, sauerkraut, and aged cheese supplied K2 long before it had a name.' } },
    collagen: {
      cs: { clinical: 'Meta-analýzy ukazují mírné zlepšení hydratace a pružnosti pleti po 8–12 týdnech užívání.',
            biohack: 'Kombinuje se s vitaminem C a pro klouby se cílí na vyšší dávku 10–15 g.',
            folk: 'Vývar z kostí vařený přes noc byl tradiční lék na klouby i na pleť.' },
      en: { clinical: 'Meta-analyses show modest gains in skin hydration and elasticity after 8–12 weeks.',
            biohack: 'Paired with vitamin C, with a higher 10–15 g target for joints.',
            folk: 'Overnight bone broth was the traditional remedy for both joints and skin.' } },
    biotin: {
      cs: { clinical: 'Prokazatelně pomáhá jen při skutečném nedostatku, který je u zdravé ženy vzácný.',
            biohack: 'Bere se spíš jako součást B komplexu a hlídá se zkreslení laboratorních testů.',
            folk: 'Žloutky a ořechy patřily k tradiční péči o vlasy zevnitř.' },
      en: { clinical: 'Proven help only in true deficiency, which is rare in a healthy woman.',
            biohack: 'Treated as part of a B complex, with lab test interference watched.',
            folk: 'Egg yolks and nuts were the traditional inside-out hair care.' } },
    probiotics: {
      cs: { clinical: 'Nejlepší data má na průjem po antibiotikách a na některé opakované poševní infekce.',
            biohack: 'Sleduje se mikrobiomový test, kmeny na míru a vláknina jako krmivo pro bakterie.',
            folk: 'Kefír, kysané zelí a podmáslí byly domácí probiotika po staletí.' },
      en: { clinical: 'Best data is for antibiotic-associated diarrhoea and some recurrent vaginal infections.',
            biohack: 'Microbiome testing, targeted strains, and fibre as bacterial food get the focus.',
            folk: 'Kefir, sauerkraut, and buttermilk were the household probiotics for centuries.' } },
    coq10: {
      cs: { clinical: 'Data má u srdečního selhání a u svalových obtíží při statinech. U plodnosti jsou studie menší.',
            biohack: 'Preferuje se ubichinol a užívá se s tukem nebo omega-3 kvůli vstřebávání.',
            folk: 'Vnitřnosti a sardinky — tradiční „silná" jídla, která CoQ10 přirozeně obsahují.' },
      en: { clinical: 'Has data in heart failure and statin muscle complaints. Fertility trials are smaller.',
            biohack: 'Ubiquinol is preferred, taken with fat or omega-3 for absorption.',
            folk: 'Organ meats and sardines — traditional strong foods naturally rich in CoQ10.' } },
    selenium: {
      cs: { clinical: 'U autoimunitní tyreoiditidy snižuje protilátky, ale klinický dopad zůstává nejistý.',
            biohack: 'Často se dávkuje jen přes dva para ořechy denně a hladina se měří.',
            folk: 'Para ořechy a mořské ryby platily za jídlo „pro dobrou krev".' },
      en: { clinical: 'In autoimmune thyroiditis it lowers antibodies, though the clinical payoff stays uncertain.',
            biohack: 'Often dosed as two Brazil nuts a day, with levels measured.',
            folk: 'Brazil nuts and sea fish counted as food for good blood.' } },
    inositol: {
      cs: { clinical: 'U PCOS zlepšuje ovulaci a citlivost na inzulin v několika randomizovaných studiích.',
            biohack: 'Hodně se řeší poměr myo- a D-chiro-inositolu 40:1.',
            folk: 'Citrusy, luštěniny a pohanka ho obsahují. Tradiční strava ho dodávala sama.' },
      en: { clinical: 'In PCOS it improves ovulation and insulin sensitivity across several randomised trials.',
            biohack: 'The 40:1 myo- to D-chiro-inositol ratio is the main talking point.',
            folk: 'Citrus, legumes, and buckwheat carry it. Traditional diets supplied it quietly.' } },
    'l-theanine': {
      cs: { clinical: 'Zlepšuje pocit klidu a pozornost, nejzřetelněji v kombinaci s kofeinem.',
            biohack: 'Klasická dvojice je 100 mg theaninu na 50 mg kofeinu, aby káva nervovala míň.',
            folk: 'Zelený čaj byl v Asii nápojem pro soustředěnou mysl při meditaci.' },
      en: { clinical: 'Improves felt calm and attention, most clearly when combined with caffeine.',
            biohack: 'The classic stack is 100 mg theanine to 50 mg caffeine, to take the edge off coffee.',
            folk: 'Green tea was the drink for a focused mind during meditation in Asia.' } },
    melatonin: {
      cs: { clinical: 'Zkracuje dobu usínání a pomáhá při jet lagu. Na dlouhodobou nespavost to ale lék není.',
            biohack: 'Prosazují se mikrodávky 0,3 mg a ranní světlo místo stále vyšších tablet.',
            folk: 'Tma po setmění a večerní bylinkový čaj dělaly totéž bez tablety.' },
      en: { clinical: 'Shortens time to fall asleep and helps jet lag. It is not a cure for long-term insomnia.',
            biohack: 'Microdoses of 0.3 mg and morning light are favoured over ever-bigger tablets.',
            folk: 'Darkness after dusk and an evening herbal tea did the same without a pill.' } },
    electrolytes: {
      cs: { clinical: 'Při zátěži nad hodinu a v horku snižují riziko křečí i nebezpečně nízkého sodíku.',
            biohack: 'Sleduje se ztráta sodíku potem — kdo má na tričku bílé mapy, potřebuje ho víc.',
            folk: 'Slaný vývar po nemoci nebo dřině je nejstarší iontový nápoj, jaký známe.' },
      en: { clinical: 'Over an hour of effort and in heat they cut the risk of cramps and dangerously low sodium.',
            biohack: 'Sweat sodium loss is tracked — white marks on your shirt mean you need more.',
            folk: 'Salty broth after illness or hard work is the oldest sports drink we know.' } },
    ashwagandha: {
      cs: { clinical: 'Menší randomizované studie ukazují pokles vnímaného stresu a hladiny kortizolu.',
            biohack: 'Používají se standardizované extrakty (KSM-66, Sensoril) a cykluje se po 8–12 týdnech.',
            folk: 'V ájurvédě patří mezi rasájany — byliny pro sílu a dlouhověkost. Užívá se tisíce let.' },
      en: { clinical: 'Smaller randomised trials show drops in perceived stress and cortisol.',
            biohack: 'Standardised extracts (KSM-66, Sensoril) are used, cycled every 8–12 weeks.',
            folk: 'In Ayurveda it is a rasayana — a herb for strength and long life, used for millennia.' } },
    rhodiola: {
      cs: { clinical: 'Data má na únavu z vyčerpání a mentální výkon, studie jsou ale malé a krátké.',
            biohack: 'Hledají se extrakty se 3 % rosavinů a 1 % salidrosidu, užívané ráno nalačno.',
            folk: 'Na Sibiři a ve Skandinávii se dávala před dlouhou cestou nebo prací v zimě.' },
      en: { clinical: 'Data covers burnout fatigue and mental performance, though trials are small and short.',
            biohack: 'Extracts with 3% rosavins and 1% salidroside, taken fasted in the morning, are sought.',
            folk: 'In Siberia and Scandinavia it was given before a long journey or winter work.' } },
    maca: {
      cs: { clinical: 'Malé studie naznačují lepší libido a náladu, kvalita důkazů je ale zatím nízká.',
            biohack: 'Rozlišuje se žlutá, červená a černá maca; preferuje se želatinizovaná forma pro trávení.',
            folk: 'V Andách se pěstuje tisíce let jako jídlo pro plodnost a výdrž ve vysoké nadmořské výšce.' },
      en: { clinical: 'Small studies hint at better libido and mood, but evidence quality is still low.',
            biohack: 'Yellow, red, and black maca are distinguished; the gelatinised form is easier to digest.',
            folk: 'Grown in the Andes for millennia as food for fertility and endurance at altitude.' } },
    vitex: {
      cs: { clinical: 'Několik studií ukazuje zmírnění PMS a napětí v prsou oproti placebu.',
            biohack: 'Sleduje se vliv na prolaktin; doporučuje se ráno a vydržet aspoň tři cykly.',
            folk: 'Ve středověku se mu říkalo „mnišský pepř" — měl v klášterech tlumit touhu.' },
      en: { clinical: 'Several trials show PMS and breast tenderness easing versus placebo.',
            biohack: 'Its effect on prolactin is tracked; taken in the morning, given at least three cycles.',
            folk: 'Known as monk\'s pepper in the Middle Ages — said to quiet desire in monasteries.' } },
    'black-cohosh': {
      cs: { clinical: 'Patří k nejlépe prozkoumaným bylinám na návaly. Výsledky jsou smíšené, ale nadějné.',
            biohack: 'Používají se standardizované extrakty a při delším užívání se hlídají jaterní testy.',
            folk: 'Severoameričtí domorodci ji používali na ženské potíže a při porodu po staletí.' },
      en: { clinical: 'Among the best-studied herbs for hot flashes. Results are mixed but promising.',
            biohack: 'Standardised extracts are used, with liver tests watched on longer courses.',
            folk: 'Native American communities used it for women\'s complaints and childbirth for centuries.' } },
    sage: {
      cs: { clinical: 'Malé studie ukazují pokles návalů a nočního pocení po čtyřech až osmi týdnech.',
            biohack: 'Sahá se po standardizovaných extraktech místo silic, kvůli obsahu thujonu.',
            folk: '„Proč by měl umírat ten, kdo má na zahradě šalvěj?" ptalo se středověké pořekadlo.' },
      en: { clinical: 'Small studies show flashes and night sweats easing after four to eight weeks.',
            biohack: 'Standardised extracts are chosen over essential oils because of thujone.',
            folk: '"Why should a man die who has sage in his garden?" asked a medieval saying.' } },
    epo: {
      cs: { clinical: 'Na návaly horka výsledky nepřesvědčily. U citlivosti prsou jsou data o něco lepší.',
            biohack: 'Zajímavá je kyselina gama-linolenová (GLA) a její protizánětlivý potenciál.',
            folk: 'Domorodci v Severní Americe pupalku používali na kůži a otoky — odtud „king\'s cure-all".' },
      en: { clinical: 'For hot flashes the results disappoint. For breast tenderness the data is a little better.',
            biohack: 'Gamma-linolenic acid (GLA) and its anti-inflammatory potential draw the interest.',
            folk: 'Native peoples used it on skin and swelling — hence the name king\'s cure-all.' } },
    'red-clover': {
      cs: { clinical: 'Metaanalýzy ukazují mírné snížení návalů, efekt je ale blízko placebu.',
            biohack: 'Sleduje se, jestli vaše střevní bakterie umí izoflavony přeměnit na equol — ne každá to umí.',
            folk: 'Červený jetel se vařil jako čaj „na čištění krve" a na kožní potíže.' },
      en: { clinical: 'Meta-analyses show a mild drop in flashes, though the effect sits close to placebo.',
            biohack: 'Whether your gut bacteria convert isoflavones into equol is the interesting part — not everyone\'s do.',
            folk: 'Red clover tea was brewed to cleanse the blood and calm skin complaints.' } },
    reishi: {
      cs: { clinical: 'Menší studie ukazují zlepšení kvality spánku a nižší únavu. Výsledky ale nejsou jednotné a vzorky bývají pod sto lidí. Na imunitu existují laboratorní data, klinických je málo.',
            biohack: 'Pije se večer jako „houbové kakao". Sleduje se obsah triterpenů, protože právě ty nesou zklidnění. Bez alkoholové extrakce v přípravku nejsou, takže vodní extrakt na spánek nestačí.',
            folk: 'V Číně ling-č, v Japonsku reiši. Byla vyhrazená císařům a v taoismu patřila mezi byliny nesmrtelnosti. Řadí se mezi ty, které „uklidňují šen", tedy ducha a mysl.' },
      en: { clinical: 'Smaller trials show better sleep quality and less fatigue. Results are inconsistent and samples usually under a hundred people. Immune effects have lab data but little clinical evidence.',
            biohack: 'Drunk in the evening as mushroom cacao. Triterpene content gets tracked, since that is what carries the calm. Without alcohol extraction they are absent, so a water extract will not do for sleep.',
            folk: 'Ling zhi in China, reishi in Japan. It was reserved for emperors and counted among the Taoist herbs of immortality. It belongs to the group that calms the shen, the spirit and mind.' } },
    'lions-mane': {
      cs: { clinical: 'Japonská studie u starších dospělých ukázala zlepšení kognitivních testů po 16 týdnech. Po vysazení efekt během měsíce vymizel. Ostatní studie jsou malé a krátké.',
            biohack: 'Bere se ráno, často s kávou nebo omega-3. Diskutuje se rozdíl mezi hericenony z plodnice a erinaciny z mycelia. Erinaciny lépe procházejí do mozku, což je vzácný případ, kdy má mycelium výhodu.',
            folk: 'V Číně se podávala mnichům před meditací pro soustředění. Její jméno chou-tchou-ku znamená „opičí hlava" podle vzhledu. Tradičně se vařila v polévkách, ne jako extrakt.' },
      en: { clinical: 'A Japanese trial in older adults showed better cognitive scores after 16 weeks. The effect faded within a month of stopping. Other studies are small and short.',
            biohack: 'Taken in the morning, often with coffee or omega-3. The debate is hericenones from the fruiting body versus erinacines from mycelium. Erinacines cross into the brain better, a rare case where mycelium wins.',
            folk: 'In China it was given to monks before meditation for focus. Its name hou tou gu means monkey head, after its appearance. Traditionally it went into soups rather than extracts.' } },
    cordyceps: {
      cs: { clinical: 'Studie na vytrvalostním výkonu ukazují mírné zvýšení VO2 max po třech až šesti týdnech. Efekt je výraznější u netrénovaných než u sportovkyň. U starších dospělých se zkoumá i vliv na únavu.',
            biohack: 'Populární před ranním tréninkem místo druhé kávy. Rozlišuje se militaris, pěstovaný a bohatší na kordycepin, a CS-4, kmen odvozený ze sinensis. Večer se neužívá, protože ruší spánek.',
            folk: 'Tibetští pastevci si jí všimli, když jejich jakové po pastvě v místech s cordycepsem překypovali energií. V čínské medicíně tonizuje ledviny a plíce, tedy dech a výdrž. Divoká houba patří k nejdražším surovinám světa.' },
      en: { clinical: 'Endurance trials show modest VO2 max gains after three to six weeks. The effect is clearer in untrained people than in athletes. Fatigue in older adults is also being studied.',
            biohack: 'Popular before a morning workout in place of a second coffee. Militaris, cultivated and richer in cordycepin, is distinguished from CS-4, a strain derived from sinensis. Not taken in the evening, as it disturbs sleep.',
            folk: 'Tibetan herders noticed it when their yaks grazed where it grew and became visibly livelier. In Chinese medicine it tonifies kidney and lung, meaning breath and stamina. The wild mushroom is among the priciest raw materials on earth.' } },
    tremella: {
      cs: { clinical: 'Klinických studií u lidí je velmi málo. Laboratorní data potvrzují mimořádnou schopnost vázat vodu a antioxidační působení. Bezpečnost je dobrá, protože jde o běžnou potravinu.',
            biohack: 'Objevuje se v kosmetice jako rostlinná alternativa kyseliny hyaluronové. Její molekuly jsou menší, takže pronikají do svrchních vrstev pokožky lépe. Kombinuje se s kolagenem a vitaminem C.',
            folk: 'Čínská císařovna Jang Kuej-fej ji prý jedla denně pro pleť. V TCM se řadí mezi byliny vyživující jin, tedy doplňující vláhu. Tradičně se vaří jako sladká polévka s jujubou a kustovnicí.' },
      en: { clinical: 'Human clinical trials are very scarce. Lab data confirms exceptional water-binding capacity and antioxidant action. Safety is good, since it is an ordinary food.',
            biohack: 'It appears in cosmetics as a plant alternative to hyaluronic acid. Its molecules are smaller, so they reach the upper skin layers more easily. Often combined with collagen and vitamin C.',
            folk: 'The Chinese empress Yang Guifei reportedly ate it daily for her complexion. In TCM it nourishes yin, replenishing moisture. Traditionally simmered into a sweet soup with jujube and goji.' } },
    chaga: {
      cs: { clinical: 'U lidí zatím prakticky bez kontrolovaných studií. Laboratorní data ukazují velmi vysokou antioxidační kapacitu a protizánětlivé působení.',
            biohack: 'Pije se jako náhrada ranní kávy, často s kakaem a skořicí. Sleduje se obsah betulinové kyseliny, kterou houba přebírá z březové kůry.',
            folk: 'Na Sibiři a v Karélii se vařila jako čaj po staletí; za války sloužila i jako náhražka kávy.' },
      en: { clinical: 'Almost no controlled human trials exist. Lab data shows very high antioxidant capacity and anti-inflammatory action.',
            biohack: 'Drunk as a morning coffee substitute, often with cacao and cinnamon. Betulinic acid, drawn from the birch bark, is what gets tracked.',
            folk: 'Simmered as tea across Siberia and Karelia for centuries, and used as a coffee substitute in wartime.' } },
    'turkey-tail': {
      cs: { clinical: 'Frakce PSK je v Japonsku od 80. let schválená jako doplňková léčba a patří k nejlépe zdokumentovaným houbovým extraktům vůbec.',
            biohack: 'Sleduje se hlavně jako prebiotikum — v menších studiích mění složení střevního mikrobiomu.',
            folk: 'V Číně se jun-č pila na posílení čchi při dlouhé rekonvalescenci. Roste běžně i v českých lesích.' },
      en: { clinical: 'Its PSK fraction has been approved in Japan since the 1980s as an adjuvant therapy, making it among the best-documented mushroom extracts.',
            biohack: 'Followed mainly as a prebiotic — smaller studies show it shifts gut microbiome composition.',
            folk: 'In China, yun zhi was decocted to strengthen qi during long convalescence. It grows commonly in European woods too.' } },
    shiitake: {
      cs: { clinical: 'Lentinan se v Japonsku podává injekčně jako podpůrná léčba. U houby jako potraviny jsou data slabší, ale konzistentní u cholesterolu.',
            biohack: 'Sušení na slunci lamelami vzhůru zvyšuje obsah vitaminu D2 — pár hodin stačí.',
            folk: 'V Číně doložená přes tisíc let. Za dynastie Ming se předepisovala na dlouhověkost a dýchání.' },
      en: { clinical: 'Lentinan is given injectably in Japan as supportive therapy. Food-level data is weaker but consistent for cholesterol.',
            biohack: 'Sun-drying gills-up raises vitamin D2 content — a few hours is enough.',
            folk: 'Documented in China for over a thousand years, prescribed in the Ming dynasty for longevity and breathing.' } },
    maitake: {
      cs: { clinical: 'D-frakce má malé studie na imunitní markery. U PCOS jedna japonská studie ukázala podporu ovulace srovnatelnou s klomifenem.',
            biohack: 'Sleduje se pro glykémii a citlivost na inzulin, často spolu s berberinem nebo inositolem.',
            folk: 'V Japonsku se sbírala jako poklad — jméno znamená tančící houba, prý podle radosti nálezců.' },
      en: { clinical: 'The D-fraction has small trials on immune markers. In PCOS, one Japanese study showed ovulation support comparable to clomiphene.',
            biohack: 'Followed for blood sugar and insulin sensitivity, often stacked with berberine or inositol.',
            folk: 'Hunted as treasure in Japan — the name means dancing mushroom, for the joy of finding one.' } },
    poria: {
      cs: { clinical: 'Samostatných klinických studií je minimum. Většina dat pochází ze směsí, kde je poria jednou z mnoha složek.',
            biohack: 'Zajímavá hlavně pro spánek a jako jemná podpora ledvin; v západních stacích se objevuje zřídka.',
            folk: 'Fu-ling patří k nejčastěji předepisovaným bylinám čínské medicíny — je ve stovkách klasických receptur na neklid, otoky a slabé trávení.' },
      en: { clinical: 'Standalone clinical trials barely exist. Most data comes from formulas where poria is one ingredient among many.',
            biohack: 'Of interest mainly for sleep and gentle kidney support; rarely seen in Western stacks.',
            folk: 'Fu ling is among the most-prescribed herbs in Chinese medicine, appearing in hundreds of classical formulas for restlessness, swelling and weak digestion.' } },
    nad: {
      cs: { clinical: 'U lidí zatím jen malé studie. NAD+ v krvi spolehlivě stoupá, ale přínos pro zdraví či energii se zatím jednoznačně neprokázal.',
            biohack: 'Jedna z nejsledovanějších látek longevity scény — David Sinclair ji proslavil, Asprey ji řadí do ranního stacku. Bere se ráno, často s resveratrolem nebo TMG.',
            folk: 'Žádná tradice. NAD+ byl objeven roku 1906 při výzkumu kvašení, doplňky přišly až po roce 2015.' },
      en: { clinical: 'Only small human studies so far. Blood NAD+ rises reliably, but a clear health or energy benefit has not been shown.',
            biohack: 'One of the most-watched longevity compounds — popularised by David Sinclair, part of Asprey\'s morning stack. Taken early, often with resveratrol or TMG.',
            folk: 'No tradition at all. NAD+ was discovered in 1906 in fermentation research; supplements arrived after 2015.' } },
    pqq: {
      cs: { clinical: 'Malé japonské studie ukazují zlepšení únavy, spánku a nálady po 8 týdnech při 20 mg denně.',
            biohack: 'Bere se jako „mitochondriální dvojka" s koenzymem Q10 — PQQ tvoří nové mitochondrie, Q10 pohání ty stávající.',
            folk: 'Přirozeně je v nattu, petrželce, kiwi a zeleném čaji. Objeven byl až v 70. letech.' },
      en: { clinical: 'Small Japanese trials show improvements in fatigue, sleep and mood after eight weeks at 20 mg.',
            biohack: 'Taken as the mitochondrial pair with CoQ10 — PQQ builds new mitochondria, Q10 powers the existing ones.',
            folk: 'Found naturally in natto, parsley, kiwi and green tea. Only discovered in the 1970s.' } },
    ala: {
      cs: { clinical: 'Nejsilnější data má u diabetické neuropatie. U PCOS zlepšuje citlivost na inzulin, často v kombinaci s myo-inositolem.',
            biohack: 'Preferuje se R-forma (přirozená) místo racemické směsi a kombinuje se s L-karnitinem pro mitochondrie.',
            folk: 'Tělo si ji vyrábí samo. V jídle je hlavně ve špenátu, brokolici a vnitřnostech.' },
      en: { clinical: 'Strongest data is in diabetic neuropathy. In PCOS it improves insulin sensitivity, often with myo-inositol.',
            biohack: 'The natural R-form is preferred over the racemic mix, and stacked with L-carnitine for mitochondria.',
            folk: 'The body makes its own. In food it is mainly spinach, broccoli and organ meats.' } },
    glycine: {
      cs: { clinical: 'Studie na 3 g před spaním ukazují rychlejší usínání a lepší pocit vyspání, bez ranní malátnosti.',
            biohack: 'Huberman ho jmenuje mezi látkami na usínání; často jde do večerní trojice glycin + hořčík + theanin. Asprey ho spojuje s kolagenem a spánkem.',
            folk: 'Vývar z kostí je glycinem nabitý — tradiční „polévka na zotavení" měla svůj důvod.' },
      en: { clinical: 'Trials of 3 g before bed show faster sleep onset and better perceived rest, without morning grogginess.',
            biohack: 'Huberman lists it among sleep-onset compounds; it often forms an evening trio with magnesium and theanine.',
            folk: 'Bone broth is loaded with glycine — the traditional recovery soup had a reason behind it.' } },
    taurine: {
      cs: { clinical: 'Data u lidí zatím hlavně na krevní tlak, výkon a regeneraci. Zvířecí studie z roku 2023 vzbudily velký zájem o stárnutí.',
            biohack: 'Rhonda Patrick o něm mluví v souvislosti s mitochondriemi a srdcem; běžná dávka je 1–3 g, u sportovkyň i před tréninkem.',
            folk: 'Objeven v býčí žluči roku 1827 — odtud název. Tradičně se získával z mořských plodů.' },
      en: { clinical: 'Human data mainly covers blood pressure, performance and recovery. A 2023 animal study sparked major interest in ageing.',
            biohack: 'Rhonda Patrick discusses it for mitochondria and heart; 1–3 g is typical, sometimes pre-training for athletes.',
            folk: 'Discovered in ox bile in 1827 — hence the name. Traditionally obtained from seafood.' } },
    berberine: {
      cs: { clinical: 'U PCOS a inzulinové rezistence srovnatelný s metforminem v několika studiích, ale s menšími vzorky a kratší dobou.',
            biohack: 'Přezdívá se mu „přírodní Ozempic", což je zavádějící. Užívá se 20 minut před jídlem, cykluje se po 8–12 týdnech.',
            folk: 'Dřišťál a koptis se v čínské medicíně používaly na střevní infekce a průjmy po tisíce let.' },
      en: { clinical: 'In PCOS and insulin resistance it matched metformin in several trials, though with smaller samples and shorter runs.',
            biohack: 'Nicknamed "nature\'s Ozempic", which is misleading. Taken 20 minutes before meals and cycled every 8–12 weeks.',
            folk: 'Barberry and coptis were used in Chinese medicine for gut infections and diarrhoea for millennia.' } },
    ginger: {
      cs: { clinical: 'Metaanalýza z roku 2024 potvrdila zmírnění menstruační bolesti proti placebu. U těhotenské nevolnosti pomáhá, kvalita studií je ale nízká.',
            biohack: 'Sleduje se obsah gingerolů ve standardizovaném extraktu a užívání první tři dny cyklu.',
            folk: 'V ájurvédě i čínské medicíně „univerzální lék". Na nevolnost se používá tisíce let.' },
      en: { clinical: 'A 2024 meta-analysis confirmed less period pain versus placebo. It helps pregnancy nausea, though study quality is low.',
            biohack: 'Gingerol content in standardised extracts and dosing on the first three days get the attention.',
            folk: 'A universal remedy in both Ayurveda and Chinese medicine, used for nausea for millennia.' } },
    saffron: {
      cs: { clinical: 'Přehled randomizovaných studií z roku 2025 našel významné zlepšení příznaků PMS i menstruační bolesti.',
            biohack: 'Diskutuje se vliv na serotonin a používají se standardizované extrakty kolem 30 mg denně.',
            folk: 'V perské medicíně byl šafrán bylinou na smutek a ženské potíže — a zároveň platidlem.' },
      en: { clinical: 'A 2025 review of randomised trials found meaningful improvement in both PMS and period pain.',
            biohack: 'Its serotonin effects are discussed, with standardised extracts around 30 mg a day.',
            folk: 'In Persian medicine saffron was the herb for sorrow and women\'s complaints — and also currency.' } },
    nac: {
      cs: { clinical: 'Metaanalýzy u PCOS naznačují metabolické i reprodukční přínosy, výsledky se ale hodně liší. Není to léčba první volby.',
            biohack: 'Sleduje se jako prekurzor glutathionu a často se kombinuje s inositolem.',
            folk: 'Nic tradičního — v medicíně se používá od 60. let jako lék na hleny a otravu paracetamolem.' },
      en: { clinical: 'Meta-analyses in PCOS suggest metabolic and reproductive benefits, but results vary a lot. Not a first-line treatment.',
            biohack: 'Tracked as a glutathione precursor and often stacked with inositol.',
            folk: 'Nothing traditional — it has been a mucus-thinning and paracetamol-antidote drug since the 1960s.' } },
    cranberry: {
      cs: { clinical: 'Cochrane přehled 50 studií: u žen s opakovanými záněty močových cest brusinky riziko pravděpodobně snižují. U těhotných přínos prokázán nebyl.',
            biohack: 'Místo džusu se sleduje obsah proanthokyanidinů (PAC) — cílem bývá 36 mg denně.',
            folk: 'Severoameričtí domorodci používali brusinky na močové potíže i na rány.' },
      en: { clinical: 'A Cochrane review of 50 trials: in women with recurrent UTIs, cranberry probably lowers the risk. No benefit shown in pregnancy.',
            biohack: 'Proanthocyanidin (PAC) content replaces juice — 36 mg a day is the usual target.',
            folk: 'Native American communities used cranberries for urinary complaints and wounds.' } },
    'd-mannose': {
      cs: { clinical: 'Dvojitě zaslepená studie z roku 2024 na 598 ženách: 2 g denně po šest měsíců nesnížily počet zánětů proti placebu.',
            biohack: 'Ještě donedávna patřila ke standardu doporučení. Dobrý příklad, jak se doporučení mění, když přijdou data.',
            folk: 'Žádná tradice — je to cukr izolovaný moderní chemií, popularitu získal přes internet.' },
      en: { clinical: 'A 2024 double-blind trial in 598 women: 2 g a day for six months did not reduce infections versus placebo.',
            biohack: 'Until recently a standard recommendation. A good example of advice changing when data arrives.',
            folk: 'No tradition here — an isolated sugar that became popular through the internet.' } },
    'vitamin-a': {
      cs: { clinical: 'Jako živina nezbytný. V těhotenství má ale horní hranici 3 000 µg RAE denně, protože nadbytek retinolu poškozuje plod.',
            biohack: 'Řeší se poměr retinolu a beta-karotenu a schopnost těla karoten přeměňovat, která se mezi lidmi liší.',
            folk: 'Játra byla tradičním jídlem pro zrak — a zároveň nejrychlejší cestou, jak vitaminu A přijmout příliš.' },
      en: { clinical: 'Essential as a nutrient. In pregnancy the ceiling is 3,000 mcg RAE a day, because excess retinol harms the fetus.',
            biohack: 'The retinol-to-beta-carotene ratio and how well you convert carotene (it varies) are the talking points.',
            folk: 'Liver was the traditional food for eyesight — and the fastest way to get far too much vitamin A.' } },
    shatavari: {
      cs: { clinical: 'Klinických dat je zatím velmi málo, většina studií proběhla na zvířatech.',
            biohack: 'Zkoumá se jako fytoestrogen a podpora laktace, zatím v malých studiích.',
            folk: 'Její jméno v ájurvédě znamená „ta, která má sto manželů" — bylina pro ženskou vitalitu.' },
      en: { clinical: 'Clinical data is still very limited; most studies were done in animals.',
            biohack: 'Explored as a phytoestrogen and lactation support, so far in small studies.',
            folk: 'Its Ayurvedic name means "she who has a hundred husbands" — a herb for women\'s vitality.' } }
  };

  /* ═══ evidence grades (per indication), EU upper limits, pregnancy status ═══ */
  const GRADE_META = {
    A: { c: 'var(--teal)', cs: 'Silné důkazy', en: 'Strong evidence' },
    B: { c: '#4f9e63', cs: 'Dobré důkazy', en: 'Good evidence' },
    C: { c: 'var(--gold)', cs: 'Slibné, ale neprůkazné', en: 'Promising, not proven' },
    D: { c: 'var(--violet)', cs: 'Tradiční užití', en: 'Traditional use' },
    E: { c: 'var(--coral)', cs: 'Důkazy nepodporují', en: 'Evidence says no' }
  };

  /* grade applies to a named indication — the same nutrient scores differently elsewhere */
  const EVIDENCE = {
    amalaki: { g: 'D', cs: 'jako antioxidant — data jsou zatím útržkovitá', en: 'as an antioxidant — data is still patchy' },
    eleuthero: { g: 'D', cs: 'na výdrž a zotavení — studie jsou malé', en: 'for endurance and recovery — studies are small' },
    ginseng: { g: 'C', cs: 'na únavu a pozornost — výsledky jsou smíšené', en: 'for fatigue and attention — results are mixed' },
    tulsi: { g: 'C', cs: 'na úzkost a stres — studie jsou krátké', en: 'for anxiety and stress — trials are short' },
    licorice: { g: 'D', cs: 'na vyčerpání — chybí kontrolované studie', en: 'for depletion — controlled trials are lacking' },
    schisandra: { g: 'D', cs: 'na výkon a játra — data jsou předběžná', en: 'for performance and liver — data is preliminary' },
    shilajit: { g: 'D', cs: 'na únavu — u žen data prakticky chybí', en: 'for fatigue — almost no data in women' },
    'he-shou-wu': { g: 'D', cs: 'na vlasy — hlavně tradiční užití', en: 'for hair — largely traditional use' },
    guduchi: { g: 'D', cs: 'na imunitu — studie jsou malé', en: 'for immunity — studies are small' },
    astragalus: { g: 'D', cs: 'na imunitu a srdce — data jsou předběžná', en: 'for immunity and heart — data is preliminary' },
    mucuna: { g: 'C', cs: 'na dopamin a náladu — nejlepší data jsou u Parkinsonovy choroby', en: 'for dopamine and mood — the best data is in Parkinson’s' },
    jiaogulan: { g: 'D', cs: 'na oběh a metabolismus — studie jsou malé', en: 'for circulation and metabolism — studies are small' },
    'vitamin-d3': { g: 'A', cs: 'pro kosti a doplnění nedostatku', en: 'for bone health and correcting deficiency' },
    folate: { g: 'A', cs: 'pro prevenci rozštěpu neurální trubice', en: 'for preventing neural tube defects' },
    iron: { g: 'A', cs: 'při prokázaném nedostatku', en: 'for proven deficiency' },
    calcium: { g: 'A', cs: 'pro dostatečný příjem a kosti', en: 'for adequacy and bone' },
    b12: { g: 'A', cs: 'při nedostatku a u veganek', en: 'for deficiency and vegan diets' },
    iodine: { g: 'A', cs: 'v těhotenství a při nedostatku', en: 'in pregnancy and deficiency' },
    choline: { g: 'A', cs: 'pro vývoj mozku v těhotenství', en: 'for fetal brain development' },
    'omega-3': { g: 'A', cs: 'v těhotenství (DHA)', en: 'in pregnancy (DHA)' },
    protein: { g: 'A', cs: 'pro udržení svalů', en: 'for maintaining muscle' },
    creatine: { g: 'B', cs: 'se silovým tréninkem po menopauze', en: 'with resistance training after menopause' },
    magnesium: { g: 'B', cs: 'jako esenciální živina (na PMS slabší)', en: 'as an essential nutrient (weaker for PMS)' },
    zinc: { g: 'B', cs: 'při nedostatku a na nachlazení', en: 'for deficiency and colds' },
    cranberry: { g: 'B', cs: 'pro prevenci opakovaných zánětů močových cest', en: 'for preventing recurrent UTIs' },
    collagen: { g: 'B', cs: 'pro pleť; u kostí jen konkrétní peptidy', en: 'for skin; bone only for specific peptides' },
    'vitamin-c': { g: 'B', cs: 'pro vstřebávání železa', en: 'for iron absorption' },
    k2: { g: 'C', cs: 'pro hustotu kostí', en: 'for bone density' },
    selenium: { g: 'C', cs: 'u autoimunitní tyreoiditidy', en: 'in autoimmune thyroiditis' },
    inositol: { g: 'C', cs: 'u PCOS — lze zvážit, ale efekt není jistý', en: 'in PCOS — may be considered, effect uncertain' },
    coq10: { g: 'C', cs: 'u snížené ovariální rezervy při IVF', en: 'in diminished ovarian reserve during IVF' },
    nac: { g: 'C', cs: 'u PCOS a metabolických ukazatelů', en: 'in PCOS and metabolic markers' },
    ginger: { g: 'C', cs: 'na menstruační bolest a nevolnost v těhotenství', en: 'for period pain and pregnancy nausea' },
    saffron: { g: 'C', cs: 'na PMS a menstruační bolest', en: 'for PMS and period pain' },
    vitex: { g: 'C', cs: 'na PMS — data jsou předběžná', en: 'for PMS — evidence is preliminary' },
    'black-cohosh': { g: 'C', cs: 'na návaly u standardizovaných extraktů', en: 'for flashes, standardised extracts only' },
    probiotics: { g: 'C', cs: 'po antibiotikách; u bakteriální vaginózy neprokázáno', en: 'after antibiotics; unproven for BV' },
    b6: { g: 'C', cs: 'na PMS a ranní nevolnost', en: 'for PMS and morning sickness' },
    melatonin: { g: 'B', cs: 'na usínání a jet lag', en: 'for sleep onset and jet lag' },
    'l-theanine': { g: 'C', cs: 'na klid a soustředění', en: 'for calm focus' },
    electrolytes: { g: 'B', cs: 'při zátěži nad hodinu a v horku', en: 'over an hour of effort and in heat' },
    biotin: { g: 'D', cs: 'na vlasy bez prokázaného nedostatku', en: 'for hair without proven deficiency' },
    ashwagandha: { g: 'C', cs: 'na stres a spánek; na menopauzu chybí', en: 'for stress and sleep; not for menopause' },
    rhodiola: { g: 'D', cs: 'na únavu — spolehlivé důkazy chybí', en: 'for fatigue — reliable evidence lacking' },
    maca: { g: 'D', cs: 'na příznaky menopauzy — studie jsou malé', en: 'for menopause symptoms — studies are small' },
    'red-clover': { g: 'D', cs: 'na návaly — výsledky nejednotné', en: 'for flashes — inconsistent results' },
    epo: { g: 'D', cs: 'na návaly — nepřesvědčivé', en: 'for flashes — unconvincing' },
    shatavari: { g: 'D', cs: 'na hormonální rovnováhu — data u lidí chybí', en: 'for hormone balance — human data missing' },
    sage: { g: 'D', cs: 'na noční pocení — malé studie', en: 'for night sweats — small studies' },
    'd-mannose': { g: 'E', cs: 'na prevenci zánětů močových cest', en: 'for preventing recurrent UTIs' },
    chaga: { g: 'D', cs: 'na imunitu a antioxidaci — u lidí málo dat', en: 'for immunity and antioxidants — little human data' },
    'turkey-tail': { g: 'B', cs: 'jako doplněk onkologické péče (PSK, Japonsko)', en: 'as an adjunct in cancer care (PSK, Japan)' },
    shiitake: { g: 'C', cs: 'na imunitu a cholesterol', en: 'for immunity and cholesterol' },
    maitake: { g: 'C', cs: 'na imunitu; u PCOS na ovulaci', en: 'for immunity; in PCOS for ovulation' },
    poria: { g: 'D', cs: 'tradiční TCM užití, klinicky neprozkoumané', en: 'traditional TCM use, clinically unstudied' },
    reishi: { g: 'D', cs: 'na spánek a stres — studie jsou malé', en: 'for sleep and stress — studies are small' },
    'lions-mane': { g: 'C', cs: 'na paměť a nervy u starších dospělých', en: 'for memory and nerves in older adults' },
    cordyceps: { g: 'C', cs: 'na využití kyslíku a vytrvalost', en: 'for oxygen use and endurance' },
    tremella: { g: 'D', cs: 'na hydrataci pleti — hlavně laboratorní data', en: 'for skin hydration — mostly lab data' },
    nad: { g: 'D', cs: 'na energii a stárnutí — u lidí zatím neprokázáno', en: 'for energy and ageing — unproven in humans' },
    pqq: { g: 'C', cs: 'na únavu a spánek — malé studie', en: 'for fatigue and sleep — small studies' },
    ala: { g: 'B', cs: 'u diabetické neuropatie a inzulinové rezistence', en: 'in diabetic neuropathy and insulin resistance' },
    glycine: { g: 'B', cs: 'na rychlejší usínání', en: 'for falling asleep faster' },
    taurine: { g: 'C', cs: 'na krevní tlak a regeneraci', en: 'for blood pressure and recovery' },
    berberine: { g: 'B', cs: 'na krevní cukr a inzulinovou rezistenci', en: 'for blood sugar and insulin resistance' },
    'vitamin-a': { g: 'A', cs: 'jako esenciální živina — v těhotenství pozor na nadbytek', en: 'as an essential nutrient — watch excess in pregnancy' }
  };

  /* EU / EFSA upper limits for adults — deliberately stricter than US values */
  const EU_LIMIT = {
    b6: { cs: '12,5 mg denně (EFSA)', en: '12.5 mg a day (EFSA)' },
    selenium: { cs: '255 µg denně (EFSA)', en: '255 mcg a day (EFSA)' },
    'vitamin-d3': { cs: '4 000 IU / 100 µg denně', en: '4,000 IU / 100 mcg a day' },
    zinc: { cs: '25 mg denně', en: '25 mg a day' },
    'vitamin-a': { cs: '3 000 µg RAE denně (retinol)', en: '3,000 mcg RAE a day (retinol)' },
    'vitamin-c': { cs: 'nad 2 000 mg zatěžuje trávení', en: 'above 2,000 mg upsets digestion' },
    iodine: { cs: '600 µg denně', en: '600 mcg a day' }
  };

  /* pregnancy: ok | care | avoid */
  const PREG = {
    folate: 'ok', iron: 'ok', iodine: 'ok', choline: 'ok', 'omega-3': 'ok', 'vitamin-d3': 'ok',
    calcium: 'ok', b12: 'ok', 'vitamin-c': 'ok', protein: 'ok', probiotics: 'ok', ginger: 'ok',
    magnesium: 'ok', zinc: 'ok', b6: 'care', selenium: 'care', 'vitamin-a': 'care', k2: 'care',
    collagen: 'care', biotin: 'care', melatonin: 'care', 'l-theanine': 'care', electrolytes: 'care',
    creatine: 'care', coq10: 'care', inositol: 'care', nac: 'care', cranberry: 'care', 'd-mannose': 'care',
    saffron: 'care', chaga: 'avoid', 'turkey-tail': 'care', shiitake: 'ok', maitake: 'care', poria: 'care', reishi: 'care', 'lions-mane': 'care', cordyceps: 'avoid', tremella: 'care',
    nad: 'avoid', pqq: 'avoid', ala: 'care', glycine: 'ok', taurine: 'care', berberine: 'avoid', ashwagandha: 'avoid', vitex: 'avoid', 'black-cohosh': 'avoid', rhodiola: 'avoid',
    maca: 'avoid', 'red-clover': 'avoid', shatavari: 'avoid', sage: 'avoid', epo: 'care',
    amalaki: 'care', eleuthero: 'avoid', ginseng: 'avoid', tulsi: 'avoid', licorice: 'avoid',
    schisandra: 'avoid', shilajit: 'avoid', 'he-shou-wu': 'avoid', guduchi: 'care',
    astragalus: 'care', mucuna: 'avoid', jiaogulan: 'avoid'
  };

  const WORLD_MAP = Object.fromEntries(WORLDS.map(w => [w.id, w]));
  const TOPIC_MAP = Object.fromEntries(TOPICS.map(t => [t.id, t]));
  const ITEM_MAP = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  const topicColor = (tid) => WORLD_MAP[TOPIC_MAP[tid].world].color;
  /* herbs, mushrooms and adaptogens share one world, so the world colour alone
     made them indistinguishable; adaptogens get their own amber */
  const itemColor = (item) =>
    item.tier === 'adapto' ? 'var(--d7)' :
    item.tier === 'herb' ? 'var(--d8)' :
    topicColor(item.key);

  /* ═══ guide questions ═══ */
  const QUESTIONS = [
    { id: 'age', type: 'one',
      cs: { q: 'Kolik vám je?', hint: 'V každém věku tělo potřebuje něco jiného.' },
      en: { q: 'How old are you?', hint: 'Needs change with age. That is all.' },
      options: [
        { id: 'a1', art: 'teens', c: 'var(--gold)', topics: ['teens'], cs: '13–24', en: '13–24' },
        { id: 'a2', art: 'adult25', c: 'var(--garnet)', topics: ['adult25'], cs: '25–40', en: '25–40' },
        { id: 'a3', art: 'peri', c: 'var(--clay)', topics: ['peri'], cs: '40–50', en: '40–50' },
        { id: 'a4', art: 'meno', c: 'var(--plum)', topics: ['meno'], cs: '50 a víc', en: '50 and over' }
      ] },
    { id: 'phase', type: 'one',
      cs: { q: 'Je něco z tohohle zrovna vaše téma?', hint: 'Pokud ne, klidně vyberte poslední možnost.' },
      en: { q: 'Is any of this where you are right now?', hint: 'If not, just pick the last option.' },
      options: [
        { id: 'p1', art: 'cycle', c: 'var(--garnet)', topics: ['cycle'], cs: 'Náročný cyklus, PMS', en: 'Tough cycle, PMS' },
        { id: 'p2', art: 'fertility', c: 'var(--moss)', topics: ['preconception'], cs: 'Plánuji miminko', en: 'Planning a baby' },
        { id: 'p3', art: 'pregnancy', c: 'var(--lilac)', topics: ['pregnancy'], cs: 'Jsem těhotná', en: 'I am pregnant' },
        { id: 'p4', art: 'postpartum', c: 'var(--lilac)', topics: ['postpartum'], cs: 'Po porodu, kojím', en: 'Postpartum, nursing' },
        { id: 'p5', art: 'none', c: 'var(--plum)', topics: [], cs: 'Nic z toho', en: 'None of these' }
      ] },
    { id: 'move', type: 'one',
      cs: { q: 'Jak se teď hýbete?', hint: 'Žádná odpověď není lepší než jiná.' },
      en: { q: 'How do you move these days?', hint: 'No answer here is better than another.' },
      options: [
        { id: 'm1', art: 'calm', c: 'var(--moss)', topics: [], cs: 'Spíš v klidu', en: 'Mostly resting' },
        { id: 'm2', art: 'recovery', c: 'var(--moss)', topics: ['recovery'], cs: 'Chůze, jóga', en: 'Walking, yoga' },
        { id: 'm3', art: 'strength', c: 'var(--clay)', topics: ['strength','muscle'], cs: 'Posilovna, síla', en: 'Gym, strength' },
        { id: 'm4', art: 'hiit', c: 'var(--clay)', topics: ['hiit','energy'], cs: 'Běh, HIIT', en: 'Running, HIIT' }
      ] },
    { id: 'care', type: 'many', max: 3,
      cs: { q: 'Co by vám teď nejvíc pomohlo?', hint: 'Vyberte až tři.' },
      en: { q: 'What would help you most right now?', hint: 'Pick up to three.' },
      options: [
        { id: 'c1', art: 'energy', c: 'var(--gold)', topics: ['energy'], cs: 'Mít víc energie', en: 'More energy' },
        { id: 'c2', art: 'sleep', c: 'var(--plum)', topics: ['sleep'], cs: 'Lépe spát', en: 'Better sleep' },
        { id: 'c3', art: 'stress', c: 'var(--plum)', topics: ['stress','mind'], cs: 'Klidnější hlava', en: 'A calmer head' },
        { id: 'c4', art: 'skin', c: 'var(--lilac)', topics: ['skin','hair'], cs: 'Pleť a vlasy', en: 'Skin and hair' },
        { id: 'c5', art: 'gut', c: 'var(--clay)', topics: ['gut'], cs: 'Lepší trávení', en: 'Easier digestion' },
        { id: 'c6', art: 'bone', c: 'var(--gold)', topics: ['bone'], cs: 'Kosti a klouby', en: 'Bones and joints' },
        { id: 'c7', art: 'hormonal', c: 'var(--garnet)', topics: ['hormonal'], cs: 'Návaly, hormony', en: 'Flashes, hormones' },
        { id: 'c8', art: 'immunity', c: 'var(--moss)', topics: ['immunity'], cs: 'Méně nemocí', en: 'Fewer colds' }
      ] },
    { id: 'food', type: 'one',
      cs: { q: 'A jak to máte s jídlem?', hint: 'Z rostlin se některé látky doplňují hůř.' },
      en: { q: 'And how do you eat?', hint: 'Some things are harder to get from plants.' },
      options: [
        { id: 'f1', art: 'plate', c: 'var(--gold)', topics: [], boost: {}, cs: 'Jím všechno', en: 'I eat everything' },
        { id: 'f2', art: 'wHerbs', c: 'var(--moss)', topics: [], boost: { iron: 3, 'b12': 2, 'omega-3': 2 }, cs: 'Bez masa', en: 'No meat' },
        { id: 'f3', art: 'teens', c: 'var(--moss)', topics: [], boost: { 'b12': 4, iron: 3, 'omega-3': 3, calcium: 2 }, cs: 'Veganka', en: 'Vegan' }
      ] }
  ];

  /* ═══ copy ═══ */
  const UI = {
    cs: {
      brand: 'Cyklická',
      heroEyebrow: 'Pro ženy · Vitaminy · Minerály · Byliny',
      heroTitle: 'Doplňky stravy pro ženy, <em>srozumitelně</em>.',
      heroSub: 'Vitaminy, minerály a byliny přehledně vysvětlené — abys svému tělu rozuměla a uměla si pomoct sama.',
      searchPlaceholder: 'Hořčík, akné, menopauza, těhotenství…',
      guideTitle: 'Poradíme ti, čím začít',
      guideDesc: 'Pět otázek o tobě a tvém dni. Pak ti ukážeme, co by ti mohlo chybět — a proč zrovna to.',
      guideGo: 'Pojďme na to',
      feelsLabel: 'Co teď řešíš?',
      feelsSub: 'U každého tématu najdeš, co se v těle děje a které živiny ti v tom pomůžou.',
      worldsLabel: 'Šest oblastí, kde hledat',
      worldsSub: 'V každé oblasti najdete témata a k nim živiny, které s nimi souvisí.',
      back: 'Zpět',
      next: 'Dál',
      more: 'Další',
      step: 'Otázka',
      picked: 'Vybráno',
      skip: 'Přeskočit',
      seePlan: 'Ukázat, co mi může chybět',
      showAll: 'Zobrazit vše',
      planTitle: 'Na co se zaměřit',
      planSub: 'Podle toho, co jste o sobě řekla. Není to diagnóza, jen dobré místo, kde začít.',
      planNote: 'Berte to jako vodítko, ne jako doporučení lékaře. Než něco začnete brát, probereme to radši s lékařem nebo lékárnicí — obzvlášť v těhotenství, při kojení nebo když už nějaké léky berete.',
      planAgain: 'Odpovědět znovu',
      planBrowse: 'Prohlédnout celý průvodce',
      planFirst: 'Základ pro vás',
      planFirstSub: 'Živiny, u kterých bývá nedostatek nejčastější.',
      planThen: 'Podle toho, co jste zmínila',
      planThenSub: 'Vybrané podle toho, co jste o sobě napsala.',
      planHerbs: 'Byliny, které k tomu sedí',
      planHerbsSub: 'Rostlinná podpora — nastupuje pomaleji než živiny.',
      planAdapto: 'Adaptogeny a houby k tomu',
      planAdaptoSub: 'Uplatní se hlavně tam, kde je dlouhodobá zátěž nebo únava.',
      yourAnswers: 'Vaše odpovědi',
      because: 'Protože jste zmínila:',
      tierCore: 'Základní živiny',
      tierCoreSub: 'Tělo je potřebuje každý den a z běžného jídelníčku jich často tolik nedostane.',
      tierSupport: 'Cílená podpora',
      tierSupportSub: 'Nasazují se na konkrétní potíž nebo životní období, ne natrvalo.',
      tierHerb: 'Byliny',
      tierHerbSub: 'Rostliny s dlouhou tradicí použití. Účinek se staví postupně, obvykle několik týdnů.',
      tierAdapto: 'Adaptogeny a léčivé houby',
      tierAdaptoSub: 'Nepůsobí na jeden orgán, ale na to, jak tělo zvládá zátěž. Berou se v cyklech — pár týdnů, pak pauza.',
      searchTitle: 'Výsledky',
      searchSub: 'Prohledáváme všechna témata najednou.',
      savedTitle: 'Můj seznam',
      savedSub: 'Co jste si odložila na později.',
      savedLabel: 'Můj seznam',
      emptyTitle: 'Na tohle slovo nic nemáme.',
      emptySub: 'Zkuste název živiny (hořčík, jód), potíž (akné, nespavost) nebo období (menopauza).',
      showAllConcerns: 'Zobrazit všech 12 témat',
      showLessConcerns: 'Zobrazit méně',
      peekToggle: 'Zobrazit témata',
      peekToggleOpen: 'Skrýt témata',
      sourcesTitle: 'Zdroje',
      sourcesIntro: 'Klíčové studie, o které se opíráme — rok, typ studie a počet účastníků, ať víte, jak silný důkaz za tvrzením stojí. Klepnutím otevřete záznam na PubMedu. Řazeno od nejnovějších.',
      sourcesStudies: 'Klinické studie a přehledy',
      sourcesPeople: 'Odborníci, na které odkazujeme',
      sourcesBooks: 'Knižní zdroje',
      foodLabel: 'Kde to najdeš v jídle',
      foodIntro: 'Na 100 g potraviny. Pruh ukazuje, jakou část denní potřeby ({n}) to pokryje.',
      backToSearch: 'Zpět na hledání',
      cycleDay: 'Den',
      cycleTap: 'Klepněte na kterýkoli den — ukážeme, co se v tu dobu v těle děje.',
      dose: 'Dávkování',
      caution: 'Na co myslet',
      helpsWith: 'Hodí se na',
      save: 'Uložit stranou',
      saved: 'Uloženo',
      close: 'Zavřít',
      daily: 'denně',
      winterDaily: 'denně v zimě',
      beforeBed: 'před spaním',
      perHour: 'na hodinu zátěže',
      euLimit: 'Evropský strop',
      preg_ok: 'V těhotenství vhodné',
      preg_care: 'V těhotenství jen s lékařem',
      preg_avoid: 'V těhotenství nevhodné',
      evidenceFor: 'Hodnocení platí pro:',
      sDose: 'Dávka',
      sPair: 'Nejlépe s',
      helpsShort: 'Pomáhá s',
      whatLabel: 'Co to v těle dělá',
      buyLabel: 'Na obalu si ověřte',
      formsLabel: 'Které formy existují a jak je brát',
      mixLabel: 'S čím to brát a s čím ne',
      pregShort_ok: 'Těhotenství OK',
      pregShort_care: 'Těhotenství s lékařem',
      pregShort_avoid: 'Ne v těhotenství',
      sWhen: 'Kdy',
      sEv: 'Důkazy',
      wMorning: 'Ráno',
      wEvening: 'Večer',
      wAny: 'Kdykoli',
      evw3: 'Silné',
      evw2: 'Slušné',
      evw1: 'Tradiční',
      withFood: 's jídlem',
      onEmpty: 'na lačno',
      takeWith: 'Jak brát',
      perspectives: 'Tři pohledy na jednu věc',
      pClinical: 'Věda',
      pBiohack: 'Biohacking',
      pFolk: 'Lidová medicína',
      pClinicalSub: 'Co ukazují klinické studie',
      pBiohackSub: 'Čím se zabývá scéna teď',
      pFolkSub: 'Jak se to používalo dřív',
      citedLabel: 'Osobní protokoly, ne doporučení',
      cycleDays: 'dní',
      cycleLenLabel: 'Jak dlouhý je váš cyklus?',
      cycleTitle: 'Měsíční cyklus',
      cycleSub: 'Čtyři fáze a v každé chce tělo něco jiného. Vyberte, kde zrovna jste.',
      cycleWhat: 'Co se v těle děje',
      cycleHelps: 'Co v téhle fázi pomůže',
      cyclePick: 'Vyberte fázi',
      topicsIn: 'Témata',
      disclaimer: 'Tohle je vzdělávací web, ne lékařská rada. Než začnete brát něco nového, promluvte si s lékařem nebo lékárnicí — hlavně v těhotenství, při kojení nebo když už nějaké léky berete.'
    },
    en: {
      brand: 'Cyklická',
      heroEyebrow: 'For women · Vitamins · Minerals · Herbs',
      heroTitle: 'Supplements for women, <em>made clear</em>.',
      heroSub: 'Vitamins, minerals and herbs explained clearly — so you understand your body and can help yourself.',
      searchPlaceholder: 'Magnesium, acne, menopause, pregnancy…',
      guideTitle: 'We’ll help you start',
      guideDesc: 'Five questions about you and your day. Then we show what you may be short of — and why that.',
      guideGo: 'Let’s go',
      feelsLabel: 'What are you dealing with?',
      feelsSub: 'For each topic you will find what the body is doing and which nutrients help with it.',
      worldsLabel: 'Six areas to explore',
      worldsSub: 'Each area opens into its topics and the nutrients behind them.',
      back: 'Back',
      next: 'Next',
      more: 'More',
      step: 'Question',
      picked: 'Picked',
      skip: 'Skip',
      seePlan: 'Show what I might need',
      showAll: 'Show everything',
      planTitle: 'Where to focus',
      planSub: 'Based on what you told us. Not a diagnosis — a place to start.',
      planNote: 'A starting point, not a medical recommendation. Talk to a doctor before you begin — especially in pregnancy, while nursing, or on medication.',
      planAgain: 'Answer again',
      planBrowse: 'Browse the full guide',
      planFirst: 'Your foundation',
      planFirstSub: 'This is where it makes sense to start.',
      planThen: 'Based on what you mentioned',
      planThenSub: 'For your situation.',
      planHerbs: 'Herbs that fit',
      planHerbsSub: 'Plant support — slower to show than nutrients.',
      planAdapto: 'Adaptogens & mushrooms',
      planAdaptoSub: 'Most relevant where there is long-running load or fatigue.',
      yourAnswers: 'Your answers',
      because: 'Because you mentioned:',
      tierCore: 'Core nutrients',
      tierCoreSub: 'The body needs these every day and food often falls short.',
      tierSupport: 'Targeted support',
      tierSupportSub: 'Used for a specific complaint or life stage, not indefinitely.',
      tierHerb: 'Herbs',
      tierHerbSub: 'Plants with a long history of use. The effect builds gradually, usually over several weeks.',
      tierAdapto: 'Adaptogens & medicinal mushrooms',
      tierAdaptoSub: 'They act on how the body handles load rather than on one organ. Taken in cycles — a few weeks on, then a break.',
      searchTitle: 'Results',
      searchSub: 'Looking across every topic.',
      savedTitle: 'My list',
      savedSub: 'What you set aside.',
      savedLabel: 'My list',
      emptyTitle: 'No match for that word.',
      emptySub: 'Try a nutrient (magnesium, iodine), a complaint (acne, insomnia) or a stage (menopause).',
      showAllConcerns: 'Show all 12 topics',
      showLessConcerns: 'Show fewer',
      peekToggle: 'Show topics',
      peekToggleOpen: 'Hide topics',
      sourcesTitle: 'Sources',
      sourcesIntro: 'The key studies behind what we say — year, design and participant numbers, so you can judge the strength of the evidence. Tap any one to open its record on PubMed. Newest first.',
      sourcesStudies: 'Clinical trials and reviews',
      sourcesPeople: 'People we cite',
      sourcesBooks: 'Books',
      foodLabel: 'Where to find it in food',
      foodIntro: 'Per 100 g of food. The bar shows how much of a day’s need ({n}) that covers.',
      backToSearch: 'Back to search',
      cycleDay: 'Day',
      cycleTap: 'Tap any day — we will show what the body is doing at that point.',
      dose: 'Dosing',
      caution: 'Good to know',
      helpsWith: 'Good for',
      save: 'Save for later',
      saved: 'Saved',
      close: 'Close',
      daily: 'a day',
      winterDaily: 'a day in winter',
      beforeBed: 'before bed',
      perHour: 'per hour of effort',
      euLimit: 'EU upper limit',
      preg_ok: 'Fine in pregnancy',
      preg_care: 'In pregnancy only with a doctor',
      preg_avoid: 'Avoid in pregnancy',
      evidenceFor: 'This rating applies to:',
      sDose: 'Dose',
      sPair: 'Best with',
      helpsShort: 'Helps with',
      whatLabel: 'What it does in the body',
      buyLabel: 'Check on the label',
      formsLabel: 'Forms and how to take them',
      mixLabel: 'What to take it with, and what not',
      pregShort_ok: 'Pregnancy OK',
      pregShort_care: 'Pregnancy: ask first',
      pregShort_avoid: 'Not in pregnancy',
      sWhen: 'When',
      sEv: 'Evidence',
      wMorning: 'Morning',
      wEvening: 'Evening',
      wAny: 'Anytime',
      evw3: 'Strong',
      evw2: 'Decent',
      evw1: 'Traditional',
      withFood: 'with food',
      onEmpty: 'on an empty stomach',
      takeWith: 'How to take it',
      perspectives: 'Three views on one thing',
      pClinical: 'Science',
      pBiohack: 'Biohacking',
      pFolk: 'Folk medicine',
      pClinicalSub: 'What the clinical trials show',
      pBiohackSub: 'What the scene is doing now',
      pFolkSub: 'How it was used before',
      citedLabel: 'Personal protocols, not recommendations',
      cycleDays: 'days',
      cycleLenLabel: 'How long is your cycle?',
      cycleTitle: 'Monthly cycle',
      cycleSub: 'Four phases, four different needs. Pick where you are.',
      cycleWhat: 'What is happening',
      cycleHelps: 'What helps in this phase',
      cyclePick: 'Pick a phase',
      topicsIn: 'Topics',
      disclaimer: 'An educational reference, not medical advice. Talk with a clinician before starting anything new — especially in pregnancy, while nursing, or alongside other medication.'
    }
  };

  /* real women's-health figures — each one opens the matching topic */
  const FACTS = [
    { topic: 'pcos', c: '#ff8fb8', viz: 'dots',
      cs: { n: '1 z 10', t: 'žen má PCOS' }, en: { n: '1 in 10', t: 'women have PCOS' } },
    { topic: 'energy', c: '#ffb3a0', viz: 'ring',
      cs: { n: '30 %', t: 'žen v plodném věku má málo železa' }, en: { n: '30%', t: 'of women of childbearing age are low on iron' } },
    { topic: 'peri', c: '#c3a6f5', viz: 'range',
      cs: { n: '4–8 let', t: 'obvykle trvá přechod, než se hormony ustálí' }, en: { n: '4–8 yrs', t: 'is how long the transition usually takes' } },
    { topic: 'bone', c: '#7fd9c8', viz: 'decline',
      cs: { n: '1 %', t: 'kostní hmoty ubyde každý rok po menopauze' }, en: { n: '1%', t: 'of bone is lost every year after menopause' } }
  ];

  /* Ordered by how a woman actually arrives: the cycle and hormones first,
     then how she feels day to day, then how she looks and digests, then the
     structural and preventive things. The most specialised entry sits last,
     so the six shown by default on a phone are the six most common reasons. */
  const CONCERNS = [
    { topic: 'cycle', c: 'var(--d1)', art: 'pms', cs: 'PMS a bolestivá menstruace', en: 'PMS and painful periods' },
    { topic: 'hormonal', c: 'var(--d1)', art: 'flashes', cs: 'Návaly horka a noční pocení', en: 'Hot flashes and night sweats' },
    { topic: 'pregnancy', c: 'var(--d1)', art: 'pregnancy', cs: 'Těhotenství a kojení', en: 'Pregnancy and nursing' },
    { topic: 'energy', c: 'var(--violet)', art: 'tired', cs: 'Únava, která nepřechází', en: 'Fatigue that will not lift' },
    { topic: 'sleep', c: 'var(--violet)', art: 'insomnia', cs: 'Problémy se spánkem', en: 'Trouble sleeping' },
    { topic: 'stress', c: 'var(--violet)', art: 'overwhelm', cs: 'Stres a napětí', en: 'Stress and tension' },
    { topic: 'skin', c: 'var(--gold)', art: 'mirror', cs: 'Pleť, vlasy a nehty', en: 'Skin, hair and nails' },
    { topic: 'gut', c: 'var(--gold)', art: 'gut', cs: 'Trávení a nadýmání', en: 'Digestion and bloating' },
    { topic: 'bone', c: 'var(--gold)', art: 'joint', cs: 'Kosti a klouby', en: 'Bones and joints' },
    { topic: 'strength', c: 'var(--teal)', art: 'muscle', cs: 'Síla a svalová hmota', en: 'Strength and muscle' },
    { topic: 'immunity', c: 'var(--teal)', art: 'immunity', cs: 'Častá nachlazení', en: 'Catching everything going around' },
    { topic: 'mito', c: 'var(--teal)', art: 'energy', cs: 'Buněčná energie a mitochondrie', en: 'Cell energy and mitochondria' }
  ];

  /* ═══ state ═══ */
  const el = {};
  ['brand','home-link','search','saved-btn','hero-eyebrow','hero-title','hero-sub','hero-search','home-results',
   'guide-cta','stats-band','feels-panel','feels-label','feels-sub','worlds-sub','concerns','worlds-label','worlds','view-home','view-quiz','view-plan','view-world',
   'view-cycle','view-results','quiz','plan-back','plan-title','plan-answers','plan-note','plan-results','plan-actions',
   'world-back','world-title','world-note','topics','showall','cycle-back','cycle-head','cycle-ring','cycle-len','cycle-phases','cycle-body',
   'results-back','results-title','results-body','disclaimer-text','scrim','sheet','sources','sources-title','sources-body'].forEach(id => {
    el[id.replace(/-(\w)/g, (m, c) => c.toUpperCase())] = document.getElementById(id);
  });

  let lang = 'cs';
  const state = { view: 'home', world: null, topic: null, phase: null, query: '', savedOnly: false, step: 0, answers: {}, cycleLen: 28 };
  const t = () => UI[lang];
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem('almanac:saved') || '[]')); } catch (e) {}
  const persist = () => { try { localStorage.setItem('almanac:saved', JSON.stringify([...saved])); } catch (e) {} };

  const trail = [];
  let openItemId = null;
  const snapshot = () => ({ view: state.view, world: state.world, topic: state.topic, phase: state.phase,
    query: state.query, savedOnly: state.savedOnly, step: state.step });

  function go(next, keepTrail) {
    if (!keepTrail) trail.push(snapshot());
    Object.assign(state, next);
    render();
    syncHash(true);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  /* ── routing: every view gets its own URL, so pages can be linked and crawled ── */
  const ROUTE = {
    cs: { world: 'oblast', topic: 'tema', item: 'doplnek', cycle: 'cyklus', phase: 'faze',
          guide: 'pruvodce', plan: 'doporuceni', saved: 'muj-seznam', search: 'hledat' },
    en: { world: 'area', topic: 'topic', item: 'supplement', cycle: 'cycle', phase: 'phase',
          guide: 'guide', plan: 'plan', saved: 'my-list', search: 'search' }
  };

  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  function routeFor(st) {
    const r = ROUTE[lang];
    if (st.view === 'quiz') return '/' + r.guide;
    if (st.view === 'plan') return '/' + r.plan;
    if (st.view === 'cycle') return '/' + r.cycle + (st.phase ? '/' + r.phase + '/' + st.phase : '');
    if (st.view === 'world') return '/' + r.world + '/' + st.world;
    if (st.view === 'results') {
      if (st.savedOnly) return '/' + r.saved;
      if (st.query) return '/' + r.search + '/' + encodeURIComponent(st.query);
      if (st.topic) return '/' + r.topic + '/' + st.topic;
      if (st.world) return '/' + r.world + '/' + st.world;
    }
    return '/';
  }

  let syncingHash = false;
  /* push for a real navigation so the browser Back button walks the site;
     replace while typing, or every keystroke would become a history entry */
  function routePath() {
    const base = routeFor(state);
    const want = (base === '/' && openItemId ? '' : base) +
      (openItemId ? '/' + ROUTE[lang].item + '/' + openItemId : '');
    /* trailing slash matches the generated directories, so no redirect hop */
    return want === '' || want === '/' ? '/' : want + '/';
  }
  function syncHash(push) {
    const want = routePath();
    if (location.pathname !== want) {
      syncingHash = true;
      if (push) history.pushState(null, '', want);
      else history.replaceState(null, '', want);
      syncingHash = false;
    }
  }

  function applyHash() {
    const raw = decodeURIComponent(location.pathname);
    const parts = raw.split('/').filter(Boolean);
    if (!parts.length) return false;
    const r = ROUTE[lang], alt = ROUTE[lang === 'cs' ? 'en' : 'cs'];
    const is = (seg, key) => seg === r[key] || seg === alt[key];
    let next = null, item = null;

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i], v = parts[i + 1];
      if (is(p, 'item') && v && ITEM_MAP[v]) item = v;
      else if (is(p, 'topic') && v && TOPIC_MAP[v]) next = { view: 'results', topic: v, world: TOPIC_MAP[v].world, query: '', savedOnly: false };
      else if (is(p, 'world') && v && WORLD_MAP[v]) next = { view: 'world', world: v, topic: null, query: '', savedOnly: false };
      else if (is(p, 'cycle')) next = Object.assign({ view: 'cycle', world: 'cycle', phase: null }, next || {});
      else if (is(p, 'phase') && v) next = { view: 'cycle', world: 'cycle', phase: v };
      else if (is(p, 'guide')) next = { view: 'quiz', step: 0 };
      else if (is(p, 'plan')) next = { view: 'plan' };
      else if (is(p, 'saved')) next = { view: 'results', savedOnly: true, topic: null, world: null, query: '' };
      else if (is(p, 'search') && v) next = { view: 'results', query: norm(v), topic: null, world: null, savedOnly: false };
    }
    if (next) Object.assign(state, next);
    if (next || item) {
      render();
      if (item) openSheet(ITEM_MAP[item]);
      return true;
    }
    return false;
  }

  window.addEventListener('popstate', function () {
    if (syncingHash) return;
    const raw = decodeURIComponent(location.pathname);
    const r = ROUTE[lang], alt = ROUTE[lang === 'cs' ? 'en' : 'cs'];
    const namesItem = raw.indexOf('/' + r.item + '/') >= 0 || raw.indexOf('/' + alt.item + '/') >= 0 ||
      raw.indexOf(r.item + '/') === 0 || raw.indexOf(alt.item + '/') === 0;
    if (!namesItem && el.scrim.dataset.open === 'true') closeSheet(true);
    applyHash();
  });

  function goBack() {
    const prev = trail.pop();
    if (!prev) {
      el.search.value = ''; el.heroSearch.value = '';
      go({ view: 'home', world: null, topic: null, phase: null, query: '', savedOnly: false }, true);
      return;
    }
    el.search.value = prev.query || '';
    el.heroSearch.value = prev.query || '';
    go(prev, true);
  }

  /* ═══ visual atoms ═══ */
  const dot = (color, cls) => '<span class="' + (cls || 'dot-mark') + '" style="--dc:' + color + '"></span>';

  /* symmetric gradient discs */
  const disc = (color) => '<span class="disc" style="--o:' + color + '"></span>';

  const SYMBOL = {
    /* life stage — three phases overlapping */
    stage: '<circle cx="-16" cy="0" r="17" fill="rgba(255,255,255,.55)"/>' +
           '<circle cx="0" cy="0" r="20" fill="rgba(255,255,255,.75)"/>' +
           '<circle cx="16" cy="0" r="17" fill="rgba(255,255,255,.55)"/>',
    /* body — a vessel: ring holding a soft centre */
    body: '<circle r="30" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="4"/>' +
          '<circle r="15" fill="rgba(255,255,255,.85)"/>',
    /* health — a heart in round strokes */
    health: '<path d="M0,26 C -26,10 -30,-8 -18,-18 C -10,-24 -2,-20 0,-13 C 2,-20 10,-24 18,-18 C 30,-8 26,10 0,26 Z" fill="rgba(255,255,255,.9)"/>',
    /* herbs — two leaves on a stem */
    herbs: '<path d="M0,32 V-6" stroke="rgba(255,255,255,.85)" stroke-width="4" stroke-linecap="round" fill="none"/>' +
           '<path d="M-1,10 C -20,6 -28,-6 -28,-20 C -12,-18 -2,-6 -1,10 Z" fill="rgba(255,255,255,.85)"/>' +
           '<path d="M1,2 C 20,-2 28,-14 28,-28 C 12,-26 2,-14 1,2 Z" fill="rgba(255,255,255,.6)"/>',
    /* lifestyle — motion: an arc with a rising point */
    life: '<path d="M-28,18 A34,34 0 0 1 22,-18" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="24" cy="-20" r="9" fill="rgba(255,255,255,.9)"/>'
  };

  const symbol = (id) =>
    '<svg class="crescent" viewBox="-50 -50 100 100" aria-hidden="true">' + (SYMBOL[id] || '') + '</svg>';

  const crescent = () =>
    '<svg class="crescent" viewBox="-50 -50 100 100" aria-hidden="true">' +
    '<path d="M14,-34 A36,36 0 1 0 14,34 A30,30 0 1 1 14,-34 Z" fill="rgba(255,255,255,.92)"/>' +
    '<circle cx="30" cy="-28" r="3.4" fill="rgba(255,255,255,.8)"/>' +
    '<circle cx="38" cy="-14" r="2.2" fill="rgba(255,255,255,.6)"/>' +
    '<circle cx="26" cy="32" r="2.6" fill="rgba(255,255,255,.55)"/></svg>';

  /* mesh-gradient "photo" tiles — layered colour fields, no two alike */
  const MESH = ['var(--garnet)', 'var(--violet)', 'var(--teal)', 'var(--gold)', 'var(--coral)', 'var(--accent)', 'var(--lilac)'];
  const orb = (color, seed) => {
    const n = typeof seed === 'number' ? Math.abs(seed | 0) : (color || '').length;
    const a = MESH[n % MESH.length];
    const b = MESH[(n + 3) % MESH.length];
    const ang = 100 + (n % 5) * 22;
    const p1 = 18 + (n % 4) * 14, p2 = 62 + (n % 3) * 12, p3 = 30 + (n % 5) * 10;
    return '<span class="photo" style="--pc:' + (color || 'var(--accent)') + ';--pa:' + a + ';--pb:' + b +
      ';--ang:' + ang + 'deg;--x1:' + p1 + '%;--x2:' + p2 + '%;--x3:' + p3 + '%"></span>';
  };

  function statViz(kind, c) {
    const wrap = (inner) => '<svg class="viz" viewBox="-24 -24 48 48" aria-hidden="true">' + inner + '</svg>';
    const R = 17, CIRC = 2 * Math.PI * R;

    /* ten fine arc segments, one drawn solid */
    if (kind === 'dots') {
      const seg = CIRC / 10, gap = seg * 0.3;
      let o = '<circle r="' + R + '" fill="none" stroke="' + c + '" stroke-opacity=".2" stroke-width="1.5" ' +
        'stroke-dasharray="' + (seg - gap).toFixed(2) + ' ' + gap.toFixed(2) + '" transform="rotate(-90)"/>';
      o += '<circle r="' + R + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round" ' +
        'stroke-dasharray="' + (seg - gap).toFixed(2) + ' ' + CIRC.toFixed(2) + '" transform="rotate(-90)"/>';
      return wrap(o);
    }

    /* a fine ring drawn to the share in question */
    if (kind === 'ring') {
      return wrap(
        '<circle r="' + R + '" fill="none" stroke="' + c + '" stroke-opacity=".2" stroke-width="1.5"/>' +
        '<circle r="' + R + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round" ' +
        'stroke-dasharray="' + (CIRC * 0.3).toFixed(2) + ' ' + CIRC.toFixed(2) + '" transform="rotate(-90)"/>');
    }

    /* an open arc with the span marked between two points */
    if (kind === 'range') {
      const arc = Math.PI * R;
      return wrap(
        '<path d="M' + (-R) + ',6 A' + R + ',' + R + ' 0 0 1 ' + R + ',6" fill="none" stroke="' + c +
        '" stroke-opacity=".2" stroke-width="1.5"/>' +
        '<path d="M' + (-R) + ',6 A' + R + ',' + R + ' 0 0 1 ' + R + ',6" fill="none" stroke="' + c +
        '" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + (arc * 0.4).toFixed(2) + ' ' + arc.toFixed(2) +
        '" stroke-dashoffset="' + (-arc * 0.3).toFixed(2) + '"/>' +
        '<circle cx="-2.4" cy="-10.6" r="2.2" fill="' + c + '"/><circle cx="13.6" cy="-4.2" r="2.2" fill="' + c + '"/>');
    }

    /* a fine curve easing downward */
    return wrap(
      '<path d="M-18,-12 A30,30 0 0 1 18,13" fill="none" stroke="' + c + '" stroke-opacity=".2" stroke-width="1.5"/>' +
      '<path d="M-18,-12 A30,30 0 0 1 4,7" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="4" cy="7" r="3.2" fill="' + c + '"/>');
  }

  function statVizOld(kind, c) {
    const wrap = (inner) => '<svg class="viz" viewBox="-21 -21 42 42" aria-hidden="true">' + inner + '</svg>';

    /* ten petals around a centre, one in bloom */
    if (kind === 'dots') {
      let o = '';
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const lit = i === 0;
        o += '<ellipse cx="' + (Math.cos(a) * 12).toFixed(2) + '" cy="' + (Math.sin(a) * 12).toFixed(2) +
          '" rx="3" ry="5.6" fill="' + c + '" opacity="' + (lit ? '1' : '.24') +
          '" transform="rotate(' + ((a * 180 / Math.PI) + 90).toFixed(1) + ' ' +
          (Math.cos(a) * 12).toFixed(2) + ' ' + (Math.sin(a) * 12).toFixed(2) + ')"/>';
      }
      return wrap(o + '<circle r="3" fill="' + c + '" opacity=".5"/>');
    }

    /* a moon lit to the share in question */
    if (kind === 'ring') {
      const r = 15, k = 0.42, rx = k * r;
      return wrap(
        '<circle r="' + r + '" fill="' + c + '" opacity=".2"/>' +
        '<path d="M0,' + (-r) + ' A' + r + ',' + r + ' 0 0 1 0,' + r +
        ' A' + rx.toFixed(2) + ',' + r + ' 0 0 0 0,' + (-r) + ' Z" fill="' + c + '"/>');
    }

    /* a crescent arc with the span drawn in */
    if (kind === 'range') {
      const r = 15, circ = Math.PI * r;
      return wrap(
        '<path d="M-15,4 A' + r + ',' + r + ' 0 0 1 15,4" fill="none" stroke="' + c +
        '" stroke-opacity=".22" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M-15,4 A' + r + ',' + r + ' 0 0 1 15,4" fill="none" stroke="' + c +
        '" stroke-width="4" stroke-linecap="round" stroke-dasharray="' +
        (circ * 0.4).toFixed(1) + ' ' + circ.toFixed(1) + '" stroke-dashoffset="' + (-circ * 0.3).toFixed(1) + '"/>');
    }

    /* a petal curve easing downward */
    return wrap(
      '<path d="M-16,-9 C -4,-7 6,0 16,11" fill="none" stroke="' + c +
      '" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>' +
      '<circle cx="16" cy="11" r="4" fill="' + c + '"/>' +
      '<circle cx="-16" cy="-9" r="2.4" fill="' + c + '" opacity=".45"/>');
  }
  const cluster = (color) => '<span class="cluster">' + [0, 1, 2].map(i =>
    '<i style="--dc:' + color + ';opacity:' + (1 - i * 0.3) + '"></i>').join('') + '</span>';

  const whenWord = (i) => i.when === 'morning' ? t().wMorning : i.when === 'evening' ? t().wEvening : t().wAny;
  const gradeOf = (item) => (EVIDENCE[item.id] || { g: 'C', cs: '', en: '' });

  /* forms: which version to buy, what it suits, and what not to mix it with */
  const FORMS = {
    amalaki: {
      cs: {
        intro: 'Vitamin C je v amle navázaný na taniny, takže se rozkládá pomaleji než v tabletě a snáší i teplo. Podle toho se liší i formy.',
        list: [
          { n: 'Prášek z celého plodu', f: 'Každodenní užívání', d: 'Nejblíž tradičnímu použití. Kyselý, míchá se do vody nebo jogurtu.' },
          { n: 'Triphala', f: 'Trávení a pravidelnost', d: 'Směs amly s haritaki a bibhitaki. Večer, protože působí spíš na střevo.' },
          { n: 'Extrakt na polyfenoly', f: 'Přesnější dávka', d: 'Standardizovaný, bez kyselé chuti. Dražší a méně tradiční.' }
        ],
        mix: 'Berte ji k jídlu s luštěninami nebo listovou zeleninou — vitamin C v ní několikanásobně zvýší vstřebání rostlinného železa. Nekombinujte ji naopak s vápníkem v jedné dávce.' },
      en: {
        intro: 'Amla’s vitamin C is bound to tannins, so it degrades more slowly than a tablet and tolerates heat. The forms differ accordingly.',
        list: [
          { n: 'Whole fruit powder', f: 'Everyday use', d: 'Closest to traditional use. Sour; stir into water or yoghurt.' },
          { n: 'Triphala', f: 'Digestion and regularity', d: 'Amla with haritaki and bibhitaki. Evening, as it acts mainly on the gut.' },
          { n: 'Polyphenol extract', f: 'A precise dose', d: 'Standardised, without the sourness. Pricier and less traditional.' }
        ],
        mix: 'Take it with beans or leafy greens — its vitamin C multiplies the absorption of plant iron. Do not pair it with calcium in the same dose.' } },
    eleuthero: {
      cs: {
        intro: 'Účinné látky se jmenují eleutherosidy a jejich obsah v kořeni hodně kolísá. Proto se u eleuthera víc než u jiných bylin vyplatí standardizovaný přípravek.',
        list: [
          { n: 'Standardizovaný suchý extrakt', f: 'Sport a výdrž', d: 'Nejčastější forma. Hledá se 0,8 % eleutherosidů a víc.' },
          { n: 'Tinktura', f: 'Rychlejší nástup', d: 'Alkoholový výluh, kapky pod jazyk. Účinek přijde během desítek minut.' },
          { n: 'Sušený kořen jako odvar', f: 'Tradiční užití', d: 'Nejlevnější, ale dávka se odhaduje hůř. Vaří se 15–20 minut.' }
        ],
        mix: 'S rhodiolou a klanopraškou tvoří trojici ze sovětského výzkumu výkonnosti — každá zasahuje jinou část stresové reakce. Nekombinujte ho ale se silnými stimulanty ani s ženšenem, oboje působí povzbudivě a spolu se snadno překlopí do neklidu.' },
      en: {
        intro: 'The active compounds are eleutherosides, and their level in the root varies widely. That makes a standardised product matter more here than with other herbs.',
        list: [
          { n: 'Standardised dry extract', f: 'Sport and endurance', d: 'The usual form. Look for 0.8% eleutherosides or more.' },
          { n: 'Tincture', f: 'A faster onset', d: 'An alcohol extract, drops under the tongue. It acts within tens of minutes.' },
          { n: 'Dried root decoction', f: 'Traditional use', d: 'Cheapest, but the dose is harder to judge. Simmer 15–20 minutes.' }
        ],
        mix: 'With rhodiola and schisandra it forms the trio from Soviet performance research — each reaches a different part of the stress response. Do not stack it with strong stimulants or with ginseng, though: both are activating and together tip easily into restlessness.' } },
    ginseng: {
      cs: {
        intro: 'U ženšenu nerozhoduje jen dávka, ale i druh a způsob zpracování. Asijský a americký kořen se v tradici používají na opačné stavy.',
        list: [
          { n: 'Panax ginseng (asijský)', f: 'Vyčerpání a zima', d: 'Hřeje a povzbuzuje. Ráno, ne po obědě — jinak ruší spánek.' },
          { n: 'Panax quinquefolius (americký)', f: 'Dlouhodobé napětí', d: 'Chladivý a mírnější. Snáší ho i ženy, kterým je asijský příliš.' },
          { n: 'Červený ženšen', f: 'Nejsilnější účinek', d: 'Napařovaný a sušený kořen. Působí výrazněji než bílý, i nežádoucí účinky jsou častější.' }
        ],
        mix: 'Neberte ho spolu s eleutherem ani s rhodiolou — všechny tři povzbuzují a účinek se sčítá. Při warfarinu a při vysokém tlaku patří rozhodnutí lékaři, protože ženšen zasahuje do srážlivosti i do tlaku.' },
      en: {
        intro: 'With ginseng the species and the processing matter as much as the dose. Tradition uses the Asian and American roots for opposite states.',
        list: [
          { n: 'Panax ginseng (Asian)', f: 'Depletion and cold', d: 'Warming and stimulating. Morning only — later it disturbs sleep.' },
          { n: 'Panax quinquefolius (American)', f: 'Long-running tension', d: 'Cooling and milder. Tolerated by people who find the Asian root too much.' },
          { n: 'Red ginseng', f: 'The strongest effect', d: 'Steamed and dried root. Acts more markedly than white, with more side effects too.' }
        ],
        mix: 'Do not take it alongside eleuthero or rhodiola — all three are stimulating and the effect adds up. On warfarin or with high blood pressure the decision belongs to a doctor, since ginseng touches both clotting and pressure.' } },
    tulsi: {
      cs: {
        intro: 'Účinné silice se z tulsi uvolňují do horké vody lépe než ze suché kapsle, proto je čaj u téhle byliny plnohodnotná forma, ne kompromis.',
        list: [
          { n: 'Sypaný čaj z celého listu', f: 'Každodenní klid', d: 'Nejjemnější a nejlevnější. Dva šálky denně, ráno a večer.' },
          { n: 'Extrakt v kapslích', f: 'Stálá dávka', d: 'Hodí se, když potřebujete měřitelné množství, třeba při úzkosti.' },
          { n: 'Tinktura', f: 'Akutní napětí', d: 'Kapky do vody, účinek během desítek minut.' }
        ],
        mix: 'S ashwagandhou tvoří obvyklou dvojici pro dlouhodobé napětí — tulsi působí spíš přes den, ashwagandha večer. Protože mírně ředí krev, vysaďte ji dva týdny před plánovanou operací.' },
      en: {
        intro: 'Tulsi’s active oils release into hot water better than from a dry capsule, so tea is a full form here rather than a compromise.',
        list: [
          { n: 'Whole-leaf loose tea', f: 'Everyday calm', d: 'Gentlest and cheapest. Two cups a day, morning and evening.' },
          { n: 'Capsule extract', f: 'A steady dose', d: 'Useful when you need a measurable amount, for instance in anxiety.' },
          { n: 'Tincture', f: 'Acute tension', d: 'Drops in water, acting within tens of minutes.' }
        ],
        mix: 'With ashwagandha it makes the usual pair for long-running tension — tulsi through the day, ashwagandha in the evening. Since it mildly thins the blood, stop it two weeks before planned surgery.' } },
    licorice: {
      cs: {
        intro: 'O tom, jak se lékořice chová, rozhoduje jediná látka — glycyrrhizin. Podle toho, jestli v přípravku zůstal, jde prakticky o dvě různé byliny.',
        list: [
          { n: 'DGL', f: 'Žaludek, dlouhodobě', d: 'Glycyrrhizin je odstraněný. Nezvyšuje tlak, dá se užívat měsíce. Cucá se před jídlem.' },
          { n: 'Celý extrakt', f: 'Vyčerpání, krátkodobě', d: 'S glycyrrhizinem. Nejvýš 4–6 týdnů a jen při normálním tlaku.' },
          { n: 'Kořen jako odvar', f: 'Tradiční receptury', d: 'V čínské medicíně se přidává k ostatním bylinám, aby sladil jejich účinek.' }
        ],
        mix: 'Glycyrrhizin snižuje draslík, proto k celému extraktu patří dost draslíku v jídle — banány, brambory, luštěniny. Nekombinujte ho s diuretiky ani s léky na tlak, kombinace draslík sráží dál.' },
      en: {
        intro: 'One compound decides how licorice behaves — glycyrrhizin. Depending on whether it was left in, you are dealing with two different herbs.',
        list: [
          { n: 'DGL', f: 'Stomach, long term', d: 'Glycyrrhizin removed. Does not raise blood pressure and can be taken for months. Chewed before meals.' },
          { n: 'Whole extract', f: 'Depletion, short term', d: 'With glycyrrhizin. Four to six weeks at most, and only with normal blood pressure.' },
          { n: 'Root decoction', f: 'Traditional formulas', d: 'Chinese medicine adds it to other herbs to harmonise their effect.' }
        ],
        mix: 'Glycyrrhizin lowers potassium, so the whole extract belongs with plenty of dietary potassium — bananas, potatoes, pulses. Do not combine it with diuretics or blood-pressure medication, which push potassium down further.' } },
    schisandra: {
      cs: {
        intro: 'Plodu se říká plod pěti chutí a každá z nich se podle tradice váže k jinému orgánu. Prakticky rozhoduje obsah lignanů.',
        list: [
          { n: 'Sušené plody', f: 'Tradiční užití', d: 'Jako odvar nebo výluh přes noc. Výrazná kyselá chuť.' },
          { n: 'Extrakt na schisandriny', f: 'Pozornost a výdrž', d: 'Standardizovaný, obvykle 2 % a víc. Ráno s jídlem.' },
          { n: 'Prášek', f: 'Do nápojů', d: 'Levnější, ale obsah lignanů bývá neuvedený.' }
        ],
        mix: 'Ovlivňuje jaterní enzymy, které odbourávají řadu léků — při užívání více léků najednou se proto o ní poraďte. Dobře jde dohromady s eleutherem a rhodiolou, s nimiž tvoří klasickou trojici pro výkon.' },
      en: {
        intro: 'The berry is called the five-flavour fruit, each flavour tied in tradition to a different organ. In practice, lignan content decides.',
        list: [
          { n: 'Dried berries', f: 'Traditional use', d: 'As a decoction or overnight infusion. Strongly sour.' },
          { n: 'Schisandrin extract', f: 'Attention and stamina', d: 'Standardised, usually 2% or more. Morning, with food.' },
          { n: 'Powder', f: 'For drinks', d: 'Cheaper, but the lignan content is often unstated.' }
        ],
        mix: 'It affects the liver enzymes that clear many medicines, so check first if you take several. It pairs well with eleuthero and rhodiola in the classic performance trio.' } },
    shilajit: {
      cs: {
        intro: 'Shilajit není bylina, ale pryskyřičná hmota ze skal. U žádného jiného doplňku nekolísá kvalita tolik, takže forma tu znamená hlavně důvěryhodnost výrobce.',
        list: [
          { n: 'Pryskyřice', f: 'Nejčistší forma', d: 'Hustá hmota, odebírá se kousek velikosti zrnka rýže a rozpouští v teplé vodě.' },
          { n: 'Prášek', f: 'Snazší dávkování', d: 'Pohodlnější, ale častěji ředěný plnivy. Kontrolujte obsah fulvové kyseliny.' },
          { n: 'Kapsle', f: 'Bez chuti', d: 'Nejdražší na gram účinné látky. Hodí se, pokud vám vadí zemitá chuť.' }
        ],
        mix: 'Rozpouštějte ho v teplé, ne vroucí vodě — var fulvovou kyselinu poškozuje. S CoQ10 se kombinuje kvůli mitochondriím, se železem naopak ne, protože shilajit sám železo obsahuje.' },
      en: {
        intro: 'Shilajit is not a herb but a resin from rock. No other supplement varies so much in quality, so here the form is mostly about trusting the maker.',
        list: [
          { n: 'Resin', f: 'The purest form', d: 'A thick paste; take a rice-grain-sized piece and dissolve in warm water.' },
          { n: 'Powder', f: 'Easier dosing', d: 'More convenient but more often cut with fillers. Check the fulvic acid content.' },
          { n: 'Capsules', f: 'No taste', d: 'The priciest per gram of active. Useful if the earthy taste bothers you.' }
        ],
        mix: 'Dissolve it in warm, not boiling water — boiling damages fulvic acid. It is combined with CoQ10 for the mitochondria, but not with iron, since shilajit contains iron itself.' } },
    'he-shou-wu': {
      cs: {
        intro: 'U téhle byliny je rozdíl mezi surovým a upraveným kořenem zásadní — jsou to v čínské medicíně dvě různá léčiva s jiným použitím i jinou bezpečností.',
        list: [
          { n: 'Upravený kořen (zhi he shou wu)', f: 'Vlasy, krev, dlouhověkost', d: 'Sušený a vařený v černé sójové omáčce. Jediná forma pro dlouhodobé užívání.' },
          { n: 'Surový kořen (sheng)', f: 'Krátkodobě na zácpu', d: 'Silně projímá. Není to forma, kterou chcete brát denně.' },
          { n: 'Alkoholový extrakt', f: 'Šetrnější k játrům', d: 'V literatuře se jaterní potíže popisují častěji u vodných výtažků.' }
        ],
        mix: 'Berte ho v cyklech, ne trvale, a nechte si při delším užívání zkontrolovat jaterní testy. Nekombinujte ho s jinými bylinami zatěžujícími játra ani s paracetamolem ve vyšších dávkách.' },
      en: {
        intro: 'With this root the difference between raw and prepared is fundamental — Chinese medicine treats them as two different medicines with different uses and different safety.',
        list: [
          { n: 'Prepared root (zhi he shou wu)', f: 'Hair, blood, longevity', d: 'Dried and cooked in black soy liquid. The only form for long-term use.' },
          { n: 'Raw root (sheng)', f: 'Short term for constipation', d: 'Strongly laxative. Not a form you want daily.' },
          { n: 'Alcohol extract', f: 'Gentler on the liver', d: 'Liver problems are reported more often with water extracts.' }
        ],
        mix: 'Take it in cycles rather than continuously, and have liver tests checked if you use it for long. Do not combine it with other liver-loading herbs or with higher doses of paracetamol.' } },
    guduchi: {
      cs: {
        intro: 'V ájurvédě se používá spíš stonek než kořen a podle způsobu přípravy se liší i to, na co se bylina nasazuje.',
        list: [
          { n: 'Prášek ze stonku', f: 'Imunita a záněty', d: 'Nejběžnější forma. Hořká chuť, míchá se do teplé vody.' },
          { n: 'Odvar (kvátha)', f: 'Tradiční užití', d: 'Z čerstvého stonku, vaří se do třetiny objemu. Nejsilnější.' },
          { n: 'Standardizovaný extrakt', f: 'Přesnější dávka', d: 'V kapslích, bez hořkosti. Hledejte Tinospora cordifolia.' }
        ],
        mix: 'S ashwagandhou se kombinuje u vyčerpání, které provázejí opakované infekce — jedna tlumí stresovou reakci, druhá podporuje imunitu. Při autoimunitním onemocnění ji ale neberte bez lékaře, imunitu spíš rozbíhá.' },
      en: {
        intro: 'Ayurveda uses the stem rather than the root, and the preparation changes what the herb is used for.',
        list: [
          { n: 'Stem powder', f: 'Immunity and inflammation', d: 'The commonest form. Bitter; stir into warm water.' },
          { n: 'Decoction (kvatha)', f: 'Traditional use', d: 'From fresh stem, simmered to a third. The strongest form.' },
          { n: 'Standardised extract', f: 'A precise dose', d: 'In capsules, without the bitterness. Look for Tinospora cordifolia.' }
        ],
        mix: 'It is paired with ashwagandha in depletion accompanied by repeated infections — one calms the stress response, the other supports immunity. Do not take it with an autoimmune condition without medical advice; it tends to rev immunity.' } },
    astragalus: {
      cs: {
        intro: 'Kozinec se v Číně bere jako potravina i jako bylina, takže formy sahají od plátků do polévky po standardizovaný extrakt.',
        list: [
          { n: 'Plátky kořene', f: 'Každodenní vývar', d: 'Nejlevnější. Vaří se hodinu s masem nebo zeleninou a pak se vyndají.' },
          { n: 'Extrakt na polysacharidy', f: 'Imunita', d: 'Standardizovaný, měřitelná dávka. Hledejte obsah polysacharidů v procentech.' },
          { n: 'Tekutý extrakt', f: 'Bez vaření', d: 'Kapky do vody. Rychlejší, ale dražší než plátky.' }
        ],
        mix: 'Bere se dlouhodobě a preventivně, ne až při nachlazení. Při hormonálně citlivém nádoru a během chemoterapie o něm rozhoduje lékař, protože má estrogenní aktivitu a může do léčby zasáhnout.' },
      en: {
        intro: 'In China astragalus is both food and herb, so the forms run from slices in soup to a standardised extract.',
        list: [
          { n: 'Root slices', f: 'Everyday broth', d: 'Cheapest. Simmer for an hour with meat or vegetables, then remove.' },
          { n: 'Polysaccharide extract', f: 'Immunity', d: 'Standardised and measurable. Look for the polysaccharide percentage.' },
          { n: 'Liquid extract', f: 'No cooking', d: 'Drops in water. Faster, but pricier than slices.' }
        ],
        mix: 'It is taken long term and preventively, not once a cold starts. With a hormone-sensitive cancer or during chemotherapy the decision belongs to a doctor, since it has estrogenic activity and may interfere.' } },
    mucuna: {
      cs: {
        intro: 'Mucuna se od ostatních adaptogenů liší tím, že obsahuje látku s přímým lékovým účinkem — L-dopu. Proto na formě a obsahu záleží víc než u byliny.',
        list: [
          { n: 'Extrakt 15 % L-dopy', f: 'Nálada a motivace', d: 'Nejlépe měřitelný. Nalačno, ráno, krátkodobě.' },
          { n: 'Celý mletý bob', f: 'Tradiční užití', d: 'Slabší a proměnlivý obsah. Ve Střední Americe se praží jako náhražka kávy.' },
          { n: 'Vyšší standardizace (40–98 %)', f: 'Klinické dávky', d: 'Patří do rukou lékaře, ne do samoléčby.' }
        ],
        mix: 'Bílkovina v jídle soutěží s L-dopou o stejný přenašeč, proto se bere nalačno. Nikdy ji nekombinujte s antidepresivy typu SSRI nebo IMAO ani s léky na Parkinsonovu chorobu — dopaminové účinky se sčítají.' },
      en: {
        intro: 'Mucuna differs from the other adaptogens in containing a compound with a direct drug effect — L-dopa. So the form and content matter more than with a herb.',
        list: [
          { n: '15% L-dopa extract', f: 'Mood and motivation', d: 'The most measurable. Fasted, in the morning, short term.' },
          { n: 'Whole ground bean', f: 'Traditional use', d: 'Weaker and variable. In Central America it is roasted as a coffee substitute.' },
          { n: 'Higher standardisation (40–98%)', f: 'Clinical doses', d: 'Belongs with a doctor, not with self-treatment.' }
        ],
        mix: 'Dietary protein competes with L-dopa for the same transporter, which is why it is taken fasted. Never combine it with SSRI or MAOI antidepressants or with Parkinson’s medication — the dopamine effects add up.' } },
    jiaogulan: {
      cs: {
        intro: 'V jižní Číně se pije jako obyčejný čaj, takže i tady je nejtradičnější forma zároveň ta nejjemnější.',
        list: [
          { n: 'Sypaný čaj', f: 'Každodenní pití', d: 'Nasládlá chuť, snese několik zálivek. Dva šálky denně.' },
          { n: 'Extrakt na gypenosidy', f: 'Metabolismus a výkon', d: 'Měřitelná dávka. Před tréninkem kvůli průtoku krve.' },
          { n: 'Prášek', f: 'Do nápojů', d: 'Levnější, ale obsah gypenosidů bývá neuvedený.' }
        ],
        mix: 'S kozincem se v Číně kombinuje běžně. Protože zvyšuje průtok krve, poraďte se při lécích na ředění krve, a při potlačené imunitě po transplantaci ho neberte vůbec.' },
      en: {
        intro: 'In southern China it is drunk as an ordinary tea, so here too the most traditional form is also the gentlest.',
        list: [
          { n: 'Loose-leaf tea', f: 'Everyday drinking', d: 'Slightly sweet; it takes several infusions. Two cups a day.' },
          { n: 'Gypenoside extract', f: 'Metabolism and performance', d: 'A measurable dose. Before training, for blood flow.' },
          { n: 'Powder', f: 'For drinks', d: 'Cheaper, but the gypenoside content is often unstated.' }
        ],
        mix: 'It is routinely combined with astragalus in China. Because it increases blood flow, check first if you take blood thinners, and avoid it entirely on immune-suppressing treatment after a transplant.' } },
    magnesium: {
      cs: {
        intro: 'Na obalu je vždy sůl hořčíku — rozhoduje, kolik elementárního hořčíku obsahuje a jak dobře se vstřebá. Proto se stejné „400 mg" může chovat úplně jinak.',
        list: [
          { n: 'Glycinát (bisglycinát)', f: 'Klid, spánek, PMS', d: 'Nejšetrnější k žaludku, neprojímá. Večer 30–60 minut před spaním.' },
          { n: 'Citrát', f: 'Křeče a zácpa', d: 'Dobře vstřebatelný, ale ve vyšších dávkách uvolňuje stolici. Právě proto se hodí při zácpě.' },
          { n: 'Malát', f: 'Únava a bolavé svaly', d: 'Kyselina jablečná se podílí na tvorbě energie. Spíš ráno než večer.' },
          { n: 'Threonát', f: 'Mozek, paměť, spánek', d: 'Jediná forma se studiemi na průnik do mozku. Výrazně dražší, dat je zatím málo.' },
          { n: 'Taurát', f: 'Srdce a krevní tlak', d: 'Hořčík navázaný na taurin. Používá se u palpitací a vysokého tlaku.' },
          { n: 'Oxid', f: 'Nejlevnější varianta', d: 'Vstřebá se jen pár procent. Funguje hlavně jako projímadlo — na doplnění zásob je slabý.' },
          { n: 'Sulfát (Epsomská sůl)', f: 'Koupele', d: 'Příjemné na ztuhlé svaly, ale vstřebávání kůží není prokázané. Berte to jako relaxaci, ne jako dávku.' }
        ],
        mix: 'Nejdřív jedno upřesnění, protože se to často plete: samotný hořčík je ve všech formách stejný ion. Co se liší, je nosič, na který je navázaný — glycin uklidňuje, taurin působí na srdce, threonát projde do mozku, citrát táhne vodu do střeva. Ve střevě se ale formy sečtou do jedné celkové dávky — tři najednou tedy nepřinesou tři různé účinky, jen vyšší dávku hořčíku, kterou střevo odbaví průjmem. Vyberte formu podle toho, co řešíte, a počítejte vždy elementární hořčík, ne hmotnost tablety. Evropský strop pro hořčík z doplňků je 350 mg denně — hořčík z jídla se do něj nepočítá. Dávky nad 200 mg rozdělte do dvou porcí. A hořčík, vápník, zinek a železo soutěží o stejné přenašeče ve střevě, takže je neberte v jednu chvíli — rozestup aspoň dvě hodiny.'
      },
      en: {
        intro: 'The label always names a magnesium salt — what matters is how much elemental magnesium it carries and how well it absorbs. The same "400 mg" can behave very differently.',
        list: [
          { n: 'Glycinate (bisglycinate)', f: 'Calm, sleep, PMS', d: 'Gentlest on the stomach, no laxative effect. Take 30–60 minutes before bed.' },
          { n: 'Citrate', f: 'Cramps and constipation', d: 'Absorbs well but loosens stools at higher doses — which is exactly why it suits constipation.' },
          { n: 'Malate', f: 'Fatigue and sore muscles', d: 'Malic acid takes part in energy production. Better in the morning than at night.' },
          { n: 'Threonate', f: 'Brain, memory, sleep', d: 'The only form studied for crossing into the brain. Much pricier, and the data is still thin.' },
          { n: 'Taurate', f: 'Heart and blood pressure', d: 'Magnesium bound to taurine, used for palpitations and high blood pressure.' },
          { n: 'Oxide', f: 'The cheapest option', d: 'Only a few percent absorbs. It works mainly as a laxative — weak for topping up stores.' },
          { n: 'Sulfate (Epsom salt)', f: 'Baths', d: 'Lovely on stiff muscles, but absorption through skin is unproven. Treat it as relaxation, not a dose.' }
        ],
        mix: 'One correction first, because this gets muddled: the magnesium itself is the same ion in every form. What differs is the carrier it is bound to — glycine calms, taurine acts on the heart, threonate crosses into the brain, citrate pulls water into the gut. So taking three forms at once "to be safe" makes little sense: the magnesium simply adds up and you get diarrhoea instead of a better effect. Pick the form that matches what you are solving, and always count elemental magnesium, not tablet weight. The EU ceiling for supplemental magnesium is 350 mg a day; magnesium from food does not count towards it. Split anything above 200 mg. And magnesium, calcium, zinc and iron compete for the same gut transporters, so keep them at least two hours apart.'
      }
    },
    reishi: {
      cs: { intro: 'U hub rozhoduje víc než dávka to, co je vlastně v sáčku. Účinné látky jsou uzavřené v chitinové buněčné stěně, kterou lidské trávení nerozloží — bez extrakce projde houba tělem téměř beze změny.',
        list: [
          { n: 'Dvojitá extrakce', f: 'Zlatý standard', d: 'Horká voda vytáhne beta-glukany, alkohol triterpeny. Reishi potřebuje obojí — uklidňující účinek nesou právě triterpeny.' },
          { n: 'Beta-glukany, ne „polysacharidy"', f: 'Čtěte etiketu', d: 'Hledejte obsah beta-glukanů (ideálně nad 25 %). Údaj „polysacharidy 40 %" často znamená hlavně škrob z pěstebního substrátu.' },
          { n: 'Plodnice vs. mycelium', f: 'Plodnice je lepší', d: 'Mycelium pěstované na rýži nebo ovsu obsahuje jen zlomek účinných látek a hodně obilného škrobu.' },
          { n: 'Poměr extrakce', f: '8:1 a výš', d: 'Osm kilo houby na jedno kilo extraktu. Nižší poměr znamená slabší přípravek.' }
        ],
        mix: 'Reishi mírně ředí krev — nekombinujte s warfarinem ani vysokými dávkami omega-3 bez lékaře. Houby se nemíchají s imunosupresivy, protože imunitu naopak aktivují. Večer se snáší nejlépe; cordyceps naopak ráno, jinak ruší spánek. Vitamin C zvyšuje vstřebání beta-glukanů, proto se houby často pijí s citronem.'
      },
      en: { intro: 'With mushrooms, what is in the bag matters more than the dose. The active compounds sit inside a chitin cell wall that human digestion cannot break — without extraction the mushroom passes through almost unchanged.',
        list: [
          { n: 'Dual extraction', f: 'The gold standard', d: 'Hot water pulls out beta-glucans, alcohol pulls out triterpenes. Reishi needs both — the calming effect comes from the triterpenes.' },
          { n: 'Beta-glucans, not "polysaccharides"', f: 'Read the label', d: 'Look for beta-glucan content, ideally above 25%. "40% polysaccharides" often means starch from the growing substrate.' },
          { n: 'Fruiting body vs mycelium', f: 'Fruiting body wins', d: 'Mycelium grown on rice or oats carries a fraction of the actives and a lot of grain starch.' },
          { n: 'Extract ratio', f: '8:1 or higher', d: 'Eight kilos of mushroom per kilo of extract. A lower ratio means a weaker product.' }
        ],
        mix: 'Reishi thins blood slightly — not with warfarin or high-dose omega-3 without a doctor. Mushrooms do not mix with immunosuppressants, since they activate immunity. Reishi sits best in the evening; cordyceps in the morning or it disturbs sleep. Vitamin C improves beta-glucan absorption, which is why mushrooms are often taken with lemon.'
      }
    },
    iron: {
      cs: { intro: 'Formy se liší hlavně tím, jak dráždí žaludek a kolik elementárního železa obsahují.',
        list: [
          { n: 'Bisglycinát', f: 'Citlivé trávení', d: 'Nejšetrnější, méně zácpy. Dražší, ale lépe se snáší dlouhodobě.' },
          { n: 'Síran železnatý', f: 'Léčba nedostatku', d: 'Levný a účinný, ale často dráždí žaludek a způsobuje zácpu.' },
          { n: 'Dávkování obden', f: 'Lepší vstřebání', d: 'Užívání každý druhý den zvyšuje vstřebání — tělo mezitím sníží hladinu hepcidinu.' }
        ],
        mix: 'Nikdy současně s vápníkem, hořčíkem, zinkem, kávou ani čajem. Naopak vitamin C vstřebávání zlepšuje. Ideálně nalačno, a pokud to žaludek nesnese, s malým jídlem bez mléčných výrobků.' },
      en: { intro: 'Forms differ mainly in stomach tolerance and how much elemental iron they carry.',
        list: [
          { n: 'Bisglycinate', f: 'Sensitive stomachs', d: 'Gentlest, less constipation. Pricier but easier long term.' },
          { n: 'Ferrous sulfate', f: 'Treating deficiency', d: 'Cheap and effective, but often irritates the stomach.' },
          { n: 'Every other day', f: 'Better absorption', d: 'Alternate-day dosing absorbs better — hepcidin drops in between.' }
        ],
        mix: 'Never alongside calcium, magnesium, zinc, coffee or tea. Vitamin C helps. Best on an empty stomach, or with a small non-dairy meal.' }
    },
    calcium: {
      cs: { intro: 'Dvě hlavní formy se liší tím, kdy je brát.',
        list: [
          { n: 'Citrát', f: 'Nalačno i s jídlem', d: 'Vstřebá se i při nízké žaludeční kyselosti — vhodný po padesátce a při lécích na pálení žáhy.' },
          { n: 'Uhličitan', f: 'S jídlem', d: 'Levnější a koncentrovanější, ale potřebuje žaludeční kyselinu.' }
        ],
        mix: 'Střevo zvládne najednou vstřebat jen asi 500 mg, takže vyšší denní dávku rozdělte do dvou porcí. Vápník soutěží o stejné přenašeče se železem, zinkem i hořčíkem — mezi nimi nechte aspoň dvě hodiny. Naopak s vitaminem D a K2 patří dohromady: D vstřebávání řídí a K2 pomáhá vápník uložit do kosti místo do cévní stěny.' },
      en: { intro: 'The two main forms differ in when to take them.',
        list: [
          { n: 'Citrate', f: 'With or without food', d: 'Absorbs even with low stomach acid — suits women over 50 and anyone on acid reducers.' },
          { n: 'Carbonate', f: 'With food', d: 'Cheaper and more concentrated, but needs stomach acid.' }
        ],
        mix: 'The gut absorbs only about 500 mg at a time, so split a larger daily dose in two. Calcium competes for the same transporters as iron, zinc and magnesium — leave at least two hours between them. It does belong with vitamin D and K2: D governs absorption and K2 helps steer the calcium into bone rather than the artery wall.' }
    },
    b12: {
      cs: { intro: 'Rozdíl mezi formami je hlavně v tom, jak rychle je tělo využije.',
        list: [
          { n: 'Metylkobalamin', f: 'Běžné doplňování', d: 'Aktivní forma, tělo ji použije rovnou.' },
          { n: 'Kyanokobalamin', f: 'Levná varianta', d: 'Stabilní a nejvíc prozkoumaný; tělo si ho musí přeměnit.' },
          { n: 'Sublingvální', f: 'Porucha vstřebávání', d: 'Rozpouští se pod jazykem, obchází střevo.' }
        ],
        mix: 'Vysoké dávky jsou tu normální — bez vnitřního faktoru se z jedné porce vstřebá jen zlomek. Patří k ostatním vitaminům skupiny B, se kterými spolupracuje na stejné metabolické dráze, a ke kyselině listové zvlášť: samotný folát dokáže nedostatek B12 zamaskovat v krevním obraze, zatímco nervové poškození pokračuje. Ráno — večer může u citlivých žen rušit spánek. Metformin a léky na žaludeční kyselinu hladinu B12 dlouhodobě snižují.' },
      en: { intro: 'The forms differ mainly in how quickly the body can use them.',
        list: [
          { n: 'Methylcobalamin', f: 'Everyday use', d: 'The active form, used directly.' },
          { n: 'Cyanocobalamin', f: 'The cheap option', d: 'Stable and best studied; the body must convert it.' },
          { n: 'Sublingual', f: 'Absorption problems', d: 'Dissolves under the tongue, bypassing the gut.' }
        ],
        mix: 'High doses are normal here — without intrinsic factor only a fraction of any one dose is absorbed. It belongs with the other B vitamins it shares a pathway with, and with folate in particular: folate alone can mask a B12 deficiency in a blood count while nerve damage carries on. Morning, since evening can disturb sleep for some. Metformin and acid-reducing drugs lower B12 over time.' }
    },
    'omega-3': {
      cs: { intro: 'Omega-3, 6 a 9 nejsou tři verze téhož. Omega-3 a 6 jsou esenciální — tělo si je nevyrobí a navzájem soutěží o stejné enzymy. Omega-9 si tělo vyrobí samo. Proto „komplex 3-6-9" nedává smysl: přidává to, čeho máme dost, a ředí to, co nám chybí.',
        list: [
          { n: 'EPA (omega-3)', f: 'Nálada a záněty', d: 'Pro náladu se ve studiích používá 1 000 mg a víc denně, s převahou EPA nad DHA. Tlumí zánětlivé signály.' },
          { n: 'DHA (omega-3)', f: 'Mozek, oči, těhotenství', d: 'Stavební tuk mozku a sítnice. V těhotenství se doporučuje nejméně 200–300 mg denně navíc k rybám.' },
          { n: 'ALA (omega-3 z rostlin)', f: 'Lněné semínko, chia', d: 'Na EPA se přemění jen 5–10 %, na DHA pod 1 %. Ženy ale konvertují lépe než muži — estrogen tuhle přeměnu zvyšuje. Po menopauze výhoda mizí.' },
          { n: 'Kyselina linolová (omega-6)', f: 'Nedostatek nehrozí', d: 'Slunečnicový, sójový a řepkový olej jí mají dost. Problém není nedostatek, ale poměr k omega-3.' },
          { n: 'GLA (omega-6)', f: 'Jediná výjimka', d: 'Z pupalky a brutnáku. Tuhle konkrétní omega-6 tělo vyrábí špatně, proto se doplňuje na citlivá prsa a pleť.' },
          { n: 'Omega-9 (olivový olej)', f: 'Netřeba doplňovat', d: 'Kyselina olejová není esenciální — tělo si ji vyrobí. Tělo si ji umí vyrobit z jiných tuků, takže doplněk nemá co doplňovat — smysl dává jako olej v kuchyni.' },
          { n: 'Triglyceridová forma', f: 'Lepší vstřebání', d: 'Přirozená forma, vstřebá se o 50 % lépe než etylestery. Na obalu „rTG" nebo „triglyceride form".' },
          { n: 'Etylestery', f: 'Levnější', d: 'Nejčastější v levných doplňcích. Bez tučného jídla se vstřebá málo a rychleji žlukne.' },
          { n: 'Řasová DHA', f: 'Bez ryb', d: 'Rostlinný zdroj hotové DHA — vhodný pro veganky i v těhotenství, bez rizika těžkých kovů.' }
        ],
        mix: 'Západní strava má poměr omega-6 : omega-3 kolem 15:1, přitom evolučně je to 4:1 — proto dává větší smysl ubrat slunečnicový olej než přidat další kapsli. Vždy s tukem. Na obalu čtěte gramy EPA a DHA, ne celkovou hmotnost oleje. Vysoké dávky nad 3 g denně nekombinujte s warfarinem ani před operací. Olej skladujte v chladu a poznáte-li rybí říhání nebo zatuchlý pach, je zoxidovaný a spíš škodí. Stav se měří omega-3 indexem, cílem je 8–12 %.' },
      en: { intro: 'Omega-3, 6 and 9 are not three versions of one thing. Omega-3 and 6 are essential and compete for the same enzymes. Omega-9 the body makes itself. That is why a "3-6-9 complex" makes little sense: it adds what we already have too much of and dilutes what we lack.',
        list: [
          { n: 'EPA (omega-3)', f: 'Mood and inflammation', d: 'Mood studies use 1,000 mg or more daily, weighted towards EPA. It dampens inflammatory signalling.' },
          { n: 'DHA (omega-3)', f: 'Brain, eyes, pregnancy', d: 'The structural fat of brain and retina. In pregnancy at least 200–300 mg a day on top of fish.' },
          { n: 'ALA (plant omega-3)', f: 'Flax, chia', d: 'Only 5–10% converts to EPA and under 1% to DHA. Women convert better than men — estrogen raises conversion. That edge fades after menopause.' },
          { n: 'Linoleic acid (omega-6)', f: 'No shortage', d: 'Sunflower, soy and rapeseed oil supply plenty. The issue is not deficiency but the ratio to omega-3.' },
          { n: 'GLA (omega-6)', f: 'The one exception', d: 'From evening primrose and borage. The body makes this one poorly, hence its use for breast tenderness and skin.' },
          { n: 'Omega-9 (olive oil)', f: 'No need to supplement', d: 'Oleic acid is not essential — the body makes it. Good in food, pointless in a capsule.' },
          { n: 'Triglyceride form', f: 'Better absorption', d: 'The natural form absorbs about 50% better than ethyl esters. Look for "rTG" on the label.' },
          { n: 'Ethyl esters', f: 'Cheaper', d: 'Standard in budget brands. Absorbs poorly without fat and oxidises faster.' },
          { n: 'Algal DHA', f: 'Fish-free', d: 'A plant source of ready-made DHA — fine in pregnancy and for vegans, with no heavy metal risk.' }
        ],
        mix: 'Western diets run an omega-6 to omega-3 ratio near 15:1 where evolution set about 4:1 — so cutting seed oils often beats adding another capsule. Always with fat. Read the EPA and DHA grams, not the total oil weight. Above 3 g daily, avoid combining with warfarin or before surgery. Keep the oil cool; fishy burps or a stale smell mean it has oxidised and is doing more harm than good. Status is measured by the omega-3 index, target 8–12%.' }
    },
    folate: {
      cs: { intro: 'Tady se rozchází funkční a klasická medicína — a stojí za to vědět proč.',
        list: [
          { n: 'Kyselina listová', f: 'Prevence rozštěpu', d: 'Jediná forma s přímým důkazem, že snižuje riziko rozštěpu neurální trubice.' },
          { n: 'Metylfolát (5-MTHF)', f: 'Varianta MTHFR', d: 'Aktivní forma. Populární u výrobců, ale prevenci rozštěpu přímo prokázanou nemá.' }
        ],
        mix: 'Folát patří k vitaminu B12 — bez něj dokáže zamaskovat jeho nedostatek v krevním obraze, zatímco nervy trpí dál. Proto se kupují spolu. Varianta genu MTHFR není důvod se kyselině listové vyhýbat, tělo ji zpracovat umí. Zinek o vstřebávání soutěží jen při velmi vysokých dávkách. Ženy, které mohou otěhotnět, by měly mít 400 µg denně bez ohledu na formu.' },
      en: { intro: 'This is where functional and mainstream medicine diverge — and it is worth knowing why.',
        list: [
          { n: 'Folic acid', f: 'Neural tube prevention', d: 'The only form directly shown to prevent neural tube defects.' },
          { n: 'Methylfolate (5-MTHF)', f: 'MTHFR variants', d: 'The active form. Popular with brands, but without direct prevention evidence.' }
        ],
        mix: 'Folate belongs with vitamin B12 — on its own it can mask a B12 deficiency in a blood count while the nerves keep suffering. That is why they are bought together. An MTHFR variant is not a reason to avoid folic acid; the body can process it. Zinc competes for absorption only at very high doses. Anyone who could become pregnant needs 400 mcg daily either way.' }
    },
    zinc: {
      cs: { intro: 'Formy se liší vstřebáváním a tím, jak sedí na prázdný žaludek.',
        list: [
          { n: 'Pikolinát / bisglycinát', f: 'Běžné doplňování', d: 'Dobře vstřebatelné, snesitelné i nalačno.' },
          { n: 'Oxid', f: 'Levná varianta', d: 'Vstřebává se výrazně hůř.' },
          { n: 'Pastilky (acetát)', f: 'Nachlazení', d: 'Fungují jen při rozpouštění v ústech a podané v prvních hodinách.' }
        ],
        mix: 'Zinek a měď soutěží ve střevě o stejný přenašeč, takže dlouhodobě nad 25 mg denně měď vytlačí — buď dávku snižte, nebo doplňte 1–2 mg mědi. Se železem a vápníkem se o přenašeče přetahuje stejně, proto mezi nimi nechte dvě hodiny. S vitaminem C naopak dobře funguje. Nalačno často zvedá žaludek, večer s jídlem bývá nejlépe snášený.' },
      en: { intro: 'Forms differ in absorption and how they sit on an empty stomach.',
        list: [
          { n: 'Picolinate / bisglycinate', f: 'Everyday use', d: 'Absorb well, tolerable without food.' },
          { n: 'Oxide', f: 'The cheap one', d: 'Absorbs considerably worse.' },
          { n: 'Lozenges (acetate)', f: 'Colds', d: 'Only work dissolved in the mouth, within the first hours.' }
        ],
        mix: 'Zinc and copper compete for the same gut transporter, so above 25 mg a day long term zinc pushes copper out — either lower the dose or add 1–2 mg of copper. It competes with iron and calcium the same way, so leave two hours between them. It works well alongside vitamin C. On an empty stomach it often causes nausea; evening with food is usually best tolerated.' }
    },
    coq10: {
      cs: { intro: 'Dvě formy, jeden zásadní rozdíl po čtyřicítce.',
        list: [
          { n: 'Ubichinol', f: 'Po 40. roce', d: 'Už zredukovaná forma — tělo ji nemusí přeměňovat. Dražší, ale vstřebatelnější.' },
          { n: 'Ubichinon', f: 'Mladší ženy', d: 'Levnější, tělo si ho přemění samo, pokud přeměna funguje.' }
        ],
        mix: 'Je rozpustný v tuku, takže bez tučného jídla se vstřebá jen minimum — nejlépe k obědu nebo snídani s olejem, ořechy či vejcem. S vitaminem E a se selenem se doplňuje, všechny tři chrání tytéž membrány. Statiny tvorbu CoQ10 v těle samy snižují, proto se při nich doplňuje nejčastěji. Ráno, u některých žen večerní dávka ruší spánek.' },
      en: { intro: 'Two forms, one difference that matters after 40.',
        list: [
          { n: 'Ubiquinol', f: 'Over 40', d: 'Already reduced — no conversion needed. Pricier, absorbs better.' },
          { n: 'Ubiquinone', f: 'Younger women', d: 'Cheaper; the body converts it, as long as conversion works well.' }
        ],
        mix: 'It is fat-soluble, so without a fatty meal barely any is absorbed — best with lunch or a breakfast containing oil, nuts or egg. It complements vitamin E and selenium; all three protect the same membranes. Statins themselves lower the body’s own CoQ10, which is the commonest reason to supplement. Morning, as an evening dose disturbs sleep for some.' }
    },
    inositol: {
      cs: { intro: 'U PCOS se řeší hlavně poměr dvou forem.',
        list: [
          { n: 'Myo-inositol', f: 'Ovulace', d: 'Převažující forma ve vaječníku.' },
          { n: 'D-chiro-inositol', f: 'Inzulin', d: 'Menší podíl, v těle je přirozeně vzácnější.' },
          { n: 'Poměr 40:1', f: 'Nejčastější volba', d: 'Odpovídá přirozenému poměru v těle; guideline ale konkrétní poměr nedoporučuje.' }
        ],
        mix: 'Denní dávka se dělí na ráno a večer, protože se z těla vyplavuje během několika hodin. S NAC a vitaminem D tvoří u PCOS obvyklou trojici — každý zasahuje inzulinovou signalizaci jinde. Kyselina listová se do přípravků přidává běžně a nevadí. Pozor jen na kombinaci s metforminem nebo jinými léky na cukr: účinek se sčítá a glykémie může klesnout níž, než čekáte.' },
      en: { intro: 'In PCOS the debate is mostly about the ratio of two forms.',
        list: [
          { n: 'Myo-inositol', f: 'Ovulation', d: 'The dominant form in the ovary.' },
          { n: 'D-chiro-inositol', f: 'Insulin', d: 'A smaller share, naturally rarer in the body.' },
          { n: '40:1 ratio', f: 'The usual choice', d: 'Matches the natural body ratio, though guidelines do not endorse a specific ratio.' }
        ],
        mix: 'The daily dose is split morning and evening, since it clears the body within hours. With NAC and vitamin D it forms the usual PCOS trio — each meets insulin signalling at a different point. Folate is routinely added to these products and causes no problem. Do watch the combination with metformin or other glucose-lowering medication: the effects add up and blood sugar can drop further than expected.' }
    },
    creatine: {
      cs: { intro: 'Tady je volba jednoduchá — jedna forma má data, ostatní marketing.',
        list: [
          { n: 'Monohydrát', f: 'Všechno', d: 'Stovky studií, nejlevnější. Hledejte označení Creapure nebo jiný test čistoty.' },
          { n: 'HCl, kre-alkalyn a další', f: 'Nic navíc', d: 'Dražší, bez důkazu, že fungují lépe.' }
        ],
        mix: 'Sval se sytí postupně, takže rozhoduje každodennost, ne hodina — nasycovací fáze není nutná, jen urychlí první týden. Se sacharidy nebo bílkovinou se vstřebá o něco lépe, protože inzulin ho vtahuje do svalu. Kofein ve stejné dávce si s ním podle některých studií překáží, proto radši s odstupem. A pijte víc vody: kreatin ji do svalu váže.' },
      en: { intro: 'An easy choice — one form has the data, the rest have marketing.',
        list: [
          { n: 'Monohydrate', f: 'Everything', d: 'Hundreds of studies, cheapest. Look for Creapure or another purity mark.' },
          { n: 'HCl, kre-alkalyn and others', f: 'No advantage', d: 'Pricier with no evidence of working better.' }
        ],
        mix: 'Muscle saturates gradually, so daily consistency matters more than the hour — a loading phase is optional and only speeds up the first week. It absorbs slightly better with carbohydrate or protein, since insulin drives it into muscle. Some studies suggest caffeine in the same dose works against it, so space them apart. And drink more water: creatine pulls it into the muscle.' }
    },
    'vitamin-d3': {
      cs: { intro: 'U vitaminu D je zásadní roční období. Nad 50. rovnoběžkou — a celá Česká republika leží výš — je od října do března slunce tak nízko, že UVB paprsky projdou atmosférou jen minimálně a kůže si nevyrobí prakticky nic. Doplňovat proto dává smysl hlavně v tomhle období, zatímco v létě stačí čtvrthodina na slunci s odhalenými pažemi. Novější práce se navíc shodují, že běžně uváděných 400 IU je spíš minimum proti křivici než dávka, která udrží slušnou hladinu.',
        list: [
          { n: 'Říjen až březen', f: 'Hlavní období', d: 'Kůže si nevyrobí nic, veškerý vitamin D pochází z jídla a doplňků. Obvyklá dávka pro dospělou ženu je 800 až 2 000 IU denně.' },
          { n: 'Duben až září', f: 'Často stačí slunce', d: 'Patnáct až dvacet minut na poledním slunci s odhalenými pažemi a nohama vyrobí řádově tisíce IU. Doplňovat je potřeba jen při práci uvnitř nebo důsledném používání opalovacích krémů.' },
          { n: 'Tmavší typ pleti', f: 'Delší čas na slunci', d: 'Melanin funguje jako přirozený filtr, takže stejné množství vitaminu D vzniká i třikrát až šestkrát pomaleji.' },
          { n: 'Po padesátce', f: 'Nižší tvorba', d: 'Schopnost kůže vyrábět vitamin D s věkem klesá zhruba na polovinu. Potřeba doplňování proto roste, i když trávíte venku stejně času.' },
          { n: 'D3 (cholekalciferol)', f: 'Standard', d: 'Zvyšuje hladinu v krvi spolehlivěji než D2 a drží ji déle.' },
          { n: 'D2 (ergokalciferol)', f: 'Rostlinná varianta', d: 'Z hub, slabší a kratší účinek na hladinu 25-OH-D.' },
          { n: 'D3 v oleji', f: 'Lepší vstřebání', d: 'Kapky v oleji nebo měkké kapsle se vstřebají líp než suché tablety, protože jde o vitamin rozpustný v tucích.' }
        ],
        mix: 'Berte ho s jídlem, ve kterém je tuk — bez něj se vstřebá jen zlomek. Doplňte K2, aby vápník mířil do kostí a ne do cév, a hořčík, bez kterého se vitamin D v játrech vůbec neaktivuje. Evropský strop je 4 000 IU denně a vyšší dávky patří až po změření hladiny 25-OH-D. Pokud si necháte hladinu změřit, udělejte to na konci zimy, kdy bývá nejnižší — hodnota z léta vám o vašem riziku nic neřekne.'
      },
      en: { intro: 'With vitamin D the season decides everything. Above the 50th parallel — and all of Czechia lies higher — the sun sits so low from October to March that almost no UVB reaches the ground and skin makes essentially none. Supplementing therefore matters mainly in that window, while in summer a quarter of an hour outdoors with bare arms is enough. Newer work also agrees that the often-quoted 400 IU is closer to a rickets-prevention minimum than a dose that maintains a decent level.',
        list: [
          { n: 'October to March', f: 'The main window', d: 'Skin makes nothing; all vitamin D comes from food and supplements. The usual dose for an adult woman is 800 to 2,000 IU a day.' },
          { n: 'April to September', f: 'Sun often suffices', d: 'Fifteen to twenty minutes of midday sun on bare arms and legs makes thousands of IU. Supplementing is only needed if you work indoors or use sunscreen consistently.' },
          { n: 'Darker skin', f: 'Needs longer', d: 'Melanin acts as a natural filter, so the same amount of vitamin D takes three to six times as long to make.' },
          { n: 'Over fifty', f: 'Lower production', d: 'The skin\'s capacity to make vitamin D roughly halves with age, so the need rises even with the same time outdoors.' },
          { n: 'D3 (cholecalciferol)', f: 'The standard', d: 'Raises blood levels more reliably than D2 and holds them longer.' },
          { n: 'D2 (ergocalciferol)', f: 'Plant version', d: 'From mushrooms, with a weaker and shorter effect on 25-OH-D.' },
          { n: 'D3 in oil', f: 'Better absorption', d: 'Oil drops or softgels absorb better than dry tablets, since this is a fat-soluble vitamin.' }
        ],
        mix: 'Take it with a meal containing fat — without it only a fraction absorbs. Add K2 so calcium lands in bone rather than arteries, and magnesium, without which vitamin D cannot activate in the liver at all. The EU ceiling is 4,000 IU a day, and higher doses belong after a 25-OH-D test. If you do test, do it at the end of winter when levels bottom out; a summer reading tells you nothing about your risk.'
      }
    },
    'vitamin-d3-old': {
      cs: { intro: 'D2 a D3 nejsou totéž a samotné D bez partnerů nestačí.',
        list: [
          { n: 'D3 (cholekalciferol)', f: 'Standard', d: 'Zvyšuje hladinu v krvi spolehlivěji než D2.' },
          { n: 'D2 (ergokalciferol)', f: 'Rostlinná varianta', d: 'Z hub, slabší efekt na hladinu 25-OH-D.' },
          { n: 'D3 v oleji', f: 'Lepší vstřebání', d: 'Kapky v oleji nebo měkké kapsle se vstřebají líp než suché tablety.' }
        ],
        mix: 'Berte s jídlem obsahujícím tuk. Doplňte K2, aby vápník mířil do kostí, a hořčík, bez kterého se vitamin D neaktivuje. Evropský strop je 4 000 IU denně.' },
      en: { intro: 'D2 and D3 are not the same, and D alone is not enough.',
        list: [
          { n: 'D3 (cholecalciferol)', f: 'The standard', d: 'Raises blood levels more reliably than D2.' },
          { n: 'D2 (ergocalciferol)', f: 'Plant version', d: 'From mushrooms, weaker effect on 25-OH-D.' },
          { n: 'D3 in oil', f: 'Better absorption', d: 'Oil drops or softgels absorb better than dry tablets.' }
        ],
        mix: 'Take with fat. Add K2 so calcium lands in bone, and magnesium, without which D cannot activate. The EU ceiling is 4,000 IU a day.' }
    }
  };

  FORMS['lions-mane'] = FORMS.reishi;
  FORMS.chaga = FORMS.reishi;
  FORMS['turkey-tail'] = FORMS.reishi;
  FORMS.shiitake = FORMS.reishi;
  FORMS.maitake = FORMS.reishi;
  FORMS.poria = FORMS.reishi;
  FORMS.cordyceps = FORMS.reishi;
  FORMS.tremella = FORMS.reishi;

  /* what to check on the label before you buy */
  const BUY = {
    amalaki: { cs: ['Na obalu má být celý plod nebo extrakt z plodu, ne „aroma".', 'Barva má být šedozelená až hnědá — jasně zelený prášek bývá dobarvený.', 'Hledejte rozbor na těžké kovy, ájurvédské byliny se jimi občas kontaminují.'],
      en: ['The label should say whole fruit or fruit extract, not "flavouring".', 'Colour should be grey-green to brown — a bright green powder is usually dyed.', 'Look for a heavy-metal report; Ayurvedic herbs are sometimes contaminated.'] },
    eleuthero: { cs: ['Musí tam stát Eleutherococcus senticosus, ne Panax — jsou to jiné rostliny.', 'Standardizace na eleutherosidy, 0,8 % a víc.', 'Vybírejte výrobce, který uvádí původ kořene a test na příměsi.'],
      en: ['It must say Eleutherococcus senticosus, not Panax — different plants.', 'Standardised to eleutherosides, 0.8% or more.', 'Choose a maker that states the origin of the root and tests for adulterants.'] },
    ginseng: { cs: ['Obsah ginsenosidů v procentech patří na obal — bez něj nevíte, co kupujete.', 'Druh musí být uvedený: Panax ginseng hřeje, Panax quinquefolius chladí.', 'U nejlevnějších přípravků bývají příměsi a mladé kořeny s nízkým obsahem.'],
      en: ['The ginsenoside percentage belongs on the label — without it you cannot tell what you bought.', 'The species must be named: Panax ginseng warms, Panax quinquefolius cools.', 'The cheapest products often contain adulterants and young, weak roots.'] },
    tulsi: { cs: ['U čaje hledejte celý list, ne drť v sáčku — silice se z drti rychle ztrácejí.', 'Ocimum sanctum nebo tenuiflorum, ne běžná bazalka.', 'Bio certifikace se vyplatí, tulsi se pěstuje i v oblastech se zátěží.'],
      en: ['For tea look for whole leaf, not dust in a bag — the oils fade fast from dust.', 'Ocimum sanctum or tenuiflorum, not ordinary basil.', 'Organic certification is worth it; tulsi is also grown in polluted areas.'] },
    licorice: { cs: ['Při vysokém tlaku výhradně DGL — poznáte ho podle zkratky přímo v názvu.', 'Obsah glycyrrhizinu má být na obalu v procentech.', 'Bonbony a lékořicové cukrovinky nejsou doplněk, ale cukr s malým množstvím extraktu.'],
      en: ['With high blood pressure, only DGL — it is named in the product title.', 'The glycyrrhizin percentage belongs on the label.', 'Licorice sweets are not a supplement, just sugar with a trace of extract.'] },
    schisandra: { cs: ['Schisandra chinensis, ne sphenanthera — druhá je v Číně brána jako jiná bylina.', 'Standardizace na schisandriny, obvykle 2 % a víc.', 'Celé sušené plody mají být lesklé a tmavě červené, ne šedé.'],
      en: ['Schisandra chinensis, not sphenanthera — China treats the second as a different herb.', 'Standardised to schisandrins, usually 2% or more.', 'Whole dried berries should be glossy and deep red, not grey.'] },
    shilajit: { cs: ['Bez laboratorního rozboru na těžké kovy ho nekupujte — to je u shilajitu zásadní.', 'Obsah fulvové kyseliny v procentech, ideálně nad 50 %.', 'Pravá pryskyřice je v teple měkká a ve studenu tvrdne. Prášek bývá naředěný.'],
      en: ['Do not buy it without a heavy-metal lab report — with shilajit this is essential.', 'Fulvic acid percentage, ideally above 50%.', 'Real resin softens in warmth and hardens when cold. Powders are often diluted.'] },
    'he-shou-wu': { cs: ['Na obalu musí být „upravený" nebo „vařený" kořen (zhi he shou wu).', 'Surový kořen (sheng) je jiná bylina s projímavým účinkem.', 'Kupujte jen tam, kde uvádějí původ — jaterní potíže se pojily s neznačenými produkty.'],
      en: ['The label must say prepared or cooked root (zhi he shou wu).', 'Raw root (sheng) is a different herb with a laxative action.', 'Buy only where the origin is stated — liver problems have been linked to unlabelled products.'] },
    guduchi: { cs: ['Tinospora cordifolia, ne Tinospora crispa — ta je spojovaná s jaterními potížemi.', 'Stonek, ne list, pokud chcete tradiční formu.', 'Rozbor na těžké kovy stejně jako u ostatních ájurvédských bylin.'],
      en: ['Tinospora cordifolia, not Tinospora crispa — the latter is linked to liver problems.', 'Stem rather than leaf if you want the traditional form.', 'A heavy-metal report, as with other Ayurvedic herbs.'] },
    astragalus: { cs: ['Astragalus membranaceus — jiné druhy kozince se v medicíně nepoužívají.', 'U extraktu hledejte obsah polysacharidů, ne jen poměr „10:1".', 'Sušené plátky kořene jsou nejlevnější a hodí se do vývaru.'],
      en: ['Astragalus membranaceus — other Astragalus species are not medicinal.', 'For an extract, look for polysaccharide content, not just a "10:1" ratio.', 'Dried root slices are cheapest and work in broth.'] },
    mucuna: { cs: ['Obsah L-dopy v procentech patří na obal, jinak dávku neodhadnete.', 'Vyhněte se přípravkům, které L-dopu neuvádějí vůbec.', 'Neberte spolu s antidepresivy ani s léky na Parkinsonovu chorobu.'],
      en: ['The L-dopa percentage belongs on the label or you cannot judge the dose.', 'Avoid products that do not state L-dopa at all.', 'Do not take alongside antidepressants or Parkinson’s medication.'] },
    jiaogulan: { cs: ['Gynostemma pentaphyllum — pětilistá, odtud jméno.', 'U čaje hledejte celý list, u extraktu obsah gypenosidů.', 'Při lécích na ředění krve se před koupí poraďte.'],
      en: ['Gynostemma pentaphyllum — five-leaved, hence the name.', 'For tea look for whole leaf; for extract, gypenoside content.', 'Check with a doctor first if you take blood thinners.'] },
    magnesium: { cs: ['Hledejte údaj „elementární hořčík" — 500 mg citrátu znamená jen asi 80 mg hořčíku.', 'Glycinát a bisglycinát jsou totéž. Pokud je v složení „oxid" na prvním místě, jde o nejlevnější variantu.', 'Vyhněte se směsím se třemi formami naráz — platíte za marketing a hořčík se stejně sečte.'],
      en: ['Look for "elemental magnesium" — 500 mg of citrate is only about 80 mg of magnesium.', 'Glycinate and bisglycinate are the same thing. If oxide leads the ingredients, it is the cheapest version.', 'Skip blends of three forms at once — you pay for marketing and the magnesium adds up anyway.'] },
    'vitamin-d3': { cs: ['D3, ne D2. V kapkách nebo měkkých kapslích s olejem, ne v suché tabletě.', 'Ideálně v kombinaci s K2 (MK-7). Pokud není, kupte K2 zvlášť.', 'Evropský strop je 4 000 IU denně — vyšší dávky patří k lékaři po odběru.'],
      en: ['D3, not D2. In oil drops or softgels rather than a dry tablet.', 'Ideally combined with K2 (MK-7). If not, buy K2 separately.', 'The EU ceiling is 4,000 IU a day — higher belongs with a doctor after testing.'] },
    iron: { cs: ['Bisglycinát, pokud vám železo dělá zácpu. Síran je levnější, ale drsnější.', 'Na obalu musí být elementární železo, ne hmotnost soli.', 'Kombinace s vitaminem C v jedné tabletě je výhoda, ne marketing.'],
      en: ['Bisglycinate if iron constipates you. Sulfate is cheaper but harsher.', 'The label must state elemental iron, not the weight of the salt.', 'A built-in vitamin C combination is genuinely useful, not just marketing.'] },
    'omega-3': { cs: ['Sečtěte EPA + DHA na kapsli — ne „1 000 mg rybího oleje".', 'Hledejte „rTG" nebo triglyceridovou formu a certifikát čistoty (IFOS, Friend of the Sea).', 'Kapsle by neměly páchnout. Zatuchlý pach znamená zoxidovaný olej.'],
      en: ['Add up EPA + DHA per capsule — not "1,000 mg of fish oil".', 'Look for "rTG" or triglyceride form and a purity certificate (IFOS, Friend of the Sea).', 'Capsules should not smell. A stale odour means the oil has oxidised.'] },
    b12: { cs: ['Metylkobalamin nebo směs s adenosylkobalaminem. Sublingvální při potížích se vstřebáváním.', 'Vysoké číslo (500–1 000 µg) není předávkování — vstřebá se jen zlomek.', 'U veganek hledejte doplněk, ne obohacené řasy.'],
      en: ['Methylcobalamin, or a blend with adenosylcobalamin. Sublingual if absorption is an issue.', 'A big number (500–1,000 mcg) is not an overdose — only a fraction absorbs.', 'If vegan, choose a supplement rather than fortified algae.'] },
    zinc: { cs: ['Pikolinát nebo bisglycinát. Oxid zinečnatý se vstřebává nejhůř.', 'Nad 25 mg denně dlouhodobě jen s mědí v poměru zhruba 15:1.', 'Na nachlazení kupujte pastilky, ne tablety — musí se rozpustit v ústech.'],
      en: ['Picolinate or bisglycinate. Zinc oxide absorbs worst.', 'Above 25 mg daily long term, only with copper at roughly a 15:1 ratio.', 'For colds buy lozenges, not tablets — they must dissolve in the mouth.'] },
    calcium: { cs: ['Citrát, pokud berete léky na pálení žáhy nebo je vám přes padesát.', 'Nekupujte tablety nad 500 mg — víc se najednou nevstřebá.', 'Spočítejte si nejdřív příjem z jídla a doplňujte jen rozdíl.'],
      en: ['Citrate if you take acid reducers or are over 50.', 'Do not buy tablets above 500 mg — more does not absorb at once.', 'Work out your food intake first and supplement only the gap.'] },
    folate: { cs: ['Před otěhotněním a v prvním trimestru kupujte kyselinu listovou — má přímý důkaz na prevenci rozštěpu.', 'Metylfolát je v pořádku jako doplněk navíc, ne jako náhrada.', 'Prenatální doplněk by měl obsahovat aspoň 400 µg.'],
      en: ['Before conception and in the first trimester buy folic acid — it has the direct prevention evidence.', 'Methylfolate is fine as an addition, not a replacement.', 'A prenatal should contain at least 400 mcg.'] },
    creatine: { cs: ['Jen monohydrát. Všechno ostatní je dražší bez důkazu.', 'Hledejte značku Creapure nebo jiný doklad o čistotě.', 'Prášek je levnější než kapsle a chutnově neutrální.'],
      en: ['Monohydrate only. Everything else costs more without evidence.', 'Look for Creapure or another purity certification.', 'Powder is cheaper than capsules and tastes of nothing.'] },
    probiotics: { cs: ['Na obalu musí být konkrétní kmen (např. Lactobacillus rhamnosus GR-1), ne jen druh.', 'CFU jsou zaručené do konce expirace, ne při výrobě — tohle si ověřte.', 'Poševní zdraví řeší jiné kmeny než trávení.'],
      en: ['The label must name the exact strain (e.g. Lactobacillus rhamnosus GR-1), not just the species.', 'CFU should be guaranteed through end of shelf life, not at manufacture.', 'Vaginal health needs different strains than digestion.'] },
    collagen: { cs: ['Hydrolyzované peptidy, typ I a III na pleť, typ II na klouby.', 'Účinná dávka je 2,5–10 g denně — méně v „krásových" nápojích nestačí.', 'Vitamin C v kombinaci je funkční, ne ozdobný.'],
      en: ['Hydrolysed peptides: type I and III for skin, type II for joints.', 'The working dose is 2.5–10 g a day — beauty drinks with less do not reach it.', 'A vitamin C combination is functional, not decorative.'] },
    reishi: { cs: ['Musí být napsáno „extrakt z plodnice", ne mycelium na zrnu.', 'Hledejte obsah beta-glukanů nad 25 %, ne jen „polysacharidy".', 'Dvojitá extrakce (voda i alkohol) — u reishi bez ní přijdete o triterpeny.'],
      en: ['It must say "fruiting body extract", not mycelium on grain.', 'Look for beta-glucans above 25%, not just "polysaccharides".', 'Dual extraction (water and alcohol) — without it reishi loses its triterpenes.'] },
    coq10: { cs: ['Po čtyřicítce ubichinol, do té doby stačí ubichinon.', 'V olejové kapsli, ne v prášku — vstřebá se jinak mizivě.', 'Při statinech se dávka obvykle pohybuje výš, proberte ji s lékařem.'],
      en: ['Ubiquinol after 40; ubiquinone is fine before that.', 'In an oil capsule, not powder — otherwise absorption is negligible.', 'On statins the dose is usually higher; discuss it with your doctor.'] },
    b6: { cs: ['Forma P5P je aktivní a šetrnější k nervům.', 'Evropský strop je 12,5 mg denně — americké „PMS" produkty mívají 50–100 mg.', 'Zkontrolujte, kolik B6 už máte v multivitaminu.'],
      en: ['The P5P form is active and gentler on nerves.', 'The EU ceiling is 12.5 mg a day — American PMS products often carry 50–100 mg.', 'Check how much B6 your multivitamin already has.'] },
    selenium: { cs: ['Selenomethionin se vstřebává lépe než seleničitan.', 'Evropský strop je 255 µg denně — sečtěte i multivitamin a para ořechy.', 'Produkty „na štítnou žlázu" často kombinují selen z více zdrojů.'],
      en: ['Selenomethionine absorbs better than selenite.', 'The EU ceiling is 255 mcg a day — count your multivitamin and Brazil nuts too.', 'Thyroid support products often stack selenium from several sources.'] },
    inositol: { cs: ['Poměr 40:1 myo ku D-chiro je nejčastější, prášek vychází levněji než kapsle.', 'Denní dávka ve studiích je 2–4 g, což je několik kapslí — čtěte porci.', 'Kombinované PCOS produkty často obsahují i folát a chrom.'],
      en: ['A 40:1 myo to D-chiro ratio is standard; powder works out cheaper than capsules.', 'Study doses are 2–4 g a day, which is several capsules — read the serving size.', 'Combined PCOS products often add folate and chromium.'] },
    melatonin: { cs: ['Začněte na 0,5–1 mg. Studie pracují s 0,5–3 mg. Běžné 5mg tablety jsou nad tímto rozpětím a vyšší dávka neznamená rychlejší usnutí.', 'Klasická tableta na usnutí, prodloužené uvolňování na noční buzení.', 'V Česku je nad 2 mg na předpis — nižší dávky koupíte volně.'],
      en: ['Start at 0.5–1 mg. The usual 5 mg tablets are far more than most women need.', 'Immediate release for falling asleep, extended release for night waking.', 'Higher doses are prescription-only in much of Europe.'] },
    ashwagandha: { cs: ['Standardizovaný extrakt KSM-66 nebo Sensoril, ne mletý kořen.', 'KSM-66 je z kořene a spíš energizující, Sensoril i z listů a spíš tlumivý.', 'Vyhněte se, pokud berete léky na štítnou žlázu, bez konzultace.'],
      en: ['A standardised KSM-66 or Sensoril extract, not powdered root.', 'KSM-66 is root-only and more energising; Sensoril includes leaf and is more sedating.', 'Avoid without advice if you take thyroid medication.'] }
  };

  function buyBlock(item) {
    const b = BUY[item.id];
    if (!b) return '';
    return '<details class="sheet-sec buy"><summary class="sec-head">' + t().buyLabel + '</summary>' +
      '<ul class="buy-list">' + b[lang].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></details>';
  }

  /* what it actually does in the body, and why that matters for women */
  const WHAT = {
    'vitamin-d3': {
      cs: 'Není to vlastně vitamin, ale hormon — tělo si ho vyrábí z cholesterolu, když na kůži dopadne UVB záření. Bez něj vstřebáte jen 10–15 % vápníku z jídla místo 30–40 %. Receptory pro vitamin D má skoro každá buňka v těle, včetně vaječníků a imunitních buněk, což vysvětluje, proč se při nízké hladině hlásí únava, časté infekce i zhoršená nálada. Od října do března je v našich zeměpisných šířkách slunce příliš nízko na to, aby kůže cokoli vyrobila.',
      en: 'It is not really a vitamin but a hormone — your skin makes it from cholesterol when UVB hits it. Without it you absorb only 10–15% of dietary calcium instead of 30–40%. Almost every cell has vitamin D receptors, including ovaries and immune cells, which is why low levels show up as fatigue, frequent infections and low mood. From October to March the sun sits too low here for skin to make any.' },
    magnesium: {
      cs: 'Podílí se na více než 300 enzymatických reakcích — od tvorby energie po uvolnění svalu. Právě uvolnění je klíč: vápník sval stahuje, hořčík ho pouští. Proto se nedostatek projevuje křečemi, ztuhlou čelistí, bušením srdce i tím, že v noci nejde vypnout hlava. Estrogen ovlivňuje hladinu hořčíku v průběhu cyklu, takže před menstruací bývá nejníž — odtud chuť na čokoládu, která je jeho dobrým zdrojem.',
      en: 'It takes part in over 300 enzyme reactions, from making energy to relaxing muscle. Relaxation is the key part: calcium contracts a muscle, magnesium releases it. That is why shortage shows up as cramps, a clenched jaw, palpitations and a mind that will not switch off at night. Estrogen shifts magnesium across the cycle, so it dips lowest before your period — which is where the chocolate craving comes from.' },
    iron: {
      cs: 'Tvoří jádro hemoglobinu, který rozváží kyslík do každé buňky. Když ho ubývá, tělo šetří — nejdřív na energii, soustředění a teplotě rukou. Menstruující žena ztrácí každý cyklus 30–40 ml krve a s ní 15–30 mg železa; při silném krvácení i několikanásobek. Zásoby se měří ferritinem, ne hemoglobinem: hemoglobin klesá až jako poslední, kdy jsou sklady dávno prázdné. Proto můžete být vyčerpaná s „normálním krevním obrazem".',
      en: 'It forms the core of haemoglobin, which carries oxygen to every cell. As it drops, the body rations — first on energy, focus and warm hands. A menstruating woman loses 30–40 ml of blood each cycle and 15–30 mg of iron with it, several times that with heavy bleeding. Stores are measured by ferritin, not haemoglobin: haemoglobin falls last, when the warehouse is long empty. That is how you can be exhausted with "normal blood work".' },
    'omega-3': {
      cs: 'EPA a DHA se zabudovávají přímo do membrán buněk a mění jejich pružnost — nejvíc v mozku, sítnici a srdci. Z EPA tělo vyrábí signální látky, které zánět tlumí, zatímco z omega-6 ty, které ho spouštějí. Poměr v jídelníčku tak doslova ladí, jak moc je tělo zanícené. V těhotenství si plod bere DHA z maminčiných zásob bez ohledu na to, kolik jich má — proto se po porodu tak často objevuje mlha v hlavě.',
      en: 'EPA and DHA build directly into cell membranes and change their flexibility — most of all in brain, retina and heart. From EPA the body makes signals that damp inflammation down; from omega-6, signals that switch it on. The dietary ratio literally tunes how inflamed you run. In pregnancy the baby takes DHA from your stores regardless of how much you have, which is part of why postpartum brain fog is so common.' },
    b12: {
      cs: 'Potřebný pro tvorbu červených krvinek a pro myelin — izolační vrstvu kolem nervů. Bez něj nervový signál doslova protéká, což se hlásí brněním rukou a nohou, výpadky paměti nebo nejistou chůzí. Vstřebává se jen s vnitřním faktorem ze žaludku, kterého s věkem a při lécích na pálení žáhy ubývá. Rostliny ho neobsahují vůbec — to, co je v řasách a kvasnicích, je většinou neaktivní analog, který se tváří jako B12, ale nefunguje.',
      en: 'Needed to build red blood cells and myelin, the insulating sheath around nerves. Without it the nerve signal literally leaks, which shows as tingling hands and feet, memory gaps or an unsteady walk. It absorbs only with intrinsic factor from the stomach, which declines with age and with acid-reducing medication. Plants contain none — what sits in algae and yeast is mostly an inactive analogue that mimics B12 without working.' },
    protein: {
      cs: 'Dodává aminokyseliny, ze kterých tělo staví svaly, kolagen, enzymy, protilátky i hormony. Zásobárnu bílkovin nemáme — co nepřijde v jídle, vezme si tělo ze svalu. Po čtyřicítce klesá citlivost svalu na aminokyseliny, takže stejná porce spustí menší stavbu než ve dvaceti; proto potřeba stoupá, ne klesá. Svalová hmota navíc funguje jako metabolický orgán a hlavní sklad glukózy — čím víc svalu, tím stabilnější cukr a hormonální rovnováha.',
      en: 'It supplies the amino acids your body builds muscle, collagen, enzymes, antibodies and hormones from. There is no protein store — whatever food does not supply, the body takes from muscle. After 40 muscle becomes less sensitive to amino acids, so the same portion triggers less building than at 20; the requirement rises rather than falls. Muscle also acts as a metabolic organ and your main glucose store, so more of it means steadier blood sugar and hormones.' },
    folate: {
      cs: 'Řídí dělení buněk a kopírování DNA — proto ho potřebuje každá rychle rostoucí tkáň. Neurální trubice, ze které vznikne mozek a mícha, se uzavírá mezi 21. a 28. dnem těhotenství, tedy ve chvíli, kdy většina žen o těhotenství ještě neví. Právě proto se doporučuje užívat ho už před početím, ne až po pozitivním testu.',
      en: 'It runs cell division and DNA copying, so every fast-growing tissue needs it. The neural tube that becomes brain and spinal cord closes between days 21 and 28 of pregnancy — before most women know they are pregnant. That is exactly why it is advised before conception rather than after a positive test.' },
    creatine: {
      cs: 'Funguje jako rychlá baterie: drží ve svalu fosfát, který během vteřin obnoví ATP při maximálním úsilí. Ženy mají přirozeně o 70–80 % nižší zásoby než muži a z jídla jich doplní míň, protože jedí méně masa — proto na doplnění reagují často výrazněji. Kreatin využívá i mozek, a zájem o něj v přechodu roste právě kvůli mozkové mlze a nevyspání.',
      en: 'It works like a fast battery: it holds a phosphate in muscle that regenerates ATP within seconds of maximum effort. Women have naturally 70–80% smaller stores than men and top up less from food because they eat less meat — which is why they often respond more noticeably. The brain uses creatine too, which is why interest has grown around menopausal brain fog and poor sleep.' },
    calcium: {
      cs: 'Pouhé 1 % vápníku v těle koluje v krvi a řídí stahy svalů, srážení krve a přenos nervových vzruchů — a tuhle hladinu tělo brání za každou cenu. Když ho v jídle není dost, vezme si ho z kostí, které fungují jako banka. Kosti se budují do zhruba třiceti let, pak se už jen udržují. Po menopauze estrogen přestane brzdit buňky, které kost rozebírají, a odbourávání začne převažovat nad stavbou.',
      en: 'Just 1% of your calcium circulates in blood, running muscle contraction, clotting and nerve signals — and the body defends that level at any cost. When food falls short it withdraws from bone, which works as the bank. Bone is built until about 30, then only maintained. After menopause estrogen stops restraining the cells that break bone down, and demolition starts outpacing construction.' },
    'vitamin-c': {
      cs: 'Bez něj nelze vyrobit kolagen — je kofaktorem enzymu, který mu dává pevnost. Proto se u námořníků s kurdějemi rozpadaly dásně a rány se přestaly hojit. Zároveň mění železo z rostlin do formy, kterou střevo umí přijmout, a to až několikanásobně. Je ve vodě rozpustný a tělo si ho neukládá, takže rozhoduje pravidelnost, ne velikost dávky.',
      en: 'Collagen cannot be made without it — it is the cofactor for the enzyme that gives collagen its strength. That is why sailors with scurvy lost their gums and stopped healing. It also converts plant iron into the form the gut can take up, often several times over. It is water-soluble and not stored, so regularity beats dose size.' },
    zinc: {
      cs: 'Je součástí více než 300 enzymů a takzvaných zinkových prstů — bílkovin, které se navazují na DNA a rozhodují, které geny se přečtou. Proto ho nejvíc potřebují tkáně, které se rychle obnovují: kůže, sliznice, imunitní buňky a vajíčka. V pleti tlumí mazové žlázy a působí protizánětlivě, což je důvod, proč se objevuje v léčbě akné. Podílí se i na uvolnění vajíčka při ovulaci a na dozrávání folikulu.',
      en: 'It sits in over 300 enzymes and in zinc fingers — proteins that bind DNA and decide which genes get read. So the tissues that renew fastest need it most: skin, mucous membranes, immune cells and eggs. In skin it calms sebaceous glands and acts anti-inflammatory, which is why it appears in acne treatment. It also takes part in releasing the egg at ovulation and in follicle maturation.' },
    b6: {
      cs: 'V aktivní formě P5P je kofaktorem při výrobě serotoninu, dopaminu a GABA — tří látek, které řídí náladu, chuť k jídlu a schopnost se zklidnit. Podílí se i na odbourávání estrogenu v játrech, což je nejčastěji uváděný důvod, proč se zkoumá u PMS. Zároveň pomáhá tvořit hem, takže spolupracuje se železem.',
      en: 'In its active P5P form it is the cofactor for making serotonin, dopamine and GABA — the three that run mood, appetite and the ability to settle. It also takes part in clearing estrogen in the liver, the most commonly cited reason it is studied in PMS. It helps build haem too, so it works alongside iron.' },
    iodine: {
      cs: 'Je fyzickou součástí hormonů štítné žlázy — atomy jódu se do nich doslova zabudují, a podle jejich počtu vzniká T3 nebo T4. Tyhle hormony určují rychlost metabolismu každé buňky, tedy i to, jak je vám teplo, jak rychle myslíte a jak vypadají vlasy. V těhotenství potřeba stoupá skoro o polovinu, protože plod si vlastní štítnou žlázu vytvoří až kolem 12. týdne a do té doby žije z maminčiných hormonů.',
      en: 'It is physically part of thyroid hormone — iodine atoms build into the molecule, and their number makes it T3 or T4. Those hormones set the metabolic speed of every cell, including how warm you feel, how quickly you think and how your hair behaves. In pregnancy the need rises by nearly half, because the baby only forms its own thyroid around week 12 and lives on yours until then.' },
    choline: {
      cs: 'Je stavebním kamenem acetylcholinu, přenašeče pro paměť a pozornost, a fosfatidylcholinu, ze kterého jsou membrány všech buněk. V těhotenství se z něj staví hipokampus — oblast mozku pro paměť. Tělo si ho umí vyrobit jen málo a schopnost tvorby zvyšuje estrogen, takže po menopauze potřeba z jídla stoupá.',
      en: 'It is the building block of acetylcholine, the messenger for memory and attention, and of phosphatidylcholine, which forms every cell membrane. In pregnancy it builds the hippocampus, the brain\'s memory region. The body makes only a little, and estrogen raises that capacity — so the dietary need rises after menopause.' },
    k2: {
      cs: 'Aktivuje dvě bílkoviny: osteokalcin, který vápník ukotví v kosti, a MGP, který ho naopak drží mimo stěny cév. Bez K2 se vápník vstřebá, ale nikdo mu neřekne, kam má jít. Právě proto se dnes doporučuje k vitaminu D a vápníku — samotné zvyšování vápníku bez K2 posouvá riziko z kostí do tepen.',
      en: 'It activates two proteins: osteocalcin, which anchors calcium into bone, and MGP, which keeps it out of artery walls. Without K2 calcium is absorbed but nobody tells it where to go. That is why it is now paired with vitamin D and calcium — raising calcium without K2 shifts the risk from bones to arteries.' },
    collagen: {
      cs: 'Tvoří asi 30 % všech bílkovin v těle a drží pohromadě kůži, šlachy, chrupavku i kosti. Hydrolyzované peptidy se ve střevě rozloží na aminokyseliny a krátké fragmenty; právě ty fragmenty podle studií signalizují buňkám kůže, aby zvýšily vlastní produkci. Ženy ztrácejí až 30 % kožního kolagenu v prvních pěti letech po menopauze, protože jeho tvorbu řídil estrogen.',
      en: 'It makes up about 30% of all body protein and holds together skin, tendons, cartilage and bone. Hydrolysed peptides break down in the gut into amino acids and short fragments; studies suggest those fragments signal skin cells to raise their own production. Women lose up to 30% of skin collagen in the first five years after menopause, because estrogen was driving its production.' },
    probiotics: {
      cs: 'Bakterie ve střevě vyrábějí mastné kyseliny, které živí buňky střevní stěny, a podílejí se na tvorbě serotoninu — asi 90 % ho vzniká právě tady. Ve střevě také sídlí enzym beta-glukuronidáza, který umí „recyklovat" estrogen zpět do oběhu; tomuhle souboru bakterií se říká estrobolom a je jedním z mostů mezi trávením a hormony. Poševní mikrobiom je oddělený ekosystém, kde vládnou laktobacily udržující kyselé pH.',
      en: 'Gut bacteria make fatty acids that feed the cells of the gut wall, and take part in producing serotonin — about 90% of it is made there. The gut also hosts beta-glucuronidase, an enzyme that can recycle estrogen back into circulation; that set of bacteria is called the estrobolome and is one bridge between digestion and hormones. The vaginal microbiome is a separate ecosystem run by lactobacilli that keep pH acidic.' },
    coq10: {
      cs: 'Sedí uvnitř mitochondrií a přenáší elektrony v posledním kroku výroby energie — bez něj se ATP prostě nevyrobí. Nejvíc ho mají orgány s nejvyšší spotřebou energie: srdce, játra a vajíčka. Vajíčko je energeticky nejnáročnější buňka v těle a jeho mitochondrie stárnou spolu s námi, což je důvod, proč se CoQ10 zkoumá u snížené ovariální rezervy. Statiny jeho tvorbu blokují jako vedlejší efekt.',
      en: 'It sits inside mitochondria and carries electrons in the final step of making energy — without it no ATP gets made. The organs with the highest energy demand hold the most: heart, liver and eggs. An egg is the most energy-hungry cell in the body and its mitochondria age with you, which is why CoQ10 is studied in diminished ovarian reserve. Statins block its production as a side effect.' },
    selenium: {
      cs: 'Štítná žláza má nejvyšší koncentraci selenu ze všech orgánů. Potřebuje ho enzym, který mění zásobní T4 na aktivní T3, a druhý, který žlázu chrání před peroxidem vodíku vznikajícím při tvorbě hormonů. Proto se při autoimunitním zánětu sleduje právě selen. Rozdíl mezi potřebnou a toxickou dávkou je ale menší než u většiny minerálů.',
      en: 'The thyroid holds the highest selenium concentration of any organ. It is needed by the enzyme that converts storage T4 into active T3, and by another that shields the gland from the hydrogen peroxide made during hormone production. That is why selenium is watched in autoimmune thyroiditis. The gap between the needed and the toxic dose is narrower than for most minerals.' },
    inositol: {
      cs: 'Chová se jako druhý posel — látka, která uvnitř buňky předá zprávu poté, co se inzulin naváže na její povrch. U PCOS bývá tenhle přenos porušený, takže vaječník dostává signál „je tu hodně inzulinu" a odpovídá tvorbou androgenů. Doplnění inositolu má přenos zlepšit, a tím snížit androgeny a obnovit ovulaci. Myo-forma převažuje ve vaječníku, D-chiro v játrech a svalech.',
      en: 'It acts as a second messenger — the molecule that carries the message inside the cell once insulin binds outside. In PCOS that relay is often faulty, so the ovary hears "lots of insulin" and answers by making androgens. Supplementing is meant to improve the relay, lowering androgens and restoring ovulation. The myo form dominates in the ovary, D-chiro in liver and muscle.' },
    'l-theanine': {
      cs: 'Zvyšuje aktivitu alfa vln v mozku — stejný stav, jaký přichází při meditaci nebo těsně před usnutím. Mírně zvedá GABA a dopamin, ale nevyvolává útlum, takže zklidní, aniž by zpomalila myšlení. S kofeinem se doplňují: kofein přidá bdělost, theanin odebere nervozitu a bušení srdce.',
      en: 'It raises alpha wave activity in the brain — the same state that arrives in meditation or just before sleep. It nudges GABA and dopamine up without sedating, so it calms without slowing your thinking. With caffeine the two complement each other: caffeine adds alertness, theanine removes the jitter and racing heart.' },
    melatonin: {
      cs: 'Není to uspávadlo, ale časový signál — šišinka ho vyplaví, jakmile ubude modré světlo, a tělo podle něj pozná, že je noc. Po padesátce ho vyrábíme podstatně méně, a k tomu přispívá i to, že návaly a noční pocení spánek přerušují. Mikrodávka 0,3 mg odpovídá přirozené hladině lépe než běžné 5mg tablety; vyšší dávky posouvají vnitřní hodiny víc, než je potřeba.',
      en: 'It is not a sedative but a timing signal — the pineal gland releases it once blue light fades, and the body reads it as night. Production drops substantially after 50, and flashes and night sweats fragment sleep on top of that. A 0.3 mg microdose matches natural levels better than the usual 5 mg tablets; higher doses shift the body clock further than intended.' },
    electrolytes: {
      cs: 'Sodík, draslík a hořčík nesou elektrický náboj a bez nich neproběhne jediný nervový vzruch ani stah svalu. Potem odchází hlavně sodík — u některých žen 200 mg na litr, u jiných přes 1 500 mg. Pití samotné vody při velkých ztrátách zředí sodík v krvi, což se projeví slabostí a bolestí hlavy dřív než žízní. Potřeba stoupá také ve druhé polovině cyklu, kdy progesteron mírně zvyšuje ztráty sodíku.',
      en: 'Sodium, potassium and magnesium carry electrical charge; without them no nerve fires and no muscle contracts. Sweat takes mainly sodium — 200 mg per litre in some women, over 1,500 mg in others. Drinking plain water through big losses dilutes blood sodium, which shows as weakness and headache before thirst. The need also rises in the second half of the cycle, when progesterone slightly increases sodium loss.' },
    'vitamin-a': {
      cs: 'Řídí, jak se buňky specializují — proto se retinoidy používají na akné i na stárnutí pleti. Je nezbytný pro rodopsin, pigment sítnice, který umožňuje vidět za šera, a pro zdravé sliznice dýchacích cest. Stejná schopnost řídit vývoj buněk ale znamená, že nadbytek v těhotenství naruší vývoj plodu. Beta-karoten z rostlin je bezpečný, protože si ho tělo přeměňuje jen podle potřeby.',
      en: 'It directs how cells specialise, which is why retinoids are used for acne and for skin ageing. It is essential for rhodopsin, the retinal pigment behind dim-light vision, and for healthy airway linings. That same power over cell development means excess in pregnancy disrupts fetal development. Beta-carotene from plants is safe because the body converts only what it needs.' },
    nac: {
      cs: 'Dodává cystein, aminokyselinu, která v těle nejvíc chybí při výrobě glutathionu — hlavního antioxidantu, s nímž játra odbourávají cizorodé látky a hormony. V nemocnici se NAC používá jako protijed při otravě paracetamolem právě proto, že glutathion doplňuje během hodin. U PCOS se zkoumá kvůli oxidačnímu stresu ve folikulu a kvůli citlivosti na inzulin.',
      en: 'It supplies cysteine, the amino acid most often limiting the production of glutathione — the master antioxidant the liver uses to clear foreign compounds and hormones. Hospitals use NAC as the antidote in paracetamol poisoning precisely because it restores glutathione within hours. In PCOS it is studied for oxidative stress inside the follicle and for insulin sensitivity.' },
    glycine: {
      cs: 'Nejmenší aminokyselina, která zároveň funguje jako tlumivý neuropřenašeč v mozkovém kmeni. Před spaním rozšíří cévy v dlaních a chodidlech, tělo tím odvede teplo a jádrová teplota klesne — a právě pokles teploty je signál, po kterém přichází spánek. Zároveň tvoří třetinu kolagenu, takže spojuje spánek a pleť do jedné molekuly.',
      en: 'The smallest amino acid, which also acts as an inhibitory neurotransmitter in the brainstem. Before bed it widens blood vessels in palms and feet so the body sheds heat and core temperature falls — and that fall is the signal sleep follows. It also makes up a third of collagen, tying sleep and skin to a single molecule.' },
    taurine: {
      cs: 'Stabilizuje membrány buněk a reguluje, kolik vápníku se dostane dovnitř — což je zásadní hlavně v srdci a nervech. Podílí se i na tvorbě žlučových kyselin, takže pomáhá trávit tuky a vstřebávat vitaminy A, D, E a K. Hladina v těle klesá s věkem zhruba na třetinu a právě to vzbudilo zájem výzkumu stárnutí.',
      en: 'It stabilises cell membranes and regulates how much calcium enters — critical in heart and nerve tissue. It also helps make bile acids, so it aids fat digestion and the uptake of vitamins A, D, E and K. Body levels fall to roughly a third with age, which is what drew ageing research to it.' },
    ala: {
      cs: 'Jediný antioxidant, který je rozpustný ve vodě i v tuku, takže funguje uvnitř buňky i v její membráně. Navíc umí „dobít" už spotřebované vitaminy C a E zpátky do aktivní formy. V mitochondriích slouží jako kofaktor enzymů, které mění cukr na energii — proto se zkoumá u inzulinové rezistence a nervových potíží u diabetu.',
      en: 'The one antioxidant soluble in both water and fat, so it works inside the cell and within its membrane. It can also recharge spent vitamins C and E back into active form. Inside mitochondria it is a cofactor for the enzymes converting sugar into energy, which is why it is studied in insulin resistance and diabetic nerve problems.' },
    pqq: {
      cs: 'Zatímco většina látek mitochondrie chrání nebo pohání, PQQ jako jediná spouští jejich množení — aktivuje signální dráhu PGC-1α, která dá buňce pokyn postavit nové mitochondrie. Víc mitochondrií znamená vyšší kapacitu vyrábět energii, což je zajímavé hlavně tam, kde jí ubývá: v mozku, srdci a svalech.',
      en: 'Where most compounds protect or fuel mitochondria, PQQ is the one that triggers making more — it activates the PGC-1α pathway that tells a cell to build new ones. More mitochondria means more capacity to produce energy, which matters most where that capacity is fading: brain, heart and muscle.' },
    nad: {
      cs: 'NAD+ je koenzym, bez kterého neproběhne přenos energie ze živin na ATP — a zároveň palivo pro sirtuiny, bílkoviny opravující DNA. Jeho hladina klesá zhruba o polovinu mezi dvacítkou a padesátkou. NMN i NR jsou meziprodukty, ze kterých si ho buňka poskládá. Že hladina v krvi po doplnění stoupne, je jisté; co z toho tělo získá, zatím ne.',
      en: 'NAD+ is the coenzyme without which energy cannot pass from nutrients to ATP — and the fuel for sirtuins, the proteins that repair DNA. Levels fall by roughly half between 20 and 50. NMN and NR are intermediates the cell reassembles into it. That blood levels rise after supplementing is certain; what the body gains from that is not.' },
    berberine: {
      cs: 'Aktivuje AMPK, buněčný „spínač hladu", který tělo normálně zapne při cvičení nebo půstu — a ten zvýší příjem glukózy do buněk bez inzulinu. Mění také složení střevních bakterií, což je druhý mechanismus, jak snižuje cukr. Vstřebává se špatně, a právě proto působí silně ve střevě a hodně ovlivňuje jaterní enzym CYP3A4, přes který se odbourává řada léků.',
      en: 'It activates AMPK, the cellular hunger switch the body normally flips during exercise or fasting, which raises glucose uptake into cells without insulin. It also reshapes gut bacteria, a second route by which it lowers sugar. It absorbs poorly, which is exactly why it acts strongly in the gut and heavily affects the liver enzyme CYP3A4 that clears many medicines.' },
    biotin: {
      cs: 'Je kofaktorem enzymů, které skládají mastné kyseliny — a právě z nich jsou keratinové buňky vlasu a nehtu. Skutečný nedostatek je u zdravé ženy vzácný, protože ho vyrábějí i střevní bakterie. Objevuje se spíš v těhotenství, při dlouhodobých antibiotikách nebo při konzumaci syrových bílků, které biotin váží. Mega dávky v „hair" produktech jsou stonásobky potřeby a zkreslují krevní testy.',
      en: 'It is the cofactor for enzymes that assemble fatty acids — the very material of keratin cells in hair and nail. True deficiency is rare in a healthy woman because gut bacteria make some. It appears more in pregnancy, on long antibiotic courses, or with raw egg whites, which bind biotin. The mega doses in hair products are a hundredfold the requirement and skew blood tests.' },
    cranberry: {
      cs: 'Nejde o okyselení moči, jak se dlouho tradovalo. Proanthokyanidiny typu A obalí bakterie E. coli tak, že se nedokážou přichytit na stěnu močového měchýře, a odejdou močí dřív, než stihnou vyvolat zánět. Proto funguje jako prevence, ale na už probíhající infekci nemá co zabrat — bakterie jsou tou dobou přichycené a namnožené.',
      en: 'It is not about acidifying urine, as was long believed. Type-A proanthocyanidins coat E. coli so they cannot grip the bladder wall, and they leave in urine before an infection takes hold. That is why it works as prevention but has nothing to act on in an active infection, when bacteria are already attached and multiplying.' }
  };

  const whatText = (item) => (WHAT[item.id] ? WHAT[item.id][lang] : item[lang].blurb);

  /* split prose into separate points — Czech ordinals like "21. dnem" must stay intact */
  function sentences(text) {
    const out = [];
    let buf = '';
    for (let i = 0; i < text.length; i++) {
      buf += text[i];
      if (text[i] === '.' || text[i] === '!' || text[i] === '?') {
        const before = text[i - 1] || '';
        const after = text[i + 1] || '';
        const next = text[i + 2] || '';
        const digitBefore = before >= '0' && before <= '9';
        const breaks = after === ' ' && next === next.toUpperCase() && next !== next.toLowerCase();
        if (breaks && !digitBefore) { out.push(buf.trim()); buf = ''; i++; }
      }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }

  function whatList(item) {
    const parts = sentences(whatText(item));
    if (parts.length < 2) return '<p class="body">' + whatText(item) + '</p>';
    return '<div class="what-list">' + parts.map(function (s) {
      return '<div class="what-point"><span class="wp-dot"></span><p>' + s + '</p></div>';
    }).join('') + '</div>';
  }

  /* plain-language keywords: what it actually helps with */
  const HELPS = {
    'lions-mane': { cs: ['paměť', 'nervy', 'soustředění'], en: ['memory', 'nerves', 'focus'] },
    cordyceps: { cs: ['výdrž', 'dech', 'energie'], en: ['endurance', 'breathing', 'energy'] },
    tremella: { cs: ['pleť', 'hydratace', 'vlasy'], en: ['skin', 'hydration', 'hair'] },
    chaga: { cs: ['imunita', 'záněty', 'antioxidanty'], en: ['immunity', 'inflammation', 'antioxidants'] },
    'turkey-tail': { cs: ['imunita', 'střeva', 'rekonvalescence'], en: ['immunity', 'gut', 'convalescence'] },
    shiitake: { cs: ['imunita', 'cholesterol', 'střeva'], en: ['immunity', 'cholesterol', 'gut'] },
    maitake: { cs: ['imunita', 'krevní cukr', 'hormony'], en: ['immunity', 'blood sugar', 'hormones'] },
    poria: { cs: ['spánek', 'otoky', 'trávení'], en: ['sleep', 'swelling', 'digestion'] },
    rhodiola: { cs: ['vyčerpání', 'soustředění', 'výkon'], en: ['burnout', 'focus', 'performance'] },
    maca: { cs: ['libido', 'nálada', 'energie'], en: ['libido', 'mood', 'energy'] },
    shatavari: { cs: ['hormony', 'laktace', 'suchost'], en: ['hormones', 'lactation', 'dryness'] },
    vitex: { cs: ['PMS', 'cyklus', 'prsa'], en: ['PMS', 'cycle', 'breast tenderness'] },
    'black-cohosh': { cs: ['návaly', 'menopauza', 'spánek'], en: ['hot flashes', 'menopause', 'sleep'] },
    sage: { cs: ['pocení', 'návaly', 'noční pocení'], en: ['sweating', 'hot flashes', 'night sweats'] },
    epo: { cs: ['citlivá prsa', 'PMS', 'pleť'], en: ['breast tenderness', 'PMS', 'skin'] },
    'red-clover': { cs: ['návaly', 'menopauza', 'kosti'], en: ['hot flashes', 'menopause', 'bone'] },
    berberine: { cs: ['krevní cukr', 'PCOS', 'inzulin'], en: ['blood sugar', 'PCOS', 'insulin'] },
    ginger: { cs: ['nevolnost', 'křeče', 'trávení'], en: ['nausea', 'cramps', 'digestion'] },
    saffron: { cs: ['nálada', 'PMS', 'chuť k jídlu'], en: ['mood', 'PMS', 'appetite'] },
    amalaki: { cs: ['pleť', 'imunita', 'antioxidanty'], en: ['skin', 'immunity', 'antioxidants'] },
    eleuthero: { cs: ['výdrž', 'regenerace', 'imunita'], en: ['endurance', 'recovery', 'immunity'] },
    ginseng: { cs: ['energie', 'soustředění', 'imunita'], en: ['energy', 'focus', 'immunity'] },
    tulsi: { cs: ['stres', 'úzkost', 'spánek'], en: ['stress', 'anxiety', 'sleep'] },
    licorice: { cs: ['žaludek', 'vyčerpání', 'sliznice'], en: ['stomach', 'depletion', 'mucous membranes'] },
    schisandra: { cs: ['játra', 'pozornost', 'pleť'], en: ['liver', 'attention', 'skin'] },
    shilajit: { cs: ['únava', 'mitochondrie', 'minerály'], en: ['fatigue', 'mitochondria', 'minerals'] },
    'he-shou-wu': { cs: ['vlasy', 'dlouhověkost', 'krev'], en: ['hair', 'longevity', 'blood'] },
    guduchi: { cs: ['imunita', 'játra', 'záněty'], en: ['immunity', 'liver', 'inflammation'] },
    astragalus: { cs: ['imunita', 'srdce', 'energie'], en: ['immunity', 'heart', 'energy'] },
    mucuna: { cs: ['nálada', 'motivace', 'dopamin'], en: ['mood', 'motivation', 'dopamine'] },
    jiaogulan: { cs: ['oběh', 'metabolismus', 'výkon'], en: ['circulation', 'metabolism', 'performance'] },
    'vitamin-d3': { cs: ['imunita', 'kosti', 'nálada', 'zimní měsíce'], en: ['immunity', 'bones', 'mood', 'winter'] },
    magnesium: { cs: ['křeče', 'spánek', 'PMS', 'migréna'], en: ['cramps', 'sleep', 'PMS', 'migraine'] },
    iron: { cs: ['únava', 'silná menstruace', 'anémie'], en: ['fatigue', 'heavy periods', 'anaemia'] },
    'omega-3': { cs: ['srdce', 'mozek', 'záněty', 'pleť'], en: ['heart', 'brain', 'inflammation', 'skin'] },
    b12: { cs: ['energie', 'nervy', 'paměť'], en: ['energy', 'nerves', 'memory'] },
    protein: { cs: ['svaly', 'sytost', 'vlasy'], en: ['muscle', 'satiety', 'hair'] },
    folate: { cs: ['početí', 'těhotenství', 'vývoj plodu'], en: ['conception', 'pregnancy', 'fetal development'] },
    creatine: { cs: ['síla', 'výkon', 'mozek'], en: ['strength', 'performance', 'brain'] },
    calcium: { cs: ['kosti', 'zuby', 'svaly'], en: ['bones', 'teeth', 'muscle'] },
    'vitamin-c': { cs: ['imunita', 'kolagen', 'vstřebávání železa'], en: ['immunity', 'collagen', 'iron uptake'] },
    zinc: { cs: ['imunita', 'akné', 'hojení'], en: ['immunity', 'acne', 'healing'] },
    b6: { cs: ['PMS', 'nálada', 'nevolnost'], en: ['PMS', 'mood', 'nausea'] },
    iodine: { cs: ['štítná žláza', 'těhotenství'], en: ['thyroid', 'pregnancy'] },
    choline: { cs: ['mozek miminka', 'paměť'], en: ['baby brain', 'memory'] },
    k2: { cs: ['kosti', 'cévy'], en: ['bones', 'arteries'] },
    collagen: { cs: ['pleť', 'klouby', 'vlasy'], en: ['skin', 'joints', 'hair'] },
    biotin: { cs: ['vlasy', 'nehty'], en: ['hair', 'nails'] },
    probiotics: { cs: ['trávení', 'imunita', 'mikrobiom'], en: ['digestion', 'immunity', 'microbiome'] },
    coq10: { cs: ['energie', 'srdce', 'plodnost'], en: ['energy', 'heart', 'fertility'] },
    selenium: { cs: ['štítná žláza', 'antioxidace'], en: ['thyroid', 'antioxidant'] },
    inositol: { cs: ['PCOS', 'ovulace', 'inzulin'], en: ['PCOS', 'ovulation', 'insulin'] },
    'l-theanine': { cs: ['klid', 'soustředění'], en: ['calm', 'focus'] },
    melatonin: { cs: ['usínání', 'jet lag'], en: ['falling asleep', 'jet lag'] },
    electrolytes: { cs: ['křeče', 'výkon', 'hydratace'], en: ['cramps', 'performance', 'hydration'] },
    ginger: { cs: ['menstruační bolest', 'nevolnost'], en: ['period pain', 'nausea'] },
    saffron: { cs: ['PMS', 'nálada'], en: ['PMS', 'mood'] },
    nac: { cs: ['PCOS', 'antioxidace', 'játra'], en: ['PCOS', 'antioxidant', 'liver'] },
    cranberry: { cs: ['močové cesty', 'prevence'], en: ['urinary tract', 'prevention'] },
    'd-mannose': { cs: ['močové cesty', 'nepotvrzeno'], en: ['urinary tract', 'unconfirmed'] },
    'vitamin-a': { cs: ['zrak', 'pleť', 'imunita'], en: ['vision', 'skin', 'immunity'] },
    ashwagandha: { cs: ['stres', 'spánek', 'kortizol'], en: ['stress', 'sleep', 'cortisol'] },
    rhodiola: { cs: ['vyčerpání', 'výkon pod tlakem'], en: ['burnout', 'focus under pressure'] },
    maca: { cs: ['energie', 'libido', 'přechod'], en: ['energy', 'libido', 'menopause'] },
    vitex: { cs: ['PMS', 'nepravidelný cyklus'], en: ['PMS', 'irregular cycle'] },
    'black-cohosh': { cs: ['návaly', 'noční pocení'], en: ['hot flashes', 'night sweats'] },
    sage: { cs: ['pocení', 'návaly'], en: ['sweating', 'flashes'] },
    epo: { cs: ['citlivá prsa', 'návaly'], en: ['breast tenderness', 'flashes'] },
    'red-clover': { cs: ['návaly', 'fytoestrogeny'], en: ['flashes', 'phytoestrogens'] },
    shatavari: { cs: ['hormonální rovnováha', 'laktace'], en: ['hormone balance', 'lactation'] },
    reishi: { cs: ['spánek', 'stres', 'imunita'], en: ['sleep', 'stress', 'immunity'] },
    chaga: { cs: ['antioxidace', 'imunita', 'pleť'], en: ['antioxidant', 'immunity', 'skin'] },
    'turkey-tail': { cs: ['imunita', 'střevo', 'prebiotikum'], en: ['immunity', 'gut', 'prebiotic'] },
    shiitake: { cs: ['imunita', 'cholesterol'], en: ['immunity', 'cholesterol'] },
    maitake: { cs: ['imunita', 'krevní cukr', 'PCOS'], en: ['immunity', 'blood sugar', 'PCOS'] },
    poria: { cs: ['klid', 'trávení', 'otoky'], en: ['calm', 'digestion', 'water retention'] },
    'lions-mane': { cs: ['paměť', 'soustředění', 'nervy'], en: ['memory', 'focus', 'nerves'] },
    cordyceps: { cs: ['výdrž', 'kyslík', 'energie'], en: ['stamina', 'oxygen', 'energy'] },
    tremella: { cs: ['hydratace pleti', 'vrásky'], en: ['skin hydration', 'fine lines'] },
    nad: { cs: ['buněčná energie', 'stárnutí'], en: ['cell energy', 'ageing'] },
    pqq: { cs: ['nové mitochondrie', 'únava'], en: ['new mitochondria', 'fatigue'] },
    ala: { cs: ['inzulin', 'nervy', 'antioxidace'], en: ['insulin', 'nerves', 'antioxidant'] },
    glycine: { cs: ['usínání', 'kolagen', 'klid'], en: ['sleep onset', 'collagen', 'calm'] },
    taurine: { cs: ['srdce', 'tlak', 'regenerace'], en: ['heart', 'blood pressure', 'recovery'] },
    berberine: { cs: ['krevní cukr', 'PCOS', 'inzulin'], en: ['blood sugar', 'PCOS', 'insulin'] }
  };

  const helpsRow = (item, cls) => {
    const h = HELPS[item.id];
    if (!h) return '';
    return '<span class="' + (cls || 'helps') + '">' +
      h[lang].map(k => '<span class="hk">' + k + '</span>').join('') + '</span>';
  };

  /* what each one works best alongside */
  const PAIR = {
    amalaki: { cs: 'Železo — vitamin C z amly zlepšuje jeho vstřebání', en: 'Iron — the vitamin C in amla improves its absorption' },
    eleuthero: { cs: 'Rhodiola a klanopraška', en: 'Rhodiola and schisandra' },
    ginseng: { cs: 'Vitamin C', en: 'Vitamin C' },
    tulsi: { cs: 'Ashwagandha', en: 'Ashwagandha' },
    licorice: { cs: 'Draslík v jídle — lékořice ho snižuje', en: 'Dietary potassium — licorice lowers it' },
    schisandra: { cs: 'Eleuthero', en: 'Eleuthero' },
    shilajit: { cs: 'CoQ10', en: 'CoQ10' },
    'he-shou-wu': { cs: 'Železo a bílkoviny', en: 'Iron and protein' },
    guduchi: { cs: 'Ashwagandha', en: 'Ashwagandha' },
    astragalus: { cs: 'Jiaogulan', en: 'Jiaogulan' },
    mucuna: { cs: 'Vitamin B6', en: 'Vitamin B6' },
    jiaogulan: { cs: 'Kozinec', en: 'Astragalus' },
    'vitamin-d3': { cs: 'K2 + hořčík', en: 'K2 + magnesium' },
    magnesium: { cs: 'Vitamin D, B6', en: 'Vitamin D, B6' },
    iron: { cs: 'Vitamin C', en: 'Vitamin C' },
    'omega-3': { cs: 'Vitamin D', en: 'Vitamin D' },
    b12: { cs: 'Folát a B6', en: 'Folate and B6' },
    protein: { cs: 'Kreatin', en: 'Creatine' },
    folate: { cs: 'B12 a cholin', en: 'B12 and choline' },
    creatine: { cs: 'Bílkoviny', en: 'Protein' },
    calcium: { cs: 'Vitamin D + K2', en: 'Vitamin D + K2' },
    'vitamin-c': { cs: 'Železo', en: 'Iron' },
    zinc: { cs: 'Měď v poměru', en: 'Copper, balanced' },
    b6: { cs: 'Hořčík', en: 'Magnesium' },
    iodine: { cs: 'Selen', en: 'Selenium' },
    choline: { cs: 'DHA', en: 'DHA' },
    k2: { cs: 'Vitamin D + vápník', en: 'Vitamin D + calcium' },
    collagen: { cs: 'Vitamin C', en: 'Vitamin C' },
    biotin: { cs: 'B komplex', en: 'B complex' },
    probiotics: { cs: 'Vláknina', en: 'Fibre' },
    coq10: { cs: 'Tuk v jídle', en: 'Fat in the meal' },
    selenium: { cs: 'Jód', en: 'Iodine' },
    inositol: { cs: 'NAC, vitamin D', en: 'NAC, vitamin D' },
    'l-theanine': { cs: 'Kofein', en: 'Caffeine' },
    melatonin: { cs: 'Ranní světlo', en: 'Morning light' },
    electrolytes: { cs: 'Voda a hořčík', en: 'Water and magnesium' },
    ginger: { cs: 'Vitamin B6', en: 'Vitamin B6' },
    saffron: { cs: 'Hořčík', en: 'Magnesium' },
    nac: { cs: 'Myo-inositol', en: 'Myo-inositol' },
    cranberry: { cs: 'Dost tekutin', en: 'Plenty of fluids' },
    'd-mannose': { cs: 'Brusinky', en: 'Cranberry' },
    'vitamin-a': { cs: 'Zinek', en: 'Zinc' },
    ashwagandha: { cs: 'Hořčík', en: 'Magnesium' },
    rhodiola: { cs: 'B komplex', en: 'B complex' },
    maca: { cs: 'Železo', en: 'Iron' },
    vitex: { cs: 'Vitamin B6', en: 'Vitamin B6' },
    'black-cohosh': { cs: 'Vitamin D', en: 'Vitamin D' },
    sage: { cs: 'Šalvějový čaj', en: 'Sage tea' },
    epo: { cs: 'Omega-3', en: 'Omega-3' },
    'red-clover': { cs: 'Vápník + D', en: 'Calcium + D' },
    shatavari: { cs: 'Ashwagandha', en: 'Ashwagandha' },
    reishi: { cs: 'Hořčík, glycin', en: 'Magnesium, glycine' },
    chaga: { cs: 'Vitamin C', en: 'Vitamin C' },
    'turkey-tail': { cs: 'Vláknina, probiotika', en: 'Fibre, probiotics' },
    shiitake: { cs: 'Vitamin D (slunce)', en: 'Vitamin D (sunlight)' },
    maitake: { cs: 'Myo-inositol', en: 'Myo-inositol' },
    poria: { cs: 'Reishi', en: 'Reishi' },
    'lions-mane': { cs: 'Omega-3', en: 'Omega-3' },
    cordyceps: { cs: 'Kofein, elektrolyty', en: 'Caffeine, electrolytes' },
    tremella: { cs: 'Kolagen + vitamin C', en: 'Collagen + vitamin C' },
    nad: { cs: 'TMG, PQQ', en: 'TMG, PQQ' },
    pqq: { cs: 'Koenzym Q10', en: 'CoQ10' },
    ala: { cs: 'L-karnitin', en: 'L-carnitine' },
    glycine: { cs: 'Hořčík + theanin', en: 'Magnesium + theanine' },
    taurine: { cs: 'Hořčík', en: 'Magnesium' },
    berberine: { cs: 'Jídlo, 20 min předem', en: 'Food, 20 min before' }
  };

  function statTiles(item, withGrade) {
    const g = gradeOf(item);
    const pair = PAIR[item.id];
    const third = withGrade
      ? '<span class="stat"><em>' + t().sEv + '</em><b style="--sc:' + GRADE_META[g.g].c + '">' + g.g + '</b></span>'
      : '<span class="stat"><em>' + t().sPair + '</em><b style="--sc:var(--d4)">' + (pair ? pair[lang] : '—') + '</b></span>';
    return '<span class="stats">' +
      '<span class="stat"><em>' + t().sDose + '</em><b class="num">' + item.d.v + ' ' + item.d.u + '</b></span>' +
      '<span class="stat"><em>' + t().sWhen + '</em><b style="--sc:var(--accent)">' + whenWord(item) + '</b></span>' +
      third + '</span>';
  }


  /* Where a nutrient actually turns up on a plate. Values are typical USDA
     reference figures per 100 g — food varies with soil, season and cooking,
     so these show the order of magnitude, not a lab result for your dinner.
     `need` is the daily reference intake for an adult woman. */
  const FOOD = {
    magnesium: { u: 'mg', need: 300, cs: [['Dýňová semínka', 550], ['Mák', 347], ['Mandle', 270], ['Hořká čokoláda 70 %', 228], ['Vařený špenát', 87]],
      en: [['Pumpkin seeds', 550], ['Poppy seeds', 347], ['Almonds', 270], ['Dark chocolate 70%', 228], ['Cooked spinach', 87]] },
    iron: { u: 'mg', need: 16, cs: [['Vepřová játra', 18], ['Dýňová semínka', 8.8], ['Vařená čočka', 3.3], ['Vařený špenát', 3.6], ['Hovězí maso', 2.6]],
      en: [['Pork liver', 18], ['Pumpkin seeds', 8.8], ['Cooked lentils', 3.3], ['Cooked spinach', 3.6], ['Beef', 2.6]] },
    calcium: { u: 'mg', need: 950, cs: [['Mák', 1440], ['Parmazán', 1180], ['Sardinky s kostmi', 380], ['Tofu srážené vápníkem', 350], ['Mandle', 269]],
      en: [['Poppy seeds', 1440], ['Parmesan', 1180], ['Sardines with bones', 380], ['Calcium-set tofu', 350], ['Almonds', 269]] },
    'vitamin-c': { u: 'mg', need: 95, cs: [['Šípky', 426], ['Černý rybíz', 181], ['Petrželová nať', 133], ['Červená paprika', 128], ['Kiwi', 93]],
      en: [['Rosehips', 426], ['Blackcurrants', 181], ['Parsley', 133], ['Red pepper', 128], ['Kiwi', 93]] },
    'vitamin-d3': { u: 'µg', need: 15, cs: [['Olej z tresčích jater', 250], ['Sleď', 19], ['Makrela', 13], ['Losos', 11], ['Žloutek', 5]],
      en: [['Cod liver oil', 250], ['Herring', 19], ['Mackerel', 13], ['Salmon', 11], ['Egg yolk', 5]] },
    zinc: { u: 'mg', need: 10, cs: [['Ústřice', 45], ['Dýňová semínka', 7.8], ['Hovězí maso', 6], ['Tvrdý sýr', 4], ['Vařená čočka', 1.3]],
      en: [['Oysters', 45], ['Pumpkin seeds', 7.8], ['Beef', 6], ['Hard cheese', 4], ['Cooked lentils', 1.3]] },
    b12: { u: 'µg', need: 4, cs: [['Hovězí játra', 70], ['Makrela', 19], ['Hovězí maso', 2.6], ['Tvrdý sýr', 1.5], ['Vejce', 1.1]],
      en: [['Beef liver', 70], ['Mackerel', 19], ['Beef', 2.6], ['Hard cheese', 1.5], ['Egg', 1.1]] },
    folate: { u: 'µg', need: 330, cs: [['Hovězí játra', 290], ['Syrový špenát', 194], ['Vařená čočka', 181], ['Cizrna', 172], ['Chřest', 149]],
      en: [['Beef liver', 290], ['Raw spinach', 194], ['Cooked lentils', 181], ['Chickpeas', 172], ['Asparagus', 149]] },
    'omega-3': { u: 'mg', need: 250, cs: [['Makrela', 2600], ['Losos', 2300], ['Sleď', 2000], ['Sardinky', 1500]],
      en: [['Mackerel', 2600], ['Salmon', 2300], ['Herring', 2000], ['Sardines', 1500]] },
    iodine: { u: 'µg', need: 150, cs: [['Treska', 110], ['Vejce', 24], ['Mléko', 15], ['Jodidovaná sůl (1 g)', 20]],
      en: [['Cod', 110], ['Egg', 24], ['Milk', 15], ['Iodised salt (1 g)', 20]] },
    selenium: { u: 'µg', need: 70, cs: [['Para ořechy', 1900], ['Tuňák', 90], ['Sardinky', 50], ['Vejce', 30]],
      en: [['Brazil nuts', 1900], ['Tuna', 90], ['Sardines', 50], ['Egg', 30]] },
    'vitamin-a': { u: 'µg', need: 650, cs: [['Hovězí játra', 6500], ['Mrkev', 835], ['Batáty', 709], ['Špenát', 469]],
      en: [['Beef liver', 6500], ['Carrot', 835], ['Sweet potato', 709], ['Spinach', 469]] },
    k2: { u: 'µg', need: 70, cs: [['Nattó', 1100], ['Husí játra', 369], ['Tvrdé sýry', 75], ['Žloutek', 32]],
      en: [['Natto', 1100], ['Goose liver', 369], ['Hard cheeses', 75], ['Egg yolk', 32]] },
    b6: { u: 'mg', need: 1.6, cs: [['Pistácie', 1.7], ['Tuňák', 1], ['Kuřecí maso', 0.5], ['Banán', 0.37], ['Brambory', 0.3]],
      en: [['Pistachios', 1.7], ['Tuna', 1], ['Chicken', 0.5], ['Banana', 0.37], ['Potato', 0.3]] },
    protein: { u: 'g', need: 50, cs: [['Kuřecí prsa', 31], ['Tvrdý sýr', 25], ['Vejce', 13], ['Tvaroh', 12], ['Vařená čočka', 9]],
      en: [['Chicken breast', 31], ['Hard cheese', 25], ['Egg', 13], ['Quark', 12], ['Cooked lentils', 9]] },
    choline: { u: 'mg', need: 400, cs: [['Žloutek', 680], ['Hovězí játra', 420], ['Celé vejce', 250], ['Sója', 116]],
      en: [['Egg yolk', 680], ['Beef liver', 420], ['Whole egg', 250], ['Soy', 116]] },
    biotin: { u: 'µg', need: 40, cs: [['Hovězí játra', 27], ['Žloutek', 25], ['Vejce', 10], ['Mandle', 5]],
      en: [['Beef liver', 27], ['Egg yolk', 25], ['Egg', 10], ['Almonds', 5]] },
    coq10: { u: 'mg', need: 10, cs: [['Hovězí srdce', 11], ['Sardinky', 6], ['Hovězí maso', 3], ['Arašídy', 2.7]],
      en: [['Beef heart', 11], ['Sardines', 6], ['Beef', 3], ['Peanuts', 2.7]] },
    creatine: { u: 'g', need: 2, cs: [['Sleď', 0.9], ['Vepřové maso', 0.5], ['Hovězí maso', 0.45], ['Losos', 0.45]],
      en: [['Herring', 0.9], ['Pork', 0.5], ['Beef', 0.45], ['Salmon', 0.45]] },
    electrolytes: { u: 'mg', need: 3500, cs: [['Sušené meruňky', 1160], ['Fazole', 1400], ['Brambory', 535], ['Banán', 358]],
      en: [['Dried apricots', 1160], ['Beans', 1400], ['Potato', 535], ['Banana', 358]] },
    taurine: { u: 'mg', need: 400, cs: [['Mušle', 655], ['Tuňák', 280], ['Krůtí maso', 300], ['Hovězí maso', 43]],
      en: [['Clams', 655], ['Tuna', 280], ['Turkey', 300], ['Beef', 43]] },
    glycine: { u: 'g', need: 3, cs: [['Želatina', 21], ['Vepřová kůže', 11], ['Kostní vývar', 1.5], ['Hovězí maso', 1.4]],
      en: [['Gelatin', 21], ['Pork skin', 11], ['Bone broth', 1.5], ['Beef', 1.4]] }
  };

  function foodBlock(item) {
    const f = FOOD[item.id];
    if (!f) return '';
    const rows = f[lang].map(function (x) {
      const pct = Math.round(x[1] / f.need * 100);
      const w = Math.max(4, Math.min(100, pct));
      return '<div class="food-row">' +
        '<span class="food-name">' + x[0] + '</span>' +
        '<span class="food-bar"><i style="width:' + w + '%"></i></span>' +
        '<span class="food-val">' + x[1] + ' ' + f.u + '</span>' +
        '<span class="food-pct">' + pct + ' %</span></div>';
    }).join('');
    return '<details class="sheet-sec food"><summary class="sec-head">' + t().foodLabel + '</summary>' +
      '<p class="food-intro">' + t().foodIntro.replace('{n}', f.need + ' ' + f.u) + '</p>' +
      '<div class="food-list">' + rows + '</div></details>';
  }

  function formsBlock(item) {
    const f = FORMS[item.id];
    if (!f) return '';
    const d = f[lang];
    return '<details class="sheet-sec forms">' +
      '<summary class="sec-head">' + t().formsLabel + '</summary>' +
      '<p class="forms-intro">' + d.intro + '</p>' +
      '<div class="form-list">' + d.list.map(function (x) {
        return '<div class="form-row"><div class="form-top"><b>' + x.n + '</b><span>' + x.f + '</span></div>' +
          '<p>' + x.d + '</p></div>';
      }).join('') + '</div>' +
      '<div class="mix-box"><div class="mix-head">' + svg('info') + '<strong>' + t().mixLabel + '</strong></div>' +
        '<div class="mix-points">' + sentences(d.mix).map(function (x) {
          return '<div class="mix-point"><span class="mp-dot"></span><p>' + x + '</p></div>';
        }).join('') + '</div></div>' +
    '</details>';
  }

  function gradeBlock(item) {
    const g = gradeOf(item);
    const m = GRADE_META[g.g];
    return '<div class="grade" style="--gc:' + m.c + '">' +
      '<span class="grade-letter">' + g.g + '</span>' +
      '<span class="grade-copy"><b>' + m[lang] + '</b><span>' + g[lang] + '</span></span></div>';
  }

  function safetyBlock(item) {
    const p = PREG[item.id];
    const limit = EU_LIMIT[item.id];
    if (!p && !limit) return '';
    let out = '<div class="safety">';
    if (p) out += '<span class="flag flag-' + p + '">' + t()['preg_' + p] + '</span>';
    if (limit) out += '<span class="flag flag-limit">' + t().euLimit + ': ' + limit[lang] + '</span>';
    return out + '</div>';
  }

  /* phase boundaries scale with cycle length — the luteal phase stays ~14 days, the follicular stretches */
  function phaseDays(len) {
    const ovEnd = len - 12;
    return {
      menstruation: [1, 5],
      follicular: [6, Math.max(7, ovEnd - 3)],
      ovulation: [Math.max(8, ovEnd - 2), ovEnd],
      luteal: [ovEnd + 1, len]
    };
  }

  function phaseFor(day, len) {
    const b = phaseDays(len);
    for (let i = 0; i < CYCLE.length; i++) {
      const r = b[CYCLE[i].id];
      if (day >= r[0] && day <= r[1]) return CYCLE[i];
    }
    return CYCLE[CYCLE.length - 1];
  }

  function cycleRing(selected, px, len) {
    const n = len || (typeof state !== 'undefined' && state.cycleLen) || 28;
    const r = 40, c = 50, out = [];
    out.push('<circle cx="50" cy="50" r="' + r + '" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="0.5"/>');
    for (let d = 1; d <= n; d++) {
      const phase = phaseFor(d, n);
      const a = (d - 1) / n * Math.PI * 2 - Math.PI / 2;
      const dim = selected && phase.id !== selected;
      const x = (c + Math.cos(a) * r).toFixed(2), y = (c + Math.sin(a) * r).toFixed(2);
      const label = t().cycleDay + ' ' + d + ' — ' + phase[lang].name;
      out.push('<g class="ring-day' + (dim ? ' dim' : '') + '" data-phase="' + phase.id +
        '" data-day="' + d + '" tabindex="0" role="button" aria-label="' + label + '">');
      out.push('<title>' + label + '</title>');
      if (!dim) out.push('<circle cx="' + x + '" cy="' + y + '" r="4.8" fill="' + phase.color + '" opacity=".2"/>');
      out.push('<circle class="rd-dot" cx="' + x + '" cy="' + y + '" r="' + (dim ? 1.4 : 2.4) + '" fill="' +
        phase.color + '" opacity="' + (dim ? '.28' : '1') + '"/>');
      out.push('<circle class="rd-hit" cx="' + x + '" cy="' + y + '" r="6.4" fill="transparent"/>');
      out.push('</g>');
    }
    return '<svg class="ring" viewBox="0 0 100 100" role="group" style="width:' + (px || 260) + 'px">' + out.join('') + '</svg>';
  }


  /* ═══ item cards ═══ */
  function cardEl(item, opts) {
    opts = opts || {};
    const card = document.createElement('div');
    card.className = 'card' + (opts.core ? ' core' : '');
    card.dataset.id = item.id;
    card.style.setProperty('--c', itemColor(item));
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'card-open';
    const keys = HELPS[item.id];
    open.innerHTML =
      '<span class="card-head"><span class="card-glyph">' + disc(itemColor(item)) + '</span>' +
        '<span class="card-name">' + item[lang].name + '</span></span>' +
      '<span class="card-for">' + (keys ? keys[lang].join(' · ') : item[lang].blurb) + '</span>';
    open.addEventListener('click', () => openSheet(item));
    card.appendChild(open);
    card.appendChild(bookmarkEl(item));
    return card;
  }

  function rowEl(item) {
    const row = document.createElement('div');
    row.className = 'row';
    row.dataset.id = item.id;
    row.style.setProperty('--c', itemColor(item));
    const open = document.createElement('button');
    open.type = 'button';
    open.style.cssText = 'display:flex;align-items:center;gap:12px;width:100%;text-align:left';
    const keys = HELPS[item.id];
    const forWhat = keys ? keys[lang].join(' · ') : t()['evw' + item.ev] + ' · ' + whenWord(item);
    open.innerHTML = '<span><span class="row-name">' + item[lang].name + '</span>' +
      '<span class="row-meta" style="display:block">' + forWhat + '</span></span>' +
      '<span class="row-dose">' + whenWord(item) + '</span>';
    open.addEventListener('click', () => openSheet(item));
    row.appendChild(open);
    row.appendChild(bookmarkEl(item));
    return row;
  }

  function bookmarkEl(item) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'bookmark';
    b.setAttribute('aria-pressed', String(saved.has(item.id)));
    b.setAttribute('aria-label', t().save);
    b.innerHTML = svg('bookmark');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (saved.has(item.id)) saved.delete(item.id); else saved.add(item.id);
      persist();
      b.setAttribute('aria-pressed', String(saved.has(item.id)));
      if (state.savedOnly) render();
    });
    return b;
  }

  function tierBlock(title, sub, items, kind) {
    if (!items.length) return null;
    const box = document.createElement('div');
    box.className = 'tier';
    box.style.setProperty('--tc', itemColor(items[0]));
    const head = document.createElement('div');
    head.className = 'tier-head';
    head.innerHTML = '<h3>' + title + '</h3><span>' + sub + '</span>';
    box.appendChild(head);
    if (kind === 'rows') {
      const list = document.createElement('div');
      list.className = 'rows';
      items.forEach(i => list.appendChild(rowEl(i)));
      box.appendChild(list);
    } else {
      const grid = document.createElement('div');
      grid.className = 'grid' + (kind === 'core' ? '' : ' tight');
      items.forEach(i => grid.appendChild(cardEl(i, { core: kind === 'core' })));
      box.appendChild(grid);
    }
    return box;
  }

  function renderTiersInto(container, list, labels, quiet) {
    container.innerHTML = '';
    if (!list.length) {
      if (!quiet) container.innerHTML = '<div class="empty"><span class="serif">' + t().emptyTitle + '</span>' + t().emptySub + '</div>';
      return;
    }
    list = byRelevance(list, state.query);
    const L = labels || {
      core: [t().tierCore, t().tierCoreSub], support: [t().tierSupport, t().tierSupportSub],
      herb: [t().tierHerb, t().tierHerbSub], adapto: [t().tierAdapto, t().tierAdaptoSub]
    };
    [['core', 'core'], ['support', 'grid'], ['herb', 'grid'], ['adapto', 'grid']].forEach(p => {
      const block = tierBlock(L[p[0]][0], L[p[0]][1], list.filter(i => i.tier === p[0]), p[1]);
      if (block) container.appendChild(block);
    });
  }

  /* ═══ render ═══ */

  /* Named trials and reviews, so a reader can go and check for herself.
     A selection, not a full literature review — ranked by year, newest first. */
  const STUDIES = [
    { y: 2022, k: 'vitamin-d3', s: 'D-Health, Lancet Diabetes & Endocrinology', p: '35026158',
      cs: { d: 'randomizovaná studie · 21 315 osob', t: 'Měsíční vysoká dávka vitaminu D nesnížila celkovou úmrtnost u lidí bez prokázaného nedostatku.' },
      en: { d: 'randomised trial · 21,315 people', t: 'Monthly high-dose vitamin D did not lower all-cause mortality in people without a proven deficiency.' } },
    { y: 2022, k: 'vitamin-d3', s: 'VITAL, ancillary fracture study, NEJM', p: '35939577',
      cs: { d: 'randomizovaná studie · 25 871 osob', t: 'Vitamin D 2 000 IU denně nesnížil počet zlomenin u jinak zdravých dospělých.' },
      en: { d: 'randomised trial · 25,871 people', t: 'Vitamin D at 2,000 IU a day did not reduce fractures in otherwise healthy adults.' } },
    { y: 2021, k: 'zinc', s: 'Hunter et al., BMJ Open', p: '34728441',
      cs: { d: 'metaanalýza · 28 studií', t: 'Zinek zkrátil trvání příznaků nachlazení zhruba o dva dny; na prevenci data chybí.' },
      en: { d: 'meta-analysis · 28 trials', t: 'Zinc shortened cold symptoms by roughly two days; prevention data is lacking.' } },
    { y: 2021, k: 'creatine', s: 'Smith-Ryan et al., Nutrients', p: '33800439',
      cs: { d: 'přehledová práce zaměřená na ženy', t: 'Kreatin je u žen prozkoumaný méně než u mužů, ale přínos pro sílu a mozek se jeví srovnatelně.' },
      en: { d: 'review focused on women', t: 'Creatine is less studied in women than men, but the benefit for strength and brain appears comparable.' } },
    { y: 2020, k: 'omega-3', s: 'STRENGTH, JAMA', p: '33190147',
      cs: { d: 'randomizovaná studie · 13 078 osob', t: 'Omega-3 v karboxylové formě nesnížila kardiovaskulární příhody — opačný výsledek než REDUCE-IT.' },
      en: { d: 'randomised trial · 13,078 people', t: 'Omega-3 carboxylic acid did not reduce cardiovascular events — the opposite of REDUCE-IT.' } },
    { y: 2019, k: 'omega-3', s: 'REDUCE-IT, NEJM', p: '30415628',
      cs: { d: 'randomizovaná studie · 8 179 osob', t: 'Vysoká dávka čisté EPA snížila kardiovaskulární příhody o 25 % u rizikových pacientů.' },
      en: { d: 'randomised trial · 8,179 people', t: 'High-dose pure EPA cut cardiovascular events by 25% in high-risk patients.' } },
    { y: 2019, k: 'vitamin-d3', s: 'VITAL, NEJM', p: '30415629',
      cs: { d: 'randomizovaná studie · 25 871 osob · 5,3 roku', t: 'Vitamin D ani omega-3 nesnížily celkově výskyt rakoviny ani infarktů v běžné populaci.' },
      en: { d: 'randomised trial · 25,871 people · 5.3 years', t: 'Neither vitamin D nor omega-3 lowered overall cancer or heart attack rates in the general population.' } },
    { y: 2019, k: 'ashwagandha', s: 'Langade et al., Cureus', p: '31728244',
      cs: { d: 'randomizovaná studie · 60 osob · 10 týdnů', t: 'Ashwagandha 300 mg dvakrát denně zlepšila usínání a kvalitu spánku u nespavosti.' },
      en: { d: 'randomised trial · 60 people · 10 weeks', t: 'Ashwagandha at 300 mg twice daily improved sleep onset and quality in insomnia.' } },
    { y: 2019, k: 'l-theanine', s: 'Hidese et al., Nutrients', p: '31623400',
      cs: { d: 'randomizovaná studie · 30 osob · 4 týdny', t: 'L-theanin 200 mg denně zlepšil příznaky spojené se stresem a kvalitu spánku.' },
      en: { d: 'randomised trial · 30 people · 4 weeks', t: 'L-theanine at 200 mg daily improved stress-related symptoms and sleep quality.' } },
    { y: 2019, k: 'collagen', s: 'Bolke et al., Nutrients', p: '31627309',
      cs: { d: 'randomizovaná studie · 72 žen · 12 týdnů', t: 'Kolagenové peptidy 2,5 g denně zlepšily hydrataci a pružnost pleti.' },
      en: { d: 'randomised trial · 72 women · 12 weeks', t: 'Collagen peptides at 2.5 g a day improved skin hydration and elasticity.' } },
    { y: 2017, k: 'inositol', s: 'Unfer et al., Endocrine Connections', p: '29042448',
      cs: { d: 'metaanalýza · PCOS', t: 'Myo-inositol zlepšil citlivost na inzulin a obnovení ovulace u žen s PCOS.' },
      en: { d: 'meta-analysis · PCOS', t: 'Myo-inositol improved insulin sensitivity and restored ovulation in women with PCOS.' } },
    { y: 2017, k: 'tulsi', s: 'Jamshidi & Cohen, eCAM', p: '28400848',
      cs: { d: 'systematický přehled · 24 studií', t: 'Tulsi vyšla příznivě na stres a úzkost, studie jsou ale malé a krátké.' },
      en: { d: 'systematic review · 24 studies', t: 'Tulsi looked favourable for stress and anxiety, though the trials are small and short.' } },
    { y: 2016, k: 'reishi', s: 'Jin et al., Cochrane Database of Systematic Reviews', p: '27045603',
      cs: { d: 'systematický přehled', t: 'Pro reishi jako podporu při onkologické léčbě nejsou důkazy dostatečné.' },
      en: { d: 'systematic review', t: 'Evidence for reishi as support during cancer treatment is insufficient.' } },
    { y: 2014, k: 'coq10', s: 'Q-SYMBIO, JACC: Heart Failure', p: '25282031',
      cs: { d: 'randomizovaná studie · 420 osob · 2 roky', t: 'CoQ10 300 mg denně snížil závažné srdeční příhody u chronického srdečního selhání.' },
      en: { d: 'randomised trial · 420 people · 2 years', t: 'CoQ10 at 300 mg a day reduced major cardiac events in chronic heart failure.' } },
    { y: 2013, k: 'melatonin', s: 'Ferracioli-Oda et al., PLoS One', p: '23691095',
      cs: { d: 'metaanalýza · 19 studií · 1 683 osob', t: 'Melatonin zkrátil dobu usínání průměrně o 7 minut a mírně prodloužil spánek.' },
      en: { d: 'meta-analysis · 19 studies · 1,683 people', t: 'Melatonin shortened time to fall asleep by about 7 minutes and slightly lengthened sleep.' } },
    { y: 2013, k: 'k2', s: 'Knapen et al., Osteoporosis International', p: '23525894',
      cs: { d: 'randomizovaná studie · 244 žen po menopauze · 3 roky', t: 'Vitamin K2 (MK-7) 180 µg denně zpomalil úbytek kostní hmoty.' },
      en: { d: 'randomised trial · 244 postmenopausal women · 3 years', t: 'Vitamin K2 (MK-7) at 180 mcg a day slowed bone loss.' } },
    { y: 2012, k: 'ashwagandha', s: 'Chandrasekhar et al., Indian Journal of Psychological Medicine', p: '23439798',
      cs: { d: 'randomizovaná studie · 64 osob · 60 dní', t: 'Extrakt KSM-66 snížil hladinu kortizolu zhruba o 28 % a vnímaný stres.' },
      en: { d: 'randomised trial · 64 people · 60 days', t: 'KSM-66 extract lowered cortisol by roughly 28% along with perceived stress.' } },
    { y: 2012, k: 'black-cohosh', s: 'Leach & Moore, Cochrane Database of Systematic Reviews', p: '22972105',
      cs: { d: 'systematický přehled · 16 studií', t: 'Pro ploštičník na návaly horka nejsou důkazy přesvědčivé.' },
      en: { d: 'systematic review · 16 trials', t: 'Evidence for black cohosh on hot flashes is not convincing.' } },
    { y: 2009, k: 'rhodiola', s: 'Olsson et al., Planta Medica', p: '19016404',
      cs: { d: 'randomizovaná studie · 60 osob · 28 dní', t: 'Rhodiola SHR-5 zlepšila únavu z vyčerpání a pozornost, hladina kortizolu klesla.' },
      en: { d: 'randomised trial · 60 people · 28 days', t: 'Rhodiola SHR-5 improved burnout fatigue and attention, with lower cortisol.' } },
    { y: 2009, k: 'lions-mane', s: 'Mori et al., Phytotherapy Research', p: '18844328',
      cs: { d: 'randomizovaná studie · 30 osob · 16 týdnů', t: 'Korálovec zlepšil kognitivní skóre u mírné poruchy; po vysazení se efekt ztratil.' },
      en: { d: 'randomised trial · 30 people · 16 weeks', t: 'Lion’s mane improved cognitive scores in mild impairment; the effect faded after stopping.' } },
    { y: 2004, k: 'mucuna', s: 'Katzenschlager et al., JNNP', p: '15548480',
      cs: { d: 'randomizovaná studie · Parkinsonova choroba', t: 'Přírodní L-dopa z mucuny nastoupila rychleji než syntetická levodopa.' },
      en: { d: 'randomised trial · Parkinson’s disease', t: 'Natural L-dopa from mucuna acted faster than synthetic levodopa.' } },
    { y: 2001, k: 'vitex', s: 'Schellenberg, BMJ', p: '11159568',
      cs: { d: 'randomizovaná studie · 178 žen · 3 cykly', t: 'Drmek zmírnil příznaky PMS výrazněji než placebo.' },
      en: { d: 'randomised trial · 178 women · 3 cycles', t: 'Vitex eased PMS symptoms significantly more than placebo.' } }
  ];

  const BOOKS = [
    { t: 'Healing Adaptogens', a: 'Tero Isokauppila, Danielle Ryan Broida' },
    { t: 'Adaptogens: Herbs for Strength, Stamina and Stress Relief', a: 'Anima Mundi — Adriana Ayales' }
  ];

  function renderSources() {
    el.sourcesTitle.textContent = t().sourcesTitle;
    const rows = STUDIES.slice().sort(function (a, b) { return b.y - a.y; }).map(function (x) {
      const item = ITEM_MAP[x.k];
      const name = item ? item[lang].name : '';
      const url = x.p ? 'https://pubmed.ncbi.nlm.nih.gov/' + x.p + '/'
                      : 'https://pubmed.ncbi.nlm.nih.gov/?term=' + encodeURIComponent(x.s);
      return '<a class="src-row" href="' + url + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="src-year">' + x.y + '</span>' +
        '<span class="src-main"><b>' + name + '</b>' +
        '<span class="src-what">' + x[lang].t + '</span>' +
        '<span class="src-meta">' + x[lang].d + ' · ' + x.s + '</span></span></a>';
    }).join('');

    el.sourcesBody.innerHTML =
      '<p class="src-intro">' + t().sourcesIntro + '</p>' +
      '<span class="meta-label">' + t().sourcesStudies + '</span>' +
      '<div class="src-list">' + rows + '</div>' +
      '<span class="meta-label src-gap">' + t().sourcesPeople + '</span>' +
      '<div class="src-people">' + Object.keys(EXPERTS).map(expertLink).join('') + '</div>' +
      '<span class="meta-label src-gap">' + t().sourcesBooks + '</span>' +
      '<div class="src-books">' + BOOKS.map(function (b) {
        return '<div class="src-book"><b>' + b.t + '</b><span>' + b.a + '</span></div>';
      }).join('') + '</div>';
  }

  function render() {
    document.documentElement.lang = lang;
    document.body.dataset.view = state.view;
    el.brand.textContent = t().brand;
    el.search.placeholder = t().searchPlaceholder;
    el.search.setAttribute('aria-label', t().searchPlaceholder);
    el.savedBtn.innerHTML = svg('bookmark');
    el.savedBtn.setAttribute('aria-label', t().savedLabel);
    el.savedBtn.setAttribute('aria-pressed', String(state.savedOnly));
    el.disclaimerText.textContent = t().disclaimer;
    renderSources();

    el.viewHome.hidden = state.view !== 'home';
    el.viewQuiz.hidden = state.view !== 'quiz';
    el.viewPlan.hidden = state.view !== 'plan';
    el.viewWorld.hidden = state.view !== 'world';
    el.viewCycle.hidden = state.view !== 'cycle';
    el.viewResults.hidden = state.view !== 'results';

    if (state.view === 'home') renderHome();
    if (state.view === 'quiz') renderQuiz();
    if (state.view === 'plan') renderPlan();
    if (state.view === 'world') renderWorld();
    if (state.view === 'cycle') renderCycle();
    if (state.view === 'results') renderResults();
  }

  function renderHome() {
    el.heroEyebrow.textContent = t().heroEyebrow;
    el.heroTitle.innerHTML = t().heroTitle;
    el.heroSub.textContent = t().heroSub;
    el.heroSearch.placeholder = t().searchPlaceholder;
    el.heroSearch.setAttribute('aria-label', t().searchPlaceholder);
    if (el.heroSearch.value.trim().toLowerCase() !== state.query) el.heroSearch.value = state.query;

    el.statsBand.innerHTML = '';
    FACTS.forEach(f => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'stat-cell';
      b.style.setProperty('--sc', f.c);
      b.innerHTML = '<b style="--sc:' + f.c + '">' + f[lang].n + '</b>' +
        '<span>' + f[lang].t + '</span>';
      b.addEventListener('click', () => go({ view: 'results', world: TOPIC_MAP[f.topic].world, topic: f.topic, query: '', savedOnly: false }));
      el.statsBand.appendChild(b);
    });

    const searching = !!state.query;
    [el.guideCta, el.feelsPanel, el.worldsLabel, el.worldsSub, el.worlds, el.statsBand]
      .forEach(n => { n.hidden = searching; });
    document.body.dataset.searching = searching ? 'true' : 'false';
    el.homeResults.hidden = !searching;
    if (searching) {
      el.homeResults.innerHTML = '';
      const hits = topicHits(state.query);
      if (hits.length) {
        const box = document.createElement('div');
        box.className = 'topic-hits';
        box.innerHTML = '<span class="meta-label">' + t().topicsIn + '</span>';
        const row = document.createElement('div');
        row.className = 'hit-row';
        hits.forEach(h => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'hit';
          b.style.setProperty('--c', topicColor(h.id));
          b.innerHTML = '<span class="hit-dot">' + disc(topicColor(h.id)) + '</span>' +
            '<span>' + h[lang].name + '</span>';
          b.addEventListener('click', () => {
            el.heroSearch.value = ''; el.search.value = '';
            go({ view: 'results', world: h.world, topic: h.id, query: '', savedOnly: false });
          });
          row.appendChild(b);
        });
        box.appendChild(row);
        el.homeResults.appendChild(box);
      }
      const list = document.createElement('div');
      el.homeResults.appendChild(list);
      renderTiersInto(list, ITEMS.filter(matches), null, true);
      return;
    }

    el.guideCta.innerHTML =
      '<span class="guide-copy"><h2>' + t().guideTitle + '</h2><p>' + t().guideDesc + '</p></span>' +
      '<span class="guide-go">' + t().guideGo + svg('arrow') + '</span>';

    el.feelsLabel.textContent = t().feelsLabel;
    el.feelsSub.textContent = t().feelsSub;
    el.concerns.innerHTML = '';
    CONCERNS.forEach((c, ci) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'concern';
      b.style.setProperty('--c', c.c || topicColor(c.topic));
      b.innerHTML = '<span class="concern-art">' + disc(c.c || topicColor(c.topic)) + '</span>' +
        '<span class="concern-text">' + c[lang] + '</span>' + svg('arrow');
      b.addEventListener('click', () => go({ view: 'results', world: TOPIC_MAP[c.topic].world, topic: c.topic, query: '', savedOnly: false }));
      el.concerns.appendChild(b);
    });
    /* on a phone twelve rows at once is a wall; show six and let her open the rest */
    el.concerns.classList.add('clipped');
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'concerns-more';
    moreBtn.textContent = t().showAllConcerns;
    moreBtn.setAttribute('aria-expanded', 'false');
    moreBtn.addEventListener('click', function () {
      const open = !el.concerns.classList.toggle('clipped');
      moreBtn.textContent = open ? t().showLessConcerns : t().showAllConcerns;
      moreBtn.setAttribute('aria-expanded', String(open));
      /* collapsing from far down the list would otherwise leave her mid-page */
      if (!open) el.feelsPanel.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
    el.concerns.appendChild(moreBtn);

    el.worldsLabel.textContent = t().worldsLabel;
    el.worldsSub.textContent = t().worldsSub;
    el.worlds.innerHTML = '';
    WORLDS.forEach((world, wi) => {
      const card = document.createElement('div');
      card.className = 'world';
      card.style.setProperty('--c', world.color);

      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'world-head';
      const count = world.special === 'cycle'
        ? CYCLE.length
        : ITEMS.filter(i => i.topics.some(x => TOPIC_MAP[x].world === world.id)).length;
      head.innerHTML =
        '<span class="world-banner">' + orb(world.color, wi * 3 + 1) +
          '<span class="banner-ring">' + (world.special === 'cycle' ? crescent() : symbol(world.id)) + '</span>' +
          '<span class="banner-scrim"></span>' +
          '<span class="world-name">' + world[lang].name + '</span>' +
          '<span class="go">' + svg('chevron') + '</span></span>' +
        '<span class="world-copy">' +
          '<span class="world-desc">' + world[lang].desc + '</span></span>';
      head.addEventListener('click', () => go(world.special === 'cycle'
        ? { view: 'cycle', world: 'cycle', phase: null }
        : { view: 'world', world: world.id, topic: null, savedOnly: false }));
      card.appendChild(head);

      const chips = document.createElement('div');
      chips.className = 'world-peek';
      const entries = world.special === 'cycle'
        ? CYCLE.map(p => ({ label: p[lang].name, go: { view: 'cycle', world: 'cycle', phase: p.id } }))
        : TOPICS.filter(x => x.world === world.id).map(x => ({ label: x[lang].name, go: { view: 'results', world: world.id, topic: x.id, query: '', savedOnly: false } }));
      entries.forEach(e => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'peek';
        row.innerHTML = '<span class="peek-dot">' + disc(world.color) + '</span><span>' + e.label + '</span>';
        row.addEventListener('click', () => go(e.go));
        chips.appendChild(row);
      });
      /* on a phone six cards with their topic lists is a very long scroll,
         so the topics fold away behind a toggle there (CSS shows it on mobile only) */
      const peekBtn = document.createElement('button');
      peekBtn.type = 'button';
      peekBtn.className = 'peek-toggle';
      peekBtn.textContent = t().peekToggle;
      peekBtn.setAttribute('aria-expanded', 'false');
      peekBtn.addEventListener('click', function () {
        const open = card.classList.toggle('peek-open');
        peekBtn.setAttribute('aria-expanded', String(open));
        peekBtn.textContent = open ? t().peekToggleOpen : t().peekToggle;
      });
      card.appendChild(peekBtn);
      card.appendChild(chips);
      el.worlds.appendChild(card);
    });
  }

  /* ── cycle hub ── */

  function renderCycle() {
    el.cycleBack.innerHTML = svg('back') + '<span>' + t().back + '</span>';
    const p = state.phase ? CYCLE.find(x => x.id === state.phase) : null;

    el.cycleHead.innerHTML =
      '<h2>' + t().cycleTitle + '</h2><p>' + t().cycleSub + '</p>';

    const bounds = phaseDays(state.cycleLen);
    el.cycleRing.innerHTML =
      '<div class="ring-stack">' + cycleRing(state.phase, 250) +
      '<div class="ring-center">' +
        (p ? '<div class="ring-n" style="color:' + p.color + '">' + bounds[p.id][0] + '–' + bounds[p.id][1] + '</div>' +
             '<div class="ring-label">' + p[lang].season + '</div>'
           : '<div class="ring-n">' + state.cycleLen + '</div><div class="ring-label">' + t().cycleDays + '</div>') +
      '</div></div>' +
      '<p class="ring-hint">' + t().cycleTap + '</p>';

    el.cycleRing.querySelectorAll('.ring-day').forEach(function (g) {
      const pick = function () { state.phase = g.dataset.phase; renderCycle(); };
      g.addEventListener('click', pick);
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });

    el.cycleLen.innerHTML = '<span class="len-label">' + t().cycleLenLabel + '</span><div class="len-row">' +
      [26,27,28,29,30,31,32,33].map(function (n) {
        return '<button type="button" class="len" data-len="' + n + '" aria-pressed="' + (n === state.cycleLen) + '">' + n + '</button>';
      }).join('') + '</div>';
    el.cycleLen.querySelectorAll('.len').forEach(function (b) {
      b.addEventListener('click', function () { state.cycleLen = parseInt(b.dataset.len, 10); renderCycle(); });
    });

    const bounds2 = phaseDays(state.cycleLen);
    el.cyclePhases.innerHTML = '';
    CYCLE.forEach(phase => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'phase';
      b.style.setProperty('--c', phase.color);
      b.setAttribute('aria-pressed', String(state.phase === phase.id));
      b.innerHTML =
        '<span class="phase-top">' + dot(phase.color) + '<span class="phase-days">' + bounds2[phase.id][0] + '–' + bounds2[phase.id][1] + '</span></span>' +
        '<span class="phase-name">' + phase[lang].name + '</span>' +
        '<span class="phase-season">' + phase[lang].season + '</span>';
      b.addEventListener('click', () => {
        state.phase = state.phase === phase.id ? null : phase.id;
        renderCycle();
      });
      el.cyclePhases.appendChild(b);
    });

    el.cycleBody.innerHTML = '';
    if (!p) return;
    openPhaseSheet(p);
  }

  /* the phase opens over the ring instead of unfolding beneath it */
  function openPhaseSheet(p) {
    lastFocus = document.activeElement;
    clearTimeout(sheetWipe);
    el.sheet.style.setProperty('--c', p.color);
    const bounds = phaseDays(state.cycleLen);
    el.sheet.innerHTML =
      '<div class="sheet-top"><span class="sheet-glyph">' + disc(p.color) + '</span>' +
        '<h2 id="sheet-title">' + p[lang].name + '</h2>' +
        '<span class="phase-season">' + p[lang].season + ' · ' + t().cycleDay.toLowerCase() + ' ' +
          bounds[p.id][0] + '–' + bounds[p.id][1] + '</span>' +
        '<button type="button" class="sheet-close" aria-label="' + t().close + '">' + svg('close') + '</button></div>' +
      '<details class="sheet-sec" open><summary class="sec-head">' + t().cycleWhat + '</summary>' +
        '<div class="what-list">' + sentences(p[lang].body).map(function (x) {
          return '<div class="what-point"><span class="wp-dot"></span><p>' + x + '</p></div>';
        }).join('') + '</div>' +
        '<p class="phase-need">' + p[lang].need + '</p></details>';
    const block = tierBlock(t().cycleHelps, p[lang].name, p.items.map(id => ITEM_MAP[id]).filter(Boolean), 'grid');
    if (block) el.sheet.appendChild(block);
    el.scrim.dataset.open = 'true';
    document.body.style.overflow = 'hidden';
    el.sheet.scrollTop = 0;
    el.sheet.querySelector('.sheet-close').addEventListener('click', function () {
      state.phase = null;
      closeSheet();
      renderCycle();
    });
    el.sheet.querySelector('.sheet-close').focus();
  }

  /* ── quiz ── */
  function renderQuiz() {
    const q = QUESTIONS[state.step];
    const answer = state.answers[q.id];
    const pct = Math.round(((state.step) / QUESTIONS.length) * 100);
    const picked = q.type === 'many' ? (Array.isArray(answer) ? answer.length : 0) : (answer ? 1 : 0);

    el.quiz.innerHTML =
      '<div class="quiz-top">' +
        '<button type="button" class="btn-text" id="q-back">' + svg('back') + t().back + '</button>' +
        '<span class="quiz-step">' + t().step + ' ' + (state.step + 1) + ' / ' + QUESTIONS.length + '</span>' +
      '</div>' +
      '<div class="bar"><i style="width:' + Math.max(pct, 6) + '%"></i></div>' +
      '<h2>' + q[lang].q + '</h2>' +
      '<p class="hint">' + q[lang].hint + '</p>' +
      '<div class="options" id="opts"></div>' +
      (q.type === 'many' ? '<p class="quiz-count">' + t().picked + ' ' + picked + ' / ' + (q.max || 3) + '</p>' : '') +
      '<div class="quiz-nav">' +
        '<button type="button" class="btn-text" id="q-skip">' + t().skip + '</button>' +
        '<button type="button" class="btn-primary" id="q-next">' +
          (state.step === QUESTIONS.length - 1 ? t().seePlan : t().next) + svg('arrow') + '</button>' +
      '</div>';

    const backBtn = el.quiz.querySelector('#q-back');
    if (backBtn) backBtn.addEventListener('click', () => {
      if (state.step > 0) { state.step--; renderQuiz(); }
      else goBack();
    });

    const opts = el.quiz.querySelector('#opts');
    q.options.forEach((opt, idx) => {
      const chosen = q.type === 'many' ? (Array.isArray(answer) && answer.includes(opt.id)) : answer === opt.id;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'option';
      b.style.setProperty('--oc', opt.c);
      b.setAttribute('aria-pressed', String(!!chosen));
      b.innerHTML = '<span class="option-check">' + svg('check') + '</span>' +
        '<span class="option-glyph">' + dot(opt.c) + '</span><span class="option-name">' + opt[lang] + '</span>' +
        '<span class="option-key">' + (idx + 1) + '</span>';
      b.addEventListener('click', () => {
        if (q.type === 'many') {
          const cur = Array.isArray(state.answers[q.id]) ? state.answers[q.id].slice() : [];
          const at = cur.indexOf(opt.id);
          if (at > -1) cur.splice(at, 1); else if (cur.length < (q.max || 3)) cur.push(opt.id);
          state.answers[q.id] = cur;
          renderQuiz();
        } else {
          state.answers[q.id] = opt.id;
          if (state.step < QUESTIONS.length - 1) { state.step++; renderQuiz(); } else go({ view: 'plan' });
        }
      });
      opts.appendChild(b);
    });

    el.quiz.querySelector('#q-skip').addEventListener('click', () => {
      delete state.answers[q.id];
      if (state.step < QUESTIONS.length - 1) { state.step++; renderQuiz(); } else go({ view: 'plan' });
    });
    el.quiz.querySelector('#q-next').addEventListener('click', () => {
      if (state.step < QUESTIONS.length - 1) { state.step++; renderQuiz(); } else go({ view: 'plan' });
    });
  }

  function chosenOptions() {
    const out = [];
    QUESTIONS.forEach(q => {
      const a = state.answers[q.id];
      if (!a) return;
      (Array.isArray(a) ? a : [a]).forEach(id => {
        const opt = q.options.find(o => o.id === id);
        if (opt) out.push(opt);
      });
    });
    return out;
  }

  function scoreItems() {
    const picks = chosenOptions();
    return ITEMS.map(item => {
      let score = 0;
      const reasons = [];
      picks.forEach(opt => {
        const hit = (opt.topics || []).filter(tp => item.topics.includes(tp)).length;
        const boost = (opt.boost || {})[item.id] || 0;
        if (hit || boost) { score += hit * 2 + boost; reasons.push(opt[lang]); }
      });
      if (item.tier === 'core') score += 1.5;
      if (item.tier === 'herb') score -= 1;
      return { item: item, score: score, reasons: reasons };
    }).filter(r => r.score > 0).sort((a, b) => b.score - a.score);
  }

  function renderPlan() {
    const ranked = scoreItems();
    el.planBack.innerHTML = svg('back') + '<span>' + t().back + '</span>';
    el.planTitle.style.setProperty('--c', 'var(--accent)');
    el.planTitle.innerHTML = '<div><h2>' + t().planTitle + '</h2><p>' + t().planSub + '</p></div>';
    el.planNote.innerHTML = svg('info') + '<p>' + t().planNote + '</p>';

    const picks = chosenOptions();
    el.planAnswers.innerHTML = picks.length
      ? '<span class="meta-label">' + t().yourAnswers + '</span><div class="answer-chips">' +
        picks.map(o => '<span class="answer-chip" style="--ac:' + o.c + '">' + o[lang] + '</span>').join('') + '</div>'
      : '';

    renderTiersInto(el.planResults, ranked.map(r => r.item), {
      core: [t().planFirst, t().planFirstSub],
      support: [t().planThen, t().planThenSub],
      herb: [t().planHerbs, t().planHerbsSub],
      adapto: [t().planAdapto, t().planAdaptoSub]
    });

    ranked.forEach(r => {
      if (!r.reasons.length) return;
      const host = el.planResults.querySelector('[data-id="' + r.item.id + '"] .card-open');
      if (!host) return;
      const why = document.createElement('span');
      why.className = 'why';
      why.textContent = t().because + ' ' + r.reasons.slice(0, 2).join(' · ');
      host.appendChild(why);
    });

    el.planActions.innerHTML =
      '<button type="button" class="btn-primary" id="plan-browse">' + t().planBrowse + svg('arrow') + '</button>' +
      '<button type="button" class="btn-text" id="plan-again">' + t().planAgain + '</button>';
    el.planActions.querySelector('#plan-browse').addEventListener('click', () => go({ view: 'home' }));
    el.planActions.querySelector('#plan-again').addEventListener('click', () => go({ view: 'quiz', step: 0, answers: {} }));
  }

  /* ── world ── */
  /* a short lesson at the top of a world, where the category itself needs explaining */
  const WORLD_NOTE = {
    herbs: {
      cs: { lead: 'Adaptogen není každá bylina. Aby se tak směla nazývat, musí splnit tři podmínky — určil je v roce 1968 farmakolog Israel Brekhman.',
            items: [{ n: 'Netoxický', d: 'Bezpečný i při dlouhodobém užívání.' },
                    { n: 'Nespecifický', d: 'Nepomáhá na jednu potíž, ale na zátěž jako takovou.' },
                    { n: 'Obousměrný', d: 'Vyčerpanou ženu povzbudí, přetaženou zklidní.' }],
            foot: 'Působí přes osu hypotalamus – hypofýza – nadledviny, takže se jejich účinek pozná po týdnech, ne po jedné dávce.' },
      en: { lead: 'Not every herb is an adaptogen. To earn the name it has to meet three conditions, set out in 1968 by the pharmacologist Israel Brekhman.',
            items: [{ n: 'Non-toxic', d: 'Safe even in long-term use.' },
                    { n: 'Non-specific', d: 'It does not treat one complaint but load itself.' },
                    { n: 'Bidirectional', d: 'It lifts you when depleted and settles you when wired.' }],
            foot: 'They work through the hypothalamic–pituitary–adrenal axis, so the effect shows over weeks rather than after a single dose.' } },
    cycle: {
      cs: { lead: 'Estrogen a progesteron nekolísají samy — berou s sebou teplotu, náladu i to, jak tělo hospodaří s cukrem a železem.',
            items: [{ n: 'Pevná druhá půlka', d: 'Luteální fáze trvá vždy kolem 12 dnů.' },
                    { n: 'Proměnlivá první', d: 'Delší nebo kratší cyklus mění jen tu první polovinu.' },
                    { n: 'Předvídatelný posun', d: 'Proto roste potřeba železa po menstruaci a hořčíku před ní.' }],
            foot: '' },
      en: { lead: 'Estrogen and progesterone do not move alone — they take temperature, mood and the handling of sugar and iron with them.',
            items: [{ n: 'A fixed second half', d: 'The luteal phase always runs about 12 days.' },
                    { n: 'A variable first half', d: 'A longer or shorter cycle changes only the first half.' },
                    { n: 'A predictable shift', d: 'Hence more iron after a period and more magnesium before one.' }],
            foot: '' } }
  };

  function renderWorld() {
    const world = WORLD_MAP[state.world];
    el.worldBack.innerHTML = svg('back') + '<span>' + t().back + '</span>';
    el.worldTitle.style.setProperty('--c', world.color);
    el.worldTitle.innerHTML =
      '<div><h2>' + world[lang].name + '</h2><p>' + world[lang].desc + '</p></div>';

    const note = WORLD_NOTE[world.id];
    if (!note) el.worldNote.innerHTML = '';
    else {
      const n = note[lang];
      el.worldNote.innerHTML = '<p class="note-lead">' + n.lead + '</p>' +
        '<div class="note-grid">' + n.items.map(function (x, i) {
          return '<div class="note-item"><span class="note-num">' + (i + 1) + '</span>' +
            '<b>' + x.n + '</b><span>' + x.d + '</span></div>';
        }).join('') + '</div>' +
        (n.foot ? '<p class="note-foot">' + n.foot + '</p>' : '');
    }
    el.worldNote.style.setProperty('--c', world.color);

    el.topics.innerHTML = '';
    TOPICS.filter(x => x.world === world.id).forEach((topic, ti) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'topic';
      b.style.setProperty('--c', world.color);
      const sub = topic[lang].sub || '';
      b.innerHTML =
        '<span class="topic-glyph">' + disc(world.color) + '</span>' +
        '<span class="topic-name">' + topic[lang].name + '</span>' +
        (sub ? '<span class="topic-sub">' + sub + '</span>' : '');
      b.addEventListener('click', () => go({ view: 'results', topic: topic.id, savedOnly: false, query: '' }));
      el.topics.appendChild(b);
    });

    const inWorld = ITEMS.filter(x => x.topics.some(tid => TOPIC_MAP[tid].world === world.id)).length;
    el.showall.innerHTML = '<span>' + t().showAll + ' · ' + inWorld + '</span>' + svg('arrow');
    el.showall.onclick = () => go({ view: 'results', topic: null, savedOnly: false, query: '' });
  }

  /* ── results ── */
  /* diacritic-insensitive search across both languages */
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const terms = (q) => norm(q).split(/[^a-z0-9]+/).filter(function (x) { return x.length > 0; });
  /* a token matches only at the start of a word, so "d3" will not match "dávka" */
  const hits = function (hay, q) {
    const w = terms(q);
    if (!w.length) return false;
    const words = hay.split(/[^a-z0-9]+/);
    return w.every(function (x) {
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        /* a single letter must be a whole word, so "vit d" does not reach "drmek" */
        if (x.length === 1) { if (w === x) return true; continue; }
        if (w.indexOf(x) === 0) return true;
        /* the plural or a case ending: "vitaminy" over "vitamin" */
        if (x.length >= 4 && w.length >= 4 && x.indexOf(w) === 0) return true;
      }
      return false;
    });
  };

  const ALIAS = {
    amalaki: 'amalaki amla indicky angrest phyllanthus emblica vitamin c rasajana triphala',
    eleuthero: 'eleuthero sibirsky zensen eleutherococcus adaptogen vydrz vytrvalost',
    ginseng: 'zensen ginseng panax ginsenosidy energie unava adaptogen',
    tulsi: 'tulsi bazalka posvatna holy basil ocimum stres uzkost adaptogen',
    licorice: 'lekorice licorice glycyrrhiza dgl glycyrrhizin nadledviny zaludek',
    schisandra: 'klanopraska schisandra pet chuti jatra pozornost adaptogen',
    shilajit: 'shilajit mumio fulvova kyselina mitochondrie unava adaptogen',
    'he-shou-wu': 'he shou wu foti fo-ti polygonum vlasy dlouhovekost adaptogen',
    guduchi: 'guduchi tinospora amrita imunita jatra adaptogen',
    astragalus: 'kozinec astragalus huang qi imunita srdce adaptogen',
    mucuna: 'mucuna sametove boby velvet bean ldopa dopamin nalada adaptogen',
    jiaogulan: 'jiaogulan gynostemma bylina nesmrtelnosti obeh metabolismus adaptogen',
    magnesium: 'horcik magnesium mg krece migrena',
    'vitamin-d3': 'vitamin vit d d3 cholekalciferol slunce kosti zima',
    'vitamin-c': 'vitamin vit c kyselina askorbova',
    'vitamin-a': 'vitamin vit a retinol beta karoten',
    b12: 'vitamin vit b12 kobalamin b-12 b 12',
    b6: 'vitamin vit b6 pyridoxin p5p b-6 b 6',
    folate: 'kyselina listova folat folic b9 methylfolat mthfr',
    iron: 'zelezo iron ferritin anemie hemoglobin',
    calcium: 'vapnik calcium ca kosti osteoporoza',
    zinc: 'zinek zinc zn',
    iodine: 'jod iodine stitna zlaza',
    selenium: 'selen selenium stitna zlaza',
    k2: 'vitamin vit k k2 mk-7 menachinon',
    'omega-3': 'omega 3 omega-3 rybi olej dha epa',
    coq10: 'koenzym q10 coq10 ubichinol ubiquinol',
    probiotics: 'probiotika laktobacily mikrobiom',
    collagen: 'kolagen collagen peptidy',
    biotin: 'biotin b7 vlasy nehty',
    choline: 'cholin choline',
    inositol: 'inositol myo-inositol pcos',
    creatine: 'kreatin creatine monohydrat',
    protein: 'bilkoviny protein syrovatka',
    electrolytes: 'elektrolyty sodik draslik ionty',
    melatonin: 'melatonin spanek',
    'l-theanine': 'l-theanin theanin zeleny caj',
    ashwagandha: 'ashwagandha vitanie adaptogen',
    rhodiola: 'rozchodnice rhodiola adaptogen',
    maca: 'maca peru libido',
    vitex: 'vitex drmek chasteberry pms',
    'black-cohosh': 'plosticnik black cohosh navaly',
    sage: 'salvej sage poceni',
    epo: 'pupalka evening primrose gla',
    'red-clover': 'cerveny jetel red clover izoflavony',
    shatavari: 'shatavari ajurveda',
    ginger: 'zazvor ginger nevolnost',
    saffron: 'safran saffron pms nalada',
    nac: 'nac n-acetylcystein glutathion pcos',
    cranberry: 'brusinky cranberry mocove cesty uti',
    'd-mannose': 'd-manoza mannose mocove cesty uti'
  };


  /* the words women actually type — symptoms, lay names, conditions — merged
     into the search index on top of the names above */
  const SEARCH_WORDS = {
    'vitamin-d3': 'slunce zima kosti imunita nalada unava deprese smutek sad kalcidiol',
    magnesium: 'krece migrena bolest hlavy spanek uzkost zacpa bouchani srdce stres svaly napeti skubani ocniho vicka',
    iron: 'unava vypadavani vlasu bledost anemie chudokrevnost silna menstruace zavrate dusnost ferritin lamave nehty',
    'omega-3': 'zanet srdce mozek sucha kuze oci nalada triglyceridy epa dha rybi olej klouby',
    b12: 'unava mraveni brneni veganstvi vegetarianstvi pamet anemie kobalamin nervy metformin',
    protein: 'svaly sytost hubnuti regenerace bilkoviny hlad vlasy nehty sarkopenie',
    folate: 'tehotenstvi plodnost kyselina listova nervova trubice homocystein pred otehotnenim',
    creatine: 'sila vykon svaly mozek pamet trenink posilovna',
    calcium: 'kosti osteoporoza zuby krece menopauza hustota kosti zlomeniny',
    'vitamin-c': 'imunita kolagen pokozka nachlazeni rymá zelezo vstrebavani antioxidant dasne',
    zinc: 'akne imunita vlasy nehty hojeni chut cuch pupinky',
    b6: 'pms nalada nespavost zadrzovani vody pyridoxin serotonin podrazdenost nevolnost',
    iodine: 'stitna zlaza hashimoto unava tehotenstvi metabolismus struma',
    choline: 'jatra mozek tehotenstvi pamet steatoza',
    k2: 'kosti cevy vapnik mk7 kalcifikace arterie',
    collagen: 'pokozka vrasky klouby vlasy nehty pruznost celulitida',
    biotin: 'vlasy nehty pokozka rust vlasu',
    probiotics: 'strevo nadymani traveni imunita mikrobiom prujem antibiotika kvasinky kandida',
    coq10: 'energie srdce statiny mitochondrie plodnost vajicka ubichinol ubichinon unava',
    selenium: 'stitna zlaza hashimoto imunita antioxidant protilatky',
    inositol: 'pcos inzulin cyklus ovulace plodnost akne ochlupeni cukr',
    'l-theanine': 'klid uzkost stres soustredeni caj nervozita trema',
    melatonin: 'spanek nespavost jetlag usinani buzeni v noci smena',
    nad: 'energie mitochondrie starnuti nmn nr nikotinamid ribosid unava bunecna energie',
    pqq: 'mitochondrie energie mozek spanek pyrrolochinolin unava',
    ala: 'cukr nervy antioxidant neuropatie kyselina alfa lipoova inzulin brneni',
    glycine: 'spanek kolagen jatra klid aminokyselina telesna teplota',
    taurine: 'srdce energie oci nervy tlak vytrvalost',
    berberine: 'cukr pcos inzulin cholesterol glykemie metformin',
    ginger: 'nevolnost krece traveni zanet zazvor tehotenska nevolnost bolestiva menstruace',
    saffron: 'nalada pms chut deprese safran uzkost',
    nac: 'jatra pcos plodnost hlen antioxidant acetylcystein glutation dychaci cesty',
    cranberry: 'mocove cesty uti brusinky zanet mechyre pale nis',
    'd-mannose': 'mocove cesty uti mechyr opakovane zanety',
    'vitamin-a': 'pokozka akne oci imunita retinol sero vidění',
    electrolytes: 'krece pot horko trenink sodik draslik dehydratace hypotonie',
    reishi: 'spanek stres imunita lingzhi klid jatra houba adaptogen',
    'lions-mane': 'pamet nervy soustredeni koralovec mozek ngf houba mlha v hlave',
    cordyceps: 'vydrz energie kyslik plice sport houba vytrvalost',
    tremella: 'pokozka hydratace vrasky vlasy houba stribrne ucho sucha plet',
    chaga: 'imunita antioxidant zanet briza houba',
    'turkey-tail': 'imunita strevo rekonvalescence outkovka houba psk',
    shiitake: 'imunita cholesterol strevo houba',
    maitake: 'imunita cukr hormony pcos houba',
    poria: 'spanek otoky traveni fuling houba neklid',
    ashwagandha: 'stres spanek kortizol uzkost vyhoreni napeti ksm66',
    rhodiola: 'vyhoreni unava soustredeni vykon rozchodnice vycerpani',
    maca: 'libido nalada energie hormony chut na sex',
    vitex: 'pms cyklus drmek prolaktin nepravidelny cyklus kratka luteani faze',
    'black-cohosh': 'navaly menopauza plosticnik nocni poceni prechod',
    sage: 'poceni navaly salvej nocni poceni prechod',
    epo: 'prsa pms pupalka citliva prsa bolestiva prsa',
    'red-clover': 'navaly menopauza jetel izoflavony prechod',
    shatavari: 'hormony laktace kojeni suchost menopauza plodnost',
    amalaki: 'plet imunita antioxidant vitamin c vlasy',
    eleuthero: 'vydrz regenerace imunita sport unava',
    ginseng: 'energie soustredeni imunita vycerpani libido',
    tulsi: 'stres uzkost spanek klid napeti',
    licorice: 'zaludek vyceprani sliznice pálení žáhy nadledviny',
    schisandra: 'jatra pozornost plet vykon',
    shilajit: 'unava mitochondrie mineraly energie',
    'he-shou-wu': 'vlasy sediny dlouhovekost krev',
    guduchi: 'imunita jatra zanety',
    astragalus: 'imunita srdce energie nachlazeni',
    mucuna: 'nalada motivace dopamin chut do zivota',
    jiaogulan: 'obeh metabolismus vykon cukr'
  };
  Object.keys(SEARCH_WORDS).forEach(function (k) {
    ALIAS[k] = (ALIAS[k] ? ALIAS[k] + ' ' : '') + SEARCH_WORDS[k];
  });

  const GROUPS = {
    'vitamin vitaminy vitamins': ['vitamin-d3', 'vitamin-c', 'vitamin-a', 'b12', 'b6', 'folate', 'k2', 'biotin'],
    'mineral mineraly minerals stopovy prvek': ['magnesium', 'iron', 'calcium', 'zinc', 'iodine', 'selenium', 'electrolytes'],
    'bylina byliny bylinky rostlina herb herbs': ['ginger', 'saffron', 'vitex', 'black-cohosh', 'sage', 'epo',
      'red-clover', 'berberine', 'licorice', 'tulsi', 'shatavari', 'amalaki', 'guduchi', 'astragalus',
      'he-shou-wu', 'schisandra', 'eleuthero', 'ginseng', 'rhodiola', 'maca', 'ashwagandha', 'jiaogulan', 'mucuna'],
    'houba houby medicinalni mushroom mushrooms': ['reishi', 'lions-mane', 'cordyceps', 'tremella', 'chaga',
      'turkey-tail', 'shiitake', 'maitake', 'poria'],
    'aminokyselina aminokyseliny bilkoviny amino acid': ['protein', 'creatine', 'glycine', 'taurine', 'nac', 'collagen'],
    'tuk tuky mastne kyseliny fat omega': ['omega-3'],
    'mitochondrie bunecna energie cell': ['nad', 'pqq', 'coq10', 'ala', 'shilajit']
  };
  Object.keys(GROUPS).forEach(function (words) {
    GROUPS[words].forEach(function (id) { ALIAS[id] = (ALIAS[id] ? ALIAS[id] + ' ' : '') + words; });
  });
  ITEMS.forEach(function (it) {
    ALIAS[it.id] = (ALIAS[it.id] ? ALIAS[it.id] + ' ' : '') + 'doplnek doplnky suplement supplement';
  });

  function haystack(item) {
    return norm([
      item.cs.name, item.en.name, item.cs.blurb, item.en.blurb, item.cs.note,
      ALIAS[item.id] || '',
      item.topics.map(x => TOPIC_MAP[x].cs.name + ' ' + TOPIC_MAP[x].en.name).join(' ')
    ].join(' '));
  }

  /* the name and the search words we keep for it are a direct hit; a topic
     it belongs to is weaker; a passing mention in the description weakest */
  function relevance(item, q) {
    if (!q) return 0;
    const keys = HELPS[item.id] ? HELPS[item.id].cs.join(' ') + ' ' + HELPS[item.id].en.join(' ') : '';
    if (hits(norm(item.cs.name + ' ' + item.en.name + ' ' + (ALIAS[item.id] || '') + ' ' + keys), q)) return 3;
    if (hits(norm(item.topics.map(x => TOPIC_MAP[x].cs.name + ' ' + TOPIC_MAP[x].en.name).join(' ')), q)) return 2;
    return 1;
  }

  /* direct hits and topic hits are both worth showing, strongest first; a word
     that merely appears in a description only counts when nothing better matched */
  function byRelevance(list, q) {
    if (!q) return list;
    const scored = list.map(function (i) { return { i: i, s: relevance(i, q) }; });
    const solid = scored.filter(function (x) { return x.s >= 2; });
    const keep = solid.length ? solid : scored;
    keep.sort(function (a, b) { return b.s - a.s; });
    return keep.map(function (x) { return x.i; });
  }

  function topicHits(q) {
    if (!q) return [];
    return TOPICS.filter(function (t) {
      return hits(norm(t.cs.name + ' ' + t.en.name + ' ' + (t.cs.sub || '') + ' ' + (t.en.sub || '')), q);
    }).slice(0, 6);
  }

  function matches(item) {
    if (state.savedOnly && !saved.has(item.id)) return false;
    if (state.query) {
      if (!hits(haystack(item), state.query)) return false;
    }
    if (state.topic) return item.topics.includes(state.topic);
    if (state.world && state.world !== 'cycle') return item.topics.some(x => TOPIC_MAP[x].world === state.world);
    return true;
  }

  function renderResults() {
    let color = 'var(--accent)', title = '', sub = '';
    if (state.savedOnly) { title = t().savedTitle; sub = t().savedSub; }
    else if (state.query) { title = t().searchTitle; sub = t().searchSub; color = 'var(--teal)'; }
    else if (state.topic) {
      const topic = TOPIC_MAP[state.topic];
      title = topic[lang].name; sub = WORLD_MAP[topic.world][lang].name; color = topicColor(state.topic);
    } else if (state.world) {
      const world = WORLD_MAP[state.world];
      title = world[lang].name; sub = world[lang].desc; color = world.color;
    }
    el.resultsBack.innerHTML = svg('back') + '<span>' + t().back + '</span>';
    el.resultsTitle.style.setProperty('--c', color);
    el.resultsTitle.innerHTML =
      '<div><h2>' + title + '</h2><p>' + sub + '</p></div>';
    renderTiersInto(el.resultsBody, ITEMS.filter(matches));
  }

  /* ── sheet ── */
  let lastFocus = null;

  function openSheet(item) {
    lastFocus = document.activeElement;
    openItemId = item.id;
    syncHash(true);
    const color = itemColor(item);
    const tags = item.topics.map(tid =>
      '<button type="button" class="tag" data-topic="' + tid + '">' +
      dot(color) + TOPIC_MAP[tid][lang].name + '</button>').join('');
    const isSaved = saved.has(item.id);
    const foodLine = item.food === 'with' ? t().withFood : item.food === 'empty' ? t().onEmpty : '';

    clearTimeout(sheetWipe);
    el.sheet.style.setProperty('--c', color);
    el.sheet.innerHTML =
      '<div class="sheet-top">' +
        '<span class="sheet-glyph">' + disc(color) + '</span>' +
        '<h2 id="sheet-title">' + item[lang].name + '</h2>' +
        '<button type="button" class="sheet-close" aria-label="' + t().close + '">' + svg('close') + '</button>' +
      '</div>' +
      '<div class="dose-panel"><span class="meta-label">' + t().dose + '</span>' + statTiles(item) +
        '<div class="dose-note">' + item.d.v + ' ' + item.d.u + ' ' + t()[item.d.per] +
        (foodLine ? ' · ' + foodLine : '') + '</div></div>' +
      safetyBlock(item) +
      /* the caution belongs with the dose, not stranded between two accordions */
      '<div class="note-box">' + svg('info') + '<div class="note-lines">' +
        '<strong>' + t().caution + '</strong>' +
        sentences(item[lang].note).map(function (x) { return '<p>' + x + '</p>'; }).join('') +
      '</div></div>' +
      /* then: what it does → what it is for → where to get it → how to take it
         → what to check in the shop → and the deeper reading last */
      '<details class="sheet-sec" open><summary class="sec-head">' + t().whatLabel + '</summary>' +
        helpsRow(item, 'helps helps-lg') +
        whatList(item) + '</details>' +
      '<details class="sheet-sec"><summary class="sec-head">' + t().helpsWith + '</summary><div class="tag-row">' + tags + '</div></details>' +
      foodBlock(item) + formsBlock(item) + buyBlock(item) +
      '<details class="sheet-sec persp"><summary class="sec-head">' + t().perspectives + '</summary>' +
        '<div class="persp-tabs" role="tablist">' +
          PERSPECTIVES.map((p, i) => '<button type="button" class="persp-tab" role="tab" data-p="' + p.id +
            '" style="--pc:' + p.color + '" aria-selected="' + (i === 0) + '">' + svg(p.icon) +
            '<span>' + t()[p.label] + '</span></button>').join('') +
        '</div><div class="persp-body" id="persp-body"></div></details>' +
      '<button type="button" class="sheet-save" aria-pressed="' + isSaved + '">' + svg('bookmark') +
        '<span>' + (isSaved ? t().saved : t().save) + '</span></button>';

    el.scrim.dataset.open = 'true';
    document.body.style.overflow = 'hidden';

    const perspBody = el.sheet.querySelector('#persp-body');
    const showPersp = (pid) => {
      const p = PERSPECTIVES.find(x => x.id === pid);
      const text = (PERSP[item.id] && PERSP[item.id][lang]) ? PERSP[item.id][lang][pid] : '';
      perspBody.style.setProperty('--pc', p.color);
      const cites = (pid === 'biohack' && CITED[item.id]) ? CITED[item.id] : [];
      perspBody.innerHTML = '<span class="lbl">' + t()[p.sub] + '</span>' +
        '<div class="persp-points">' + sentences(text).map(function (x) {
          return '<div class="persp-point"><span class="pp-dot" style="--pc:' + p.color + '"></span><p>' + x + '</p></div>';
        }).join('') + '</div>' +
        (cites.length ? '<div class="cited"><span class="cited-label">' + t().citedLabel + '</span>' +
          cites.map(expertLink).join('') + '</div>' : '');
      el.sheet.querySelectorAll('.persp-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.p === pid)));
    };
    el.sheet.querySelectorAll('.persp-tab').forEach(b => b.addEventListener('click', () => showPersp(b.dataset.p)));
    showPersp('clinical');

    el.sheet.querySelector('.sheet-close').addEventListener('click', closeSheet);
    el.sheet.querySelectorAll('.tag').forEach(tag => {
      tag.addEventListener('click', () => {
        const tid = tag.dataset.topic;
        closeSheet();
        el.search.value = '';
        el.heroSearch.value = '';
        go({ view: 'results', world: TOPIC_MAP[tid].world, topic: tid, query: '', savedOnly: false });
      });
    });
    const saveBtn = el.sheet.querySelector('.sheet-save');
    saveBtn.addEventListener('click', () => {
      if (saved.has(item.id)) saved.delete(item.id); else saved.add(item.id);
      persist();
      const now = saved.has(item.id);
      saveBtn.setAttribute('aria-pressed', String(now));
      saveBtn.querySelector('span').textContent = now ? t().saved : t().save;
      document.querySelectorAll('[data-id="' + item.id + '"] .bookmark')
        .forEach(m => m.setAttribute('aria-pressed', String(now)));
    });
    el.sheet.querySelector('.sheet-close').focus();
  }

  let sheetWipe = null;
  function closeSheet(silent) {
    openItemId = null;
    if (!silent) syncHash();
    el.scrim.dataset.open = 'false';
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    clearTimeout(sheetWipe);
    sheetWipe = setTimeout(function () {
      if (!openItemId) el.sheet.innerHTML = '';
    }, 350);
  }

  el.scrim.addEventListener('click', (e) => { if (e.target === el.scrim) closeSheet(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.scrim.dataset.open === 'true') closeSheet(); });

  /* ── controls ── */
  const goHome = () => {
    trail.length = 0;
    el.search.value = ''; el.heroSearch.value = '';
    go({ view: 'home', world: null, topic: null, phase: null, query: '', savedOnly: false }, true);
  };
  el.homeLink.addEventListener('click', goHome);
  el.guideCta.addEventListener('click', () => go({ view: 'quiz', step: 0, answers: {} }));
  el.planBack.addEventListener('click', () => go({ view: 'quiz', step: QUESTIONS.length - 1 }, true));
  el.worldBack.addEventListener('click', goBack);
  el.cycleBack.addEventListener('click', goBack);
  el.resultsBack.addEventListener('click', goBack);
  el.search.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    state.query = q;
    if (q) { Object.assign(state, { view: 'results', savedOnly: false, topic: null, world: null }); render(); }
    else goHome();
  });
  el.heroSearch.addEventListener('input', (e) => {
    state.query = e.target.value.trim().toLowerCase();
    Object.assign(state, { view: 'home', world: null, topic: null, savedOnly: false });
    el.search.value = e.target.value;
    render();
  });
  el.savedBtn.addEventListener('click', () => {
    const on = !state.savedOnly;
    el.search.value = ''; el.heroSearch.value = '';
    go({ view: on ? 'results' : 'home', savedOnly: on, query: '', topic: null, world: null });
  });
  document.querySelectorAll('.segmented button').forEach(btn => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      document.querySelectorAll('.segmented button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
      if (el.scrim.dataset.open === 'true') closeSheet();
      render();
    });
  });

  /* links shared before the move to real paths still carry '#/...' — 
     rewrite them once so an old link lands on the right page */
  if (location.hash.indexOf('#/') === 0) {
    const legacy = location.hash.slice(1);
    if (legacy.length > 1) {
      const clean = legacy.replace(/\/+$/, '') + '/';
      history.replaceState(null, '', clean);
    } else {
      history.replaceState(null, '', '/');
    }
  }

  /* the crawler-readable copy of this route; the app replaces it */
  const pre = document.getElementById('prerender');
  if (pre) pre.remove();

  render();
  if (!applyHash()) syncHash();
  else if (openItemId) requestAnimationFrame(function () { el.scrim.dataset.open = 'true'; });
})();
