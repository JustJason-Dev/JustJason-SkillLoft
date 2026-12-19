const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const nodes=new Map(),node=()=>({innerHTML:'',textContent:'',dataset:{},style:{setProperty(){}},addEventListener(){},querySelector(){return null},querySelectorAll(){return []},setAttribute(){},focus(){}});
const document={querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},addEventListener(){},body:node(),documentElement:node()};
const ctx=vm.createContext({document,window:{addEventListener(){}},console,crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,btoa,atob,location:{href:'https://example.com/skillloft/'},setTimeout:()=>0,clearTimeout:()=>{},confirm:()=>true,URL,Blob});
vm.runInContext(['demo-pictures.js','activities.js','sharing.js','content.js','learning.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').split('(async()=>{try{db=await openDB();')[0],ctx);
const run=s=>vm.runInContext(s,ctx);
(async()=>{
 await run(`(async()=>{const data=new Map();read=async k=>data.get(k);write=async(k,v)=>data.set(k,clone(v));activities=defaultLibrary();completedResults=[{activityId:'old',activityTitle:'Legacy',type:'choice',completed:true,attempts:2,successfulResponses:1,totalItems:1,finishedAt:new Date().toISOString()}];await initLearning();})()`);
 assert.equal(run('activeProfile().records.length'),1);
 assert.equal(run('workspace.paths.length'),6);
 assert.equal(run('workspace.paths.every(p=>p.steps.length===5)'),true);
 assert.equal(run('activities.length'),216);
 run(`const first=activeProfile();const second=makeProfile('Learner 02');second.prefs.theme='calm';second.prefs.speechRate=.65;second.prefs.preferredLevel='Master';workspace.profiles.push(second);const a=activities.find(a=>a.type==='choice'&&a.rows.length>=2);const path={id:uid(),title:'Test Path',description:'',sequential:true,threshold:100,steps:[{id:uid(),activityId:a.id},{id:uid(),activityId:a.id}]};workspace.paths.push(path);first.assigned.push(path.id);second.assigned.push(path.id);mode='learner';syncProfileSettings();`);
 assert.equal(run('canStartStep(path,1)'),false);
 // Wrong first response followed by correct with hint; does not unlock next.
 await run(`(async()=>{start(a,{pathId:path.id,stepId:path.steps[0].id});answer((correctIndex()+1)%play.order.length);answer(correctIndex());next();while(!play.complete){answer(correctIndex());next();}await pendingCompletion;})()`);
 assert.equal(run('first.records.length'),2);
 assert.equal(run('first.records[1].assistedCorrect'),1);
 assert.equal(run('pathStatus(path).count'),0);
 await run(`(async()=>{start(a,{pathId:path.id,stepId:path.steps[0].id});while(!play.complete){answer(correctIndex());next();}await pendingCompletion;})()`);
 assert.equal(run('pathStatus(path).count'),1);
 assert.equal(run('canStartStep(path,1)'),true);
 // Previewing is never logged.
 await run(`(async()=>{mode='educator';syncProfileSettings();start(a);while(!play.complete){answer(correctIndex());next();}await pendingCompletion;})()`);
 assert.equal(run('first.records.length'),3);
 // Profiles have distinct progress and preferences. Global PIN remains global.
 run("workspace.activeId=second.id;mode='learner';baseSettings.pin={hash:'hash',salt:'salt'};syncProfileSettings();");
 assert.equal(run('settings.theme'),'calm');assert.equal(run('settings.pin.hash'),'hash');assert.equal(run('activeProfile().records.length'),0);assert.equal(run('pathStatus(path).count'),0);
 run("settings.errorless=true;second.prefs.errorless=true;");
 await run(`(async()=>{start(a,{pathId:path.id,stepId:path.steps[0].id});while(!play.complete){answer(correctIndex());next();}await pendingCompletion;})()`);
 assert.equal(run('second.records[0].independentFirst'),0);assert.equal(run('second.records[0].assistedCorrect'),run('a.rows.length'));assert.equal(run('pathStatus(path).count'),0);
 assert.equal(run('first.records.length'),3);
 assert.equal(run('aggregateProgress(second.records).first'),run('a.rows.length'));
 assert.equal(run('aggregateProgress(second.records).independent'),0);
 // Pack reassigns IDs and carries no learner information.
 assert.equal(run("(()=>{const p=pathPack(path);return !('profiles' in p)&&!JSON.stringify(p).includes('Learner 02')&&parsePathPack(p).path.steps.length===2&&parsePathPack(p).items[0].id!==a.id})()"),true);
 assert.throws(()=>run("parsePathPack({...pathPack(path),threshold:101})"));
 await run("persistLearning()");await run("initLearning()");
 assert.equal(run('activeProfile().name'),'Learner 02');assert.equal(run('activeProfile().records.length'),1);
 assert.equal(run('workspace.profiles[0].records.length'),3);
 run("renderProgress()");assert.ok(run("screen.innerHTML.includes('Independent first-attempt success')"));
 run("renderPaths()");assert.ok(run("screen.innerHTML.includes('Test Path')"));
 run("mode='educator';syncProfileSettings();renderProfiles()");assert.ok(run("screen.innerHTML.includes('Learner 02')"));
 run("pathDraft=clone(workspace.paths[0]);renderPathEditor()");assert.ok(run("screen.innerHTML.includes('Save learning path')"));
 run("profileDraft=clone(activeProfile());renderProfileEditor()");assert.ok(run("screen.innerHTML.includes('Speech speed')"));
 // New home/navigation, layout switch, search, and learner-only surface.
 run("mode='educator';syncProfileSettings();setView('home')");
 assert.ok(run("screen.innerHTML.includes('Create activity') && screen.innerHTML.includes('Share & transfer') && screen.innerHTML.includes('Switch learner')"));
 await run("handleAction({dataset:{act:'library'}})");
 assert.ok(run("screen.innerHTML.includes('Activity library')&&screen.innerHTML.includes('More filters & sorting')&&screen.innerHTML.includes('Add missing default lessons')"));
 await run("handleAction({dataset:{act:'layout-list'}})");
 assert.ok(run("screen.innerHTML.includes('library-list')"));
 await run("handleAction({dataset:{act:'layout-cards'}})");
 assert.ok(run("!screen.innerHTML.includes('library-list')"));
 await run("handleAction({dataset:{act:'transfer'}})");
 assert.ok(run("screen.innerHTML.includes('Export library')&&screen.innerHTML.includes('Received learner results')"));
 assert.ok(run("pathActivityOptions('Master').includes('Master')&&pathActivityOptions('NOT-A-REAL-ACTIVITY')===''"));
 run("mode='learner';syncProfileSettings();setView('home')");
 assert.ok(run("screen.innerHTML.includes('Continue path')&&!screen.innerHTML.includes('Create activity')&&!screen.innerHTML.includes('Settings')"));
 await run("handleAction({dataset:{act:'transfer'}})");
 assert.ok(run("screen.innerHTML.includes('Export my results')&&!screen.innerHTML.includes('Export library')"));
 await run("handleAction({dataset:{act:'settings'}})");
 assert.equal(run("view"),'transfer');
 await run("handleAction({dataset:{act:'ws-profiles'}})");
 assert.equal(run("view"),'transfer');
 console.log('PASS: mode-specific home, navigation guards, library list/card switch, transfer tools, path search.');
 console.log('PASS: migration, default paths, path gates, guided/independent scoring, preview exclusion, separate profiles, global PIN, path pack validation and ID remapping, persistence, workspace rendering.');
})().catch(e=>{console.error(e);process.exit(1)});
