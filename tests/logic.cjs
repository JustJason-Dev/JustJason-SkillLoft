const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const nodes=new Map();const node=()=>({innerHTML:'',textContent:'',dataset:{},style:{setProperty(){}},addEventListener(){},querySelector(){return null},setAttribute(){},focus(){}});
const document={querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},addEventListener(){},body:node(),documentElement:node()};
const ctx=vm.createContext({document,window:{addEventListener(){}},console,crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,btoa,atob,location:{href:"https://example.test/skillloft/"},setTimeout:()=>0,clearTimeout:()=>{},confirm:()=>true,URL,Blob});
const source=fs.readFileSync('app.js','utf8').split('(async()=>{try{db=await openDB();')[0];
vm.runInContext(['demo-pictures.js','activities.js','sharing.js','content.js','learning.js','toolkit.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n'+source,ctx);
function run(code){return vm.runInContext(code,ctx)}
assert.equal(run("samples().length"),6);
assert.equal(run("samples().every(a=>validate(a)==='')"),true);
assert.equal(run("samples().every(a=>validate(normalize(a))==='')"),true);
assert.equal(run("validate(newDraft())!==''"),true);
assert.equal(run("validMedia({text:'test',emoji:'',image:'javascript:alert(1)'})"),false);
assert.equal(run("esc('<script>')"),'&lt;script&gt;');
for(let x=0;x<6;x++){assert.equal(run(`start(samples()[${x}]); while(!play.complete){const c=correctIndex();if(!play.order.find(x=>x.i===c))throw Error('missing answer');answer(c);if(!play.solved)throw Error('not solved');next();}play.complete`),true);}
assert.equal(run("start(samples()[0]); answer((correctIndex()+1)%3); !play.solved && play.wrong!==null"),true);
assert.equal(run("settings.errorless=true; start(samples()[0]); answer((correctIndex()+1)%3); !play.solved && play.wrong===null"),true);
assert.equal(run("settings.errorless=false; draft=normalize(samples()[0]);draft.rows[0].correct=99;validate(draft)!==''"),true);
assert.equal(run("draft=normalize(samples()[0]);draft.rows[0].options[0].image='https://evil.example/img';validate(draft)!==''"),true);
assert.equal(run("draft=normalize(samples()[2]);draft.rows[0].category=999;validate(draft)!==''"),true);
assert.equal(run("draft=normalize(samples()[0]);renderEditor();screen.innerHTML.includes('Answer choices')"),true);
assert.equal(run("renderSettings();screen.innerHTML.includes('Educator protection')"),true);
(async()=>{assert.notEqual(await run("hash('1234','salt')"),await run("hash('1235','salt')"));assert.notEqual(await run("hash('1234','other')"),await run("hash('1234','salt')"));console.log('PASS: six samples, five playback engines, wrong answers, errorless behavior, pack normalization, validation, malicious URL rejection, basic rendering and PIN hash.');})().catch(e=>{console.error(e);process.exit(1)});
