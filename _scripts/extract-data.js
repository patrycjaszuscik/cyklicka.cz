var src = readFile("/tmp/data.js");
var f = new Function(src + "\n return {ITEMS:ITEMS, TOPICS:TOPICS, WORLDS:WORLDS, CYCLE:CYCLE, ROUTE:ROUTE, WHAT:(typeof WHAT!=='undefined'?WHAT:{}), HELPS:(typeof HELPS!=='undefined'?HELPS:{}), FOOD:(typeof FOOD!=='undefined'?FOOD:{}), EVIDENCE:(typeof EVIDENCE!=='undefined'?EVIDENCE:{}), PREG:(typeof PREG!=='undefined'?PREG:{}), TOPIC_MAP:TOPIC_MAP, WORLD_MAP:WORLD_MAP};");
var D = f();
var out = [];
function esc(s){ return String(s==null?'':s); }

/* one entry per route we want Google to be able to land on */
D.ITEMS.forEach(function(it){
  var what = D.WHAT[it.id] ? D.WHAT[it.id].cs : it.cs.blurb;
  var keys = D.HELPS[it.id] ? D.HELPS[it.id].cs : [];
  var food = D.FOOD[it.id] || null;
  out.push({
    path: 'doplnek/' + it.id,
    kind: 'item',
    name: it.cs.name,
    blurb: it.cs.blurb,
    note: it.cs.note,
    dose: it.d.v + ' ' + it.d.u,
    keys: keys,
    what: what,
    preg: D.PREG[it.id] || '',
    ev: (D.EVIDENCE[it.id] ? D.EVIDENCE[it.id].cs : ''),
    topics: it.topics.map(function(t){ return D.TOPIC_MAP[t] ? D.TOPIC_MAP[t].cs.name : t; }),
    food: food ? { unit: food.u, need: food.need, rows: food.cs } : null
  });
});
D.TOPICS.forEach(function(t){
  var items = D.ITEMS.filter(function(i){ return i.topics.indexOf(t.id) >= 0; });
  out.push({
    path: 'tema/' + t.id,
    kind: 'topic',
    name: t.cs.name,
    sub: t.cs.sub || '',
    world: D.WORLD_MAP[t.world] ? D.WORLD_MAP[t.world].cs.name : '',
    items: items.map(function(i){
      return { id: i.id, name: i.cs.name, blurb: i.cs.blurb,
               keys: D.HELPS[i.id] ? D.HELPS[i.id].cs : [] };
    })
  });
});
D.WORLDS.forEach(function(w){
  var ts = D.TOPICS.filter(function(t){ return t.world === w.id; });
  out.push({ path: 'oblast/' + w.id, kind: 'world', name: w.cs.name, desc: w.cs.desc,
    topics: ts.map(function(t){ return { id: t.id, name: t.cs.name }; }) });
});
D.CYCLE.forEach(function(p){
  out.push({ path: 'cyklus/faze/' + p.id, kind: 'phase', name: p.cs.name,
    season: p.cs.season, body: p.cs.body, need: p.cs.need,
    items: p.items.map(function(id){ var i = D.ITEMS.filter(function(x){return x.id===id;})[0]; return i ? i.cs.name : id; }) });
});
out.push({ path: 'cyklus', kind: 'cycle', name: 'Měsíční cyklus',
  desc: 'Čtyři fáze cyklu a co tělo v každé z nich potřebuje.',
  topics: D.CYCLE.map(function(p){ return { id: p.id, name: p.cs.name }; }) });

print(JSON.stringify(out));
