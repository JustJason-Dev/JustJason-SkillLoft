const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const nodes=new Map(),node=()=>({innerHTML:'',textContent:'',dataset:{},style:{setProperty(){}},addEventListener(){},querySelector(){return null},setAttribute(){},focus(){}});
const document={querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},addEventListener(){},body:node(),documentElement:node()};
const ctx=vm.createContext({document,window:{addEventListener(){}},console,crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,btoa,atob,location:{href:'https://example.com/skillloft/'},setTimeout:()=>0,clearTimeout:()=>{},confirm:()=>true,URL,Blob});
const files=['demo-pictures.js','activities.js','sharing.js','content.js','learning.js','qr.js','classroom.js','toolkit.js','app.js'];vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n').split('(async()=>{try{db=await openDB();')[0],ctx);
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('Object.keys(TYPES).length'),30);
const bad=run("extraSamples().map(a=>[a.title,validate(a),validate(normalize(a))]).filter(x=>x[1]||x[2])");assert.equal(bad.length,0,JSON.stringify(bad));
assert.equal(run("extraSamples().length"),25);
for(let i=0;i<25;i++){
 const title=run('extraSamples()['+i+'].title');
 try{
 run('draft=normalize(extraSamples()['+i+']);renderEditor();');
 assert.equal(run('screen.innerHTML.includes("Save activity")'),true);
 run('start(extraSamples()['+i+']);');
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
assert.equal(run("parsePack(makePack([samples()[0]],true,'Class activity'))[0].assignmentTitle"),'Class activity');
assert.equal(run("parsePack({format:'skillloft-activity-pack',version:1,activities:samples()}).length"),6);
assert.equal(run("parsePack(makePack(extraSamples())).length"),25);
assert.equal(run("decodePackLink(new URL(packLink(makePack([samples()[0]],true,'Assignment'))).hash.slice(6)).assignment.title"),'Assignment');
assert.equal(run("extraSamples().every(a=>printableRows(a).length>0)"),true);
assert.equal(run("(()=>{let a=extraSamples().find(x=>x.type==='clock');a.rows[0].minute=60;return !!validate(a)})()"),true);
assert.equal(run("(()=>{let a=extraSamples().find(x=>x.type==='shopping');a.rows[0].budget=1;return !!validate(a)})()"),true);
console.log('PASS: 30 types, all new editors and sample playback, pack roundtrip, legacy imports, embedded assignment link, printable content, invalid inputs.');
