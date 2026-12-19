const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const nodes=new Map(),node=()=>({innerHTML:'',textContent:'',dataset:{},style:{setProperty(){}},addEventListener(){},querySelector(){return null},querySelectorAll(){return []},setAttribute(){},focus(){},insertAdjacentHTML(where,html){this.innerHTML+=html;},showModal(){this.open=true},close(){this.open=false}});
const document={querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},addEventListener(){},body:node(),documentElement:node()};
const ctx=vm.createContext({document,window:{addEventListener(){}},console,crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,btoa,atob,location:{href:'https://example.com/skillloft/'},setTimeout:()=>0,clearTimeout:()=>{},confirm:()=>true,URL,Blob});
vm.runInContext(['demo-pictures.js','activities.js','sharing.js','content.js','learning.js','qr.js','classroom.js','toolkit.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').split('(async()=>{try{db=await openDB();')[0],ctx);
const run=s=>vm.runInContext(s,ctx);

(async()=>{
 await run(`(async()=>{const data=new Map();read=async k=>data.get(k);write=async(k,v)=>data.set(k,clone(v));activities=defaultLibrary();await initLearning();})()`);
 run(`const p=activeProfile(),a=activities.find(a=>a.type==='choice'&&levelOf(a)==='Beginner');const now=new Date(Date.now()-86400000).toISOString();const g={id:uid(),title:'Practice skill',metric:'accuracy',threshold:80,sessions:3,activityIds:[a.id],createdAt:now};p.goals.push(g);p.prefs.trackPrompts=true;p.prefs.randomizeItems=true;p.prefs.reward='heart';mode='learner';syncProfileSettings();`);
 assert.equal(run('goalStatus(g,p).status'),'Not introduced');
 run(`const step={id:uid(),kind:'activity',title:'',activityId:a.id,minutes:5};p.schedule.push(step);const routine={id:uid(),kind:'routine',title:'Check in',minutes:5,activityId:''};p.schedule.push(routine);`);
 await run(`(async()=>{start(a);play.scheduleStepId=step.id;play.externalPrompt='verbal';while(!play.complete){answer(correctIndex());next();}await pendingCompletion;})()`);
 assert.equal(run('p.records[0].externalPrompt'),'verbal');assert.equal(run('goalStatus(g,p).streak'),0);
 assert.equal(run('todayDone(p).includes(step.id)'),true);
 for(let i=0;i<3;i++)await run(`(async()=>{start(a);play.externalPrompt='none';while(!play.complete){answer(correctIndex());next();}await pendingCompletion;})()`);
 assert.equal(run('goalStatus(g,p).mastered'),true);assert.equal(run('skillStatus(a,p).mastered'),true);
 assert.ok(run('recommendActivity(p) && recommendActivity(p).a.id'));
 run('start(a);');assert.ok(run("screen.innerHTML.includes('Support received on this activity')"));
 await run(`(async()=>{while(!play.complete){answer(correctIndex());next();}await pendingCompletion;})()`);
 assert.equal(run('goalStatus(g,p).mastered'),false);assert.equal(run('p.records.at(-1).externalPrompt'),'unknown');
 assert.equal(run("parseClassResults(resultPack([p.records.at(-1)])).records[0].promptTracking"),true);
 assert.equal(run("parseClassResults(resultPack([p.records.at(-1)])).records[0].externalPrompt"),'unknown');
 await run('toolkitAction("tk-schedule-start",{dataset:{id:routine.id}})');assert.equal(run('todayDone(p).includes(routine.id)'),true);
 run("p.daily.date='2000-01-01'");assert.equal(run('todayDone(p).length'),0);
 run("completeRoutine(p,routine.id)");assert.equal(run('todayDone(p).length'),1);
 await run('toolkitAction("tk-choose",{dataset:{}})');assert.ok(run("screen.innerHTML.includes('My learning day')&&screen.innerHTML.includes('Learning goals')"));
 await run('toolkitAction("tk-break",{dataset:{}})');assert.ok(run("screen.innerHTML.includes('No timer')"));
 await run('toolkitAction("tk-break-next",{dataset:{}})');assert.ok(run("screen.innerHTML.includes('Breathe out')"));
 await run('toolkitAction("tk-break-end",{dataset:{}})');assert.equal(run('view'),'ws-toolkit');
 await run('toolkitAction("tk-goal-delete",{dataset:{id:g.id}})');assert.equal(run('p.goals.length'),1);
 // Educator-only structured notes and editable goals.
 run("mode='educator';syncProfileSettings();toolkitProfileId=p.id;$('#tk-observation').value='Engaged';");
 await run('toolkitAction("tk-observe",{dataset:{}})');assert.equal(run('p.observations[0].observation'),'Engaged');
 run("const backup=profileBackup(p),restored=restoreProfileBackup(backup);");assert.ok(run('restored.p.goals.length===1 && restored.p.schedule.length===2 && restored.p.observations.length===1 && restored.p.prefs.reward==="heart"'));
 assert.ok(run('restored.items.some(x=>x.id===restored.p.goals[0].activityIds[0]) && restored.p.schedule[0].activityId===restored.p.goals[0].activityIds[0]'));
 assert.equal(run('restored.p.id===p.id'),false);assert.equal(run('restored.p.prefs.trackPrompts'),true);
 assert.ok(run('progressReport(p).observations.length===1 && progressReport(p).goals.length===1'));
 run("mode='learner'");assert.equal(run('progressReport(p).observations'),undefined);run("mode='educator'");
 // Goal and schedule form actions use only explicitly selected activities.
 run("dc.querySelectorAll=()=>[{value:a.id}];$('#tk-goal-title').value='Second skill';$('#tk-goal-metric').value='accuracy';$('#tk-goal-threshold').value='90';$('#tk-goal-sessions').value='2';goalEditId='';");
 await run('toolkitAction("tk-goal-save",{dataset:{}})');assert.equal(run('p.goals.length'),2);
 assert.equal(run('p.goals.at(-1).threshold'),90);
 run("$('#tk-step-kind').value='break';$('#tk-step-title').value='Quiet pause';$('#tk-step-activity').value='';$('#tk-step-minutes').value='10';scheduleEditId='';");
 await run('toolkitAction("tk-schedule-save",{dataset:{}})');assert.equal(run('p.schedule.length'),3);
 run("const lastStep=p.schedule.at(-1).id");
 await run('toolkitAction("tk-schedule-up",{dataset:{id:lastStep}})');assert.equal(run('p.schedule[1].id'),run('lastStep'));
 await run('toolkitAction("tk-schedule-delete",{dataset:{id:lastStep}})');assert.equal(run('p.schedule.length'),2);
 // Actual variants validate for the whole default library; no mutation or false difficulty changes.
 assert.ok(run("activities.every(a=>variantsFor(a).every(v=>!validate(v)&&v.difficulty===a.difficulty&&v.id!==a.id))"));
 assert.ok(run("variantsFor(a)[0].errorless===true && variantsFor(a)[2].errorless===false"));
 run("const sequence=activities.find(a=>a.type==='sequencing');settings.randomizeItems=true;");
 assert.ok(run("JSON.stringify(shuffledActivity(sequence).rows)===JSON.stringify(sequence.rows)"));
 assert.ok(run("JSON.stringify(shuffledActivity(a).rows.map(JSON.stringify).sort())===JSON.stringify(a.rows.map(JSON.stringify).sort())"));
 await run('toolkitAction("tk-guide",{dataset:{}})');assert.ok(run("screen.innerHTML.includes('Start with a learner')"));
 await run('toolkitAction("tk-guide-next",{dataset:{}})');assert.ok(run("screen.innerHTML.includes('Choose or create activities')"));
 await run('toolkitAction("tk-guide-dismiss",{dataset:{}})');assert.equal(run('workspace.guideDone'),true);
 // Switch event selects the highlighted button, while text inputs keep native keyboard behavior.
 run("mode='learner';settings.switchScan=true;scanPaused=false;let clicks=0;scanNode={isConnected:true,tagName:'BUTTON',click(){clicks++},classList:{remove(){}}};switchKey({code:'Space',key:' ',target:{tagName:'H1'},preventDefault(){}});");
 assert.equal(run('clicks'),1);
 run("switchKey({code:'Space',key:' ',target:{tagName:'INPUT'},preventDefault(){}});");assert.equal(run('clicks'),1);
 console.log('PASS: mastery streaks, prompt recording and export, adaptive recommendations, routine completion/reset, learner permissions, break navigation, structured notes, full backup remapping, report privacy, 216 differentiated variants, ordered-task safeguards, onboarding and switch selection.');
})().catch(e=>{console.error(e);process.exit(1)});
