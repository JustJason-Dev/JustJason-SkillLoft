const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const nodes=new Map(),node=()=>({innerHTML:'',textContent:'',dataset:{},style:{setProperty(){}},addEventListener(){},querySelector(){return null},setAttribute(){},focus(){}});
const document={querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},addEventListener(){},body:node(),documentElement:node()};
const ctx=vm.createContext({document,window:{addEventListener(){}},console,crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,btoa,atob,location:{href:'https://example.com/skillloft/'},setTimeout:()=>0,clearTimeout:()=>{},confirm:()=>true,URL,Blob});
const files=['demo-pictures.js','activities.js','sharing.js','content.js','learning.js','qr.js','classroom.js','toolkit.js','app.js'];vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n').split('(async()=>{try{db=await openDB();')[0],ctx);
const run=s=>vm.runInContext(s,ctx);
const bad=run("defaultLibrary().map(a=>[a.title,validate(a),validate(normalize(a))]).filter(x=>x[1]||x[2])");
assert.equal(bad.length,0,JSON.stringify(bad));
const counts=run("defaultLibrary().reduce((out,a)=>{const row=out[a.category]??={};row[a.difficulty]=(row[a.difficulty]||0)+1;return out},{})");
console.log("TOPIC DISTRIBUTION",JSON.stringify(counts,null,2));
console.log("TOTAL",run("defaultLibrary().length"),"ITEMS",run("defaultLibrary().reduce((n,a)=>n+a.rows.length,0)"));
assert.equal(run("defaultLibrary().length"),run("mergeDefaults([],defaultLibrary()).items.length"));
for(let i=0;i<run("defaultLibrary().length");i++){
 const title=run('defaultLibrary()['+i+'].title');
 try{
 run('draft=normalize(defaultLibrary()['+i+']);renderEditor();');
 assert.equal(run('screen.innerHTML.includes("Save activity")'),true);
 run('start(defaultLibrary()['+i+']);');
 run(`for(let guard=0;guard<150&&!play.complete;guard++){
 const t=play.a.type,r=play.a.rows[play.step],e=play.extra;
 if(!isSpecial(t)){answer(correctIndex());next();continue;}
 if(t==='memory'){const m=e.memory;for(let i=0;i<m.cards.length;i++){if(m.matched.includes(i))continue;const j=m.cards.findIndex((x,k)=>k!==i&&x.pair===m.cards[i].pair);extraPlayAction('memory-flip',i);extraPlayAction('memory-flip',j);}}
 else if(reviewTypes.includes(t)){extraPlayAction('reveal');extraPlayAction('review-done');}
 else if(regionTypes.includes(t)){extraPlayAction('region-choice',e.regions.indexOf(r.target));}
 else if(branchTypes.includes(t)){extraPlayAction('branch',r.options.findIndex(o=>o.appropriate));}
 else if(t==='tracing'){while(!play.solved)extraPlayAction('trace-next');}
 else if(t==='money'){let guard=200;while(e.total<r.amount&&guard--){const i=r.denoms.findIndex(d=>d<=r.amount-e.total);extraPlayAction('cash',i);}extraPlayAction('check-special');}
 else if(t==='clock'){e.hour=r.hour;e.minute=r.minute;extraPlayAction('check-special');}
 else if(t==='shopping'){r.products.forEach((v,i)=>{if(v.needed)extraPlayAction('cart',i)});extraPlayAction('check-special');}
 else if(t==='calendar')extraPlayAction('calendar-day',r.day);
 if(!play.solved)throw new Error('not solved '+t);next();
 }`);
 assert.equal(run('play.complete'),true);console.log('PASS:',title);
 }catch(e){console.error('FAIL:',title);throw e;}
}

console.log("PASS: All default activities played to completion.");

assert.equal(Object.keys(counts).length,21);
for(const [topic,levels] of Object.entries(counts))for(const level of ['Beginner','Intermediate','Advanced','Expert','Master'])assert.ok(levels[level]>0,topic+' '+level);
assert.equal(run("(()=>{let a=samples()[0],b=clone(a);b.id=uid();b.title='Teacher custom';b.rows[0].prompt='My question';let result=upgradeLibrary([a,b]);return result.items[0].id===a.id&&result.items[0].difficulty==='Beginner'&&result.items[1]===b&&result.items.length===217&&mergeDefaults(result.items).added.length===0})()"),true);
assert.equal(run("(()=>{activities=defaultLibrary();mode='educator';resetLibraryFilters();return filteredActivities().length})()"),216);
assert.equal(run("(()=>{topicFilter='Money & shopping';difficultyFilter='Advanced';return filteredActivities().length})()"),3);
assert.equal(run("(()=>{search='nonexistent search string';return filteredActivities().length})()"),0);
assert.equal(run("(()=>{resetLibraryFilters();sortMode='difficulty';let levels=filteredActivities().map(levelOf);return levels.every((x,i)=>!i||LEVELS.indexOf(x)>=LEVELS.indexOf(levels[i-1]))})()"),true);
assert.equal(run("(()=>{resetLibraryFilters();sortMode='topic';let ts=filteredActivities().map(topicOf);return ts.every((x,i)=>!i||x.localeCompare(ts[i-1])>=0)})()"),true);
assert.equal(run("(()=>{mode='educator';renderLibrary();return (document.querySelector('#cards').innerHTML.match(/<article class=\"card\">/g)||[]).length})()"),36);
assert.equal(run("(()=>{shownLimit=72;renderCards();return (document.querySelector('#cards').innerHTML.match(/<article class=\"card\">/g)||[]).length})()"),72);
assert.equal(run("parsePack(makePack(defaultLibrary())).length"),216);
assert.equal(run("parsePack(makePack(defaultLibrary())).every(a=>LEVELS.includes(a.difficulty))"),true);
console.log("PASS: All topic/level combinations, filtering, sorting, incremental rendering, safe upgrade, full library pack roundtrip.");

assert.equal(run("higherLevelSamples().length"),42);
assert.equal(run("higherLevelSamples().every(a=>a.rows.length===4&&a.rows.every(r=>r.options.length===4&&new Set(r.options.map(o=>o.text)).size===4))"),true);
assert.equal(run("levelLabel('Expert')"),'4/5 · Expert');
assert.equal(run("levelLabel('Master')"),'5/5 · Master');
assert.equal(run("(()=>{resetLibraryFilters();difficultyFilter='Expert';return filteredActivities().length})()"),21);
assert.equal(run("(()=>{resetLibraryFilters();difficultyFilter='Master';return filteredActivities().length})()"),21);
assert.equal(run("(()=>{resetLibraryFilters();topicFilter='Money & shopping';difficultyFilter='Master';return filteredActivities().length})()"),1);
assert.equal(run("(()=>{let old=defaultLibrary().filter(a=>!['Expert','Master'].includes(a.difficulty));old[0].title='Teacher-edited original';let result=upgradeLibrary(old);return old.every((a,i)=>result.items[i]===a)&&result.added.filter(a=>['Expert','Master'].includes(a.difficulty)).length===42&&mergeDefaults(result.items).added.length===0})()"),true);
console.log("PASS: Expert and Master distinct content, 4-option questions, rank labels, filtering and non-destructive upgrade.");
