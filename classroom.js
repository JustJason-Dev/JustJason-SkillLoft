/* Explicit, device-local classroom transfers. No service or account is required. */
let pendingResultImport=null, classroomFilter='';
function resultIdentity(r){return r.id||JSON.stringify([r.activityId,r.assignmentId||'',r.finishedAt,r.attempts,r.successfulResponses]);}
function sameResult(a,b){return resultIdentity(a)===resultIdentity(b)||(!a.id||!b.id)&&JSON.stringify([a.activityId,a.assignmentId||'',a.finishedAt,a.attempts,a.successfulResponses])===JSON.stringify([b.activityId,b.assignmentId||'',b.finishedAt,b.attempts,b.successfulResponses]);}
function extendedResult(raw){
 const r=cleanResult(raw);
 for(const k of ['id','localActivityId','pathId','pathStepId','sourcePathId','sourceStepId'])if(typeof raw[k]==='string')r[k]=str(raw[k],100);
 for(const k of ['topic','difficulty'])if(typeof raw[k]==='string')r[k]=str(raw[k],100);
 const n=raw.scoredItems;
 if(int(n,0,100)&&['firstCorrect','independentFirst','assistedCorrect','independentCorrect'].every(k=>raw[k]===undefined||int(raw[k],0,n))){
  r.scoredItems=n;r.firstCorrect=raw.firstCorrect||0;r.independentFirst=Math.min(r.firstCorrect,raw.independentFirst||0);r.assistedCorrect=raw.assistedCorrect||0;r.independentCorrect=raw.independentCorrect??r.independentFirst;
 }
 if(int(raw.durationSeconds,0,100000000))r.durationSeconds=raw.durationSeconds;if(typeof raw.promptTracking==='boolean')r.promptTracking=raw.promptTracking;if(PROMPTS.includes(raw.externalPrompt))r.externalPrompt=raw.externalPrompt;
 return r;
}
function parseClassResults(pack){
 if(pack?.format!=='skillloft-results'||![1,2].includes(pack.version)||!Array.isArray(pack.results)||!pack.results.length||pack.results.length>20000)throw Error('Invalid result file (1–20,000 results expected).');
 return {records:pack.results.map(extendedResult),sender:pack.version===2&&typeof pack.sender==='string'?str(pack.sender,100):'',alias:pack.version===2&&typeof pack.alias==='string'?str(pack.alias,40):''};
}
function matchRecord(r){
 const local=activities.find(a=>a.id===r.activityId)||activities.find(a=>a.id===r.localActivityId);
 const path=workspace.paths.find(p=>p.id===(r.sourcePathId||r.pathId));
 const step=path?.steps.find(s=>s.id===(r.sourceStepId||r.pathStepId)&&s.activityId===local?.id);
 return {...r,localActivityId:local?.id||r.activityId,pathId:step?path.id:'',pathStepId:step?step.id:''};
}
async function mergeClassResults(data,profileId=''){
 const target=workspace.profiles.find(p=>p.id===profileId);let added=0,matched=0;
 for(const record of data.records){
  let existing=receivedResults.find(r=>sameResult(r,record));
  if(!existing){existing={...record,sender:data.sender||'',senderAlias:data.alias||'',mappedProfileId:''};receivedResults.push(existing);added++;}
  if(target&&!existing.mappedProfileId){
   // Do not assign a record already present under a different local profile.
   const owner=workspace.profiles.find(p=>p.records.some(r=>sameResult(r,record)));
   if(owner&&owner.id!==target.id){existing.mappedProfileId=owner.id;continue;}
   if(!target.records.some(r=>sameResult(r,record)))target.records.push(matchRecord(record));
   existing.mappedProfileId=target.id;matched++;
  }
 }
 await persistLearning();await write('receivedResults',receivedResults);syncProfileSettings();return {added,matched};
}
function profileSelect(){return '<label class="field">Match to learner<select id="class-match"><option value="">Keep unassigned in inbox</option>'+workspace.profiles.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('')+'</select></label>';}
async function receiveClassResults(pack){
 if(mode!=='educator')throw Error('Only educators can receive result files.');
 pendingResultImport=parseClassResults(pack);const d=pendingResultImport;
 openDialog('<div class="stack"><h2>Receive learner results</h2><p>'+d.records.length+' completed activities'+(d.alias?' · Sender alias: '+esc(d.alias):'')+'</p><p class="subtle">Confirm which local learner these belong to. Nothing is automatically assigned.</p>'+profileSelect()+'<button data-act="class-confirm-results">Import results</button></div>');
}
function classInbox(){return wsHeader('Received learner results','Import private result files and match them to the correct local learner.')+'<div class="actions ws-tools"><button data-act="import">Import result file</button><button class="quiet" data-act="class-dashboard">Classroom dashboard</button><button class="quiet" data-act="results-clear">Clear inbox</button></div><section class="panel stack">'+(receivedResults.length?receivedResults.map((r,i)=>({r,i})).reverse().slice(0,500).map(({r,i})=>'<div class="ws-step"><div><strong>'+esc(r.activityTitle)+'</strong><p class="subtle">'+esc(r.assignmentTitle||TYPES[r.type])+' · '+esc(new Date(r.finishedAt).toLocaleString())+'</p><p>'+r.successfulResponses+' successful responses / '+r.attempts+' attempts · '+esc(workspace.profiles.find(p=>p.id===r.mappedProfileId)?.name||(r.mappedProfileId?'Previously matched (profile removed)':'Unassigned'))+(r.senderAlias?' · Sender: '+esc(r.senderAlias):'')+'</p></div>'+(!r.mappedProfileId?'<button class="quiet" data-act="class-match-one" data-index="'+i+'">Match learner</button>':'')+'</div>').join(''):'<p>No results received yet.</p>')+(receivedResults.length>500?'<p class="subtle">Showing the most recent 500 results.</p>':'')+'</section>';}
function classDashboard(){
 const assignments=new Map((workspace.sharedAssignments||[]).map(a=>[a.id,a.title]));for(const p of workspace.profiles)for(const r of p.records)if(r.assignmentId)assignments.set(r.assignmentId,r.assignmentTitle||'Assignment');
 const unassigned=receivedResults.filter(r=>!r.mappedProfileId).length;
 screen.innerHTML=wsHeader('Classroom dashboard','Compare local practice progress across learners. Imported results appear after you match them.')+'<div class="actions ws-tools"><button data-act="results">Received results ('+unassigned+' unassigned)</button><button class="quiet" data-act="ws-profiles">Manage learners</button></div><section class="panel stack"><label class="field">Assignment filter<select id="class-filter"><option value="">All activities</option>'+[...assignments].map(([id,t])=>'<option value="'+esc(id)+'" '+(id===classroomFilter?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label><div class="class-table-wrap"><table class="class-table"><thead><tr><th>Learner</th><th>Sessions</th><th>Activities</th><th>Independent first attempt</th><th>Paths completed (all)</th><th>Details</th></tr></thead><tbody>'+workspace.profiles.map(p=>{const a=aggregateProgress(p.records.filter(r=>!classroomFilter||r.assignmentId===classroomFilter)),paths=workspace.paths.filter(x=>p.assigned.includes(x.id));return '<tr><th scope="row">'+esc(p.avatar+' '+p.name)+'</th><td>'+a.sessions+'</td><td>'+a.unique+'</td><td>'+pct(a.independent,a.scored)+'</td><td>'+paths.filter(x=>pathStatus(x,p).complete).length+' / '+paths.length+'</td><td><button class="quiet" data-act="ws-profile-progress" data-id="'+esc(p.id)+'">View</button></td></tr>';}).join('')+'</tbody></table></div><p class="subtle">Practice indicators only; not standardized grades. Completion-only and earlier records do not have accuracy scores.</p></section>';
}
function profileBackup(p){
 const paths=workspace.paths.filter(x=>p.assigned.includes(x.id)||p.records.some(r=>r.pathId===x.id)),ids=new Set([...paths.flatMap(x=>x.steps.map(s=>s.activityId)),...p.records.map(r=>r.localActivityId||r.activityId),...toolkitBackupIds(p)]);
 return {format:'skillloft-profile-backup',version:1,profile:clone(p),paths:clone(paths),activities:clone(activities.filter(a=>ids.has(a.id)))};
}
function restoreProfileBackup(pack){
 if(pack?.format!=='skillloft-profile-backup'||pack.version!==1||!pack.profile||!Array.isArray(pack.profile.records)||pack.profile.records.length>20000||!Array.isArray(pack.profile.assigned)||!Array.isArray(pack.paths)||pack.paths.length>500||!Array.isArray(pack.activities)||pack.activities.length>1000)throw Error('Invalid profile backup.');
 const raw=pack.profile,p=makeProfile(str(raw.name,40).trim()||'Restored learner');p.avatar=avatars.includes(raw.avatar)?raw.avatar:'🌟';
 const prefs=raw.prefs||{};for(const [k] of boolPrefs)if(typeof prefs[k]==='boolean')p.prefs[k]=prefs[k];for(const [k,vals] of Object.entries({theme:['vibrant','calm','contrast'],scale:[1,1.2,1.4],speechRate:[.65,.9,1.1],preferredLevel:['all',...LEVELS],scanInterval:[1000,1500,2500,4000],reward:Object.keys(REWARDS),masteryThreshold:[60,70,80,90,100],masterySessions:[2,3,4,5]}))if(vals.includes(prefs[k]))p.prefs[k]=prefs[k];if(typeof prefs.feedback==='string')p.prefs.feedback=str(prefs.feedback,200);
 const aid=new Map(),pid=new Map(),sid=new Map(),items=pack.activities.map(a=>{if(typeof a.id!=='string'||aid.has(a.id))throw Error('Invalid activity ID.');const n=normalize(a),err=validate(n);if(err)throw Error(err);aid.set(a.id,n.id);for(const k of ['assignmentId','assignmentTitle','sourceId'])if(typeof a[k]==='string')n[k]=str(a[k],150);return n;});
 const paths=pack.paths.map(x=>{if(typeof x.id!=='string'||pid.has(x.id)||!Array.isArray(x.steps)||!x.steps.length||x.steps.length>100||!int(x.threshold,0,100))throw Error('Invalid backup path.');const id=uid();pid.set(x.id,id);return {id,title:str(x.title,150)||'Restored path',description:str(x.description,1000),sequential:x.sequential!==false,threshold:x.threshold,sourceId:typeof x.sourceId==='string'?str(x.sourceId,100):'',steps:x.steps.map(s=>{if(typeof s.id!=='string'||typeof s.activityId!=='string'||sid.has(s.id))throw Error('Invalid backup step.');const id=uid();sid.set(s.id,id);if(!aid.has(s.activityId))aid.set(s.activityId,uid());return {id,activityId:aid.get(s.activityId),sourceId:typeof s.sourceId==='string'?str(s.sourceId,100):''};})};});
 p.assigned=raw.assigned.map(id=>pid.get(id)).filter(Boolean);
 p.records=raw.records.map(r=>{const n=extendedResult(r);return {...n,id:n.id||uid(),localActivityId:aid.get(n.localActivityId||n.activityId)||n.activityId,pathId:pid.get(n.pathId)||'',pathStepId:sid.get(n.pathStepId)||''};});
 restoreToolkit(raw,p,aid);return {p,paths,items};
}
async function receiveProfileBackup(pack){if(mode!=='educator')throw Error('Only educators can restore profiles.');const {p,paths,items}=restoreProfileBackup(pack);if(!confirm('Restore '+p.name+' as a new local profile with '+p.records.length+' records and '+paths.length+' paths? Existing profiles will not be replaced.'))return;await saveActivities([...activities,...items]);workspace.paths.push(...paths);workspace.profiles.push(p);await persistLearning();setView('ws-profiles');toast('Profile backup restored.');}
async function classroomAction(act,b){
 if(mode!=='educator')return;
 if(act==='class-dashboard'){classroomFilter='';setView('ws-classroom');return;}
 if(act==='class-confirm-results'&&pendingResultImport){const data=pendingResultImport;const result=await mergeClassResults(data,$('#class-match').value);pendingResultImport=null;closeDialog();setView('results');toast(result.added+' new results, '+result.matched+' matched.');return;}
 if(act==='class-match-one'){const r=receivedResults[Number(b.dataset.index)];if(!r||r.mappedProfileId)return;pendingResultImport={records:[r],sender:r.sender,alias:r.senderAlias};openDialog('<div class="stack"><h2>Match result</h2><p>'+esc(r.activityTitle)+'</p>'+profileSelect()+'<button data-act="class-confirm-results">Confirm match</button></div>');return;}
 if(act==='class-profile-export'){const p=workspace.profiles.find(x=>x.id===b.dataset.id);if(p&&confirm('This private file includes the alias, preferences, learning paths, activities and practice history. Keep it private.'))downloadJSON(profileBackup(p),'skillloft-profile-'+fileSlug(p.name)+'.json');return;}
}
function qrMatrix(url){if(!/^[\x20-\x7e]+$/.test(url)||url.length>2953)throw Error('This link is too large for a QR code. Share the file instead.');const q=new LocalQRCode(-1,1);q.addData(url);q.make();return q.modules;}
function showQRCode(url){const target=$('#qr-output');try{const matrix=qrMatrix(url),n=matrix.length,canvas=document.createElement('canvas'),s=Math.max(3,Math.floor(600/(n+8)));canvas.width=canvas.height=(n+8)*s;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';matrix.forEach((row,y)=>row.forEach((dark,x)=>{if(dark)ctx.fillRect((x+4)*s,(y+4)*s,s,s);}));const png=canvas.toDataURL('image/png');target.innerHTML='<img class="share-qr" alt="Scan this QR code to open the activity link" src="'+png+'"><a class="quiet qr-download" href="'+png+'" download="skillloft-lesson-qr.png">Download QR image</a><p class="subtle">Scan using a phone or tablet camera. Large or image-heavy activities work best as files.</p>';}catch(e){target.textContent=e.message;}}
