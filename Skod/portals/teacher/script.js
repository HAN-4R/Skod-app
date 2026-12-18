
const titles={dashboard:'Dashboard',timetable:'My Timetable',lessonqr:'Lesson QR Check-in',subjects:'Subjects & Topics',classes:'My Classes',exams:'Exams & Performance',marks:'Enter Marks',notices:'Notice Board',notes:'Personal Notes'};
window.titles=titles;
let viewHistory=[];
let currentView='dashboard';
function navigate(name, remember=true){
 if(!document.getElementById('view-'+name)) return;
 if(name!=='lessonqr'&&typeof stopQrCamera==='function')stopQrCamera();
 if(remember && currentView!==name) viewHistory.push(currentView);
 currentView=name;
 document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
 document.getElementById('view-'+name).classList.add('active');
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===name));
 document.getElementById('topTitle').textContent=titles[name];
 document.getElementById('sidebar').classList.remove('open');
 window.scrollTo({top:0,behavior:'smooth'});
}
window.navigate=navigate;
function goBack(){const previous=viewHistory.pop()||'dashboard';navigate(previous,false)}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.view)));
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.addEventListener('click',e=>{const sb=document.getElementById('sidebar');if(sb.classList.contains('open')&&!sb.contains(e.target)&&!e.target.closest('#menuToggle'))sb.classList.remove('open')});
// Add a consistent back control to every secondary section.
document.querySelectorAll('.view:not(#view-dashboard) .view-header').forEach(header=>{
 const back=document.createElement('button');back.type='button';back.className='back-btn';back.innerHTML='← <span>Back</span>';back.setAttribute('aria-label','Go back');back.addEventListener('click',goBack);header.prepend(back);
});
let toastTimer;function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
const topics={
 'Mathematics':['Introduction and basic concepts','Algebra and equations','Geometry and measurements','Number systems'],
 'Physics':['Measurement','Force and motion','Work, energy and power','Heat and temperature'],
 'Chemistry':['Introduction to chemistry','Elements and compounds','Separation of mixtures','Acids, bases and salts'],
 'Computer Studies':['Introduction to computers','Computer hardware','Operating systems','Word processing']
};
let topicState={'Mathematics':[true,false,false,true],'Physics':[true,true,false,false],'Chemistry':[true,true,true,false],'Computer Studies':[true,false,false,false]};
let topicClassState={};
function currentTopicKey(){return document.getElementById('subjectSelect').value+'|'+document.getElementById('topicClass').value.replace(/\s+(East|West|North|South)$/i,'')}
function getTopicsForSelection(){const s=document.getElementById('subjectSelect').value,k=currentTopicKey();if(!topicClassState[k])topicClassState[k]={items:[...topics[s]],states:[...topicState[s]]};return topicClassState[k]}
function renderTopics(){
 const s=document.getElementById('subjectSelect').value,data=getTopicsForSelection(),items=data.items,states=data.states;
 document.getElementById('topicHeading').textContent=s+' syllabus'+(document.getElementById('topicClass').value==='All assigned classes'?'':' · '+document.getElementById('topicClass').value);
 const done=states.filter(Boolean).length;
 document.getElementById('topicSummary').textContent=`${done} of ${items.length} completed`;
 document.getElementById('topicProgress').style.width=(items.length?done/items.length*100:0)+'%';
 document.getElementById('topicList').innerHTML=items.length?items.map((t,i)=>`<div class="topic-item ${states[i]?'done':''}"><input type="checkbox" ${states[i]?'checked':''} aria-label="Mark ${escapeHtml(t)} complete" onchange="toggleTopic(${i},this.checked)"><label>${escapeHtml(t)}</label><span class="topic-meta">${states[i]?'Completed':'Remaining'}</span></div>`).join(''):'<div class="empty">No topics have been added for this selection. Add the topics you plan to cover below.</div>';
}
function toggleTopic(i,val){const data=getTopicsForSelection();data.states[i]=val;renderTopics();toast('Topic progress updated.')}
function addTopic(){const input=document.getElementById('newTopicInput'),value=input.value.trim();if(!value){toast('Enter a topic first.');input.focus();return}const data=getTopicsForSelection();if(data.items.some(t=>t.toLowerCase()===value.toLowerCase())){toast('That topic is already listed.');return}data.items.push(value);data.states.push(false);input.value='';renderTopics();toast('Topic added to the selected subject and class.')}
document.getElementById('topicSelect')?.addEventListener('change',renderTopics);
document.getElementById('topicClass').addEventListener('change',renderTopics);
document.getElementById('newTopicInput').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addTopic()}});
renderTopics();
const students=[
 ['David Kato','STU-003'],
 ['James Okello','STU-005'],
 ['Mary Namusisi','STU-002'],
 ['Michael Ssenyonjo','STU-001'],
 ['Sarah Nakato','STU-004']
].sort((a,b)=>a[0].localeCompare(b[0]));
const initialAttendance={'STU-001':true,'STU-002':true,'STU-003':false,'STU-004':true,'STU-005':false};
let selectedClass='Senior 2 East',attendance=students.map(s=>initialAttendance[s[1]] ?? false);
function selectClass(name){selectedClass=name;document.getElementById('classHeading').textContent=name+' · Student rollcall';document.getElementById('rollcallPanel').scrollIntoView({behavior:'smooth',block:'start'});renderAttendance()}
function backToClassList(){document.getElementById('classCards').scrollIntoView({behavior:'smooth',block:'start'})}
function setAttendance(index,present){attendance[index]=present;renderAttendance()}
function renderAttendance(){
 document.getElementById('attendanceRows').innerHTML=students.map((s,i)=>`<div class="attendance-row"><label class="attendance-student"><input class="attendance-check" type="checkbox" ${attendance[i]?'checked':''} aria-label="${s[0]} present" onchange="setAttendance(${i},this.checked)"><span>${s[0]}</span></label><span class="attendance-status ${attendance[i]?'is-present':'is-absent'}">${attendance[i]?'Present':'Absent'}</span></div>`).join('');
 updateAttendanceSummary();
}
function updateAttendanceSummary(){document.getElementById('attendanceSummary').textContent=`Present: ${attendance.filter(Boolean).length} · Absent: ${attendance.filter(x=>!x).length}`}
function showHistory(){const b=document.getElementById('historyBox');b.style.display=b.style.display==='none'?'block':'none'}
document.getElementById('rollDate').value=new Date().toISOString().slice(0,10);renderAttendance();
let markValues=['78','65','82','56',''];
function renderMarks(){document.getElementById('marksRows').innerHTML=students.map((s,i)=>`<tr data-student-name="${s[0].toLowerCase()}"><td><b>${s[0]}</b></td><td><input class="field mark-input" type="number" min="0" id="mark-${i}" value="${markValues[i]}" placeholder="—" oninput="markValues[${i}]=this.value;updateMarkProgress()"></td></tr>`).join('');updateMarkProgress()}
function updateMarkProgress(){document.getElementById('marksProgress').textContent=markValues.filter(x=>x!=='').length+' of '+students.length+' marks entered'}
function saveMarks(){const max=Number(document.getElementById('maxMarks').value);if(!max||max<1){toast('Enter a valid maximum mark.');return}for(const v of markValues){if(v!==''&&(Number(v)<0||Number(v)>max)){toast('A mark is outside the allowed range.');return}}toast('Marks saved for this session.')}
renderMarks();
document.getElementById('markStudentSearch')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('#marksRows tr').forEach(r=>r.hidden=!r.dataset.studentName.includes(q));});
function markRead(btn){btn.textContent='Marked as read';btn.disabled=true;btn.classList.remove('btn-outline');btn.classList.add('btn-soft');btn.parentElement.querySelector('.pill').textContent='Read';btn.parentElement.querySelector('.pill').className='pill green-pill'}
let notes=['Prepare Senior 2 algebra exercises','Submit Senior 3 examination marks'];
function renderNotes(){
 document.getElementById('noteCount').textContent=notes.length+' notes';
 document.getElementById('notesList').innerHTML=notes.length?notes.map((n,i)=>`<div class="note-card"><div style="display:flex;justify-content:space-between;align-items:center"><span class="pill orange-pill">📌 Pinned</span><button class="btn btn-danger" style="padding:5px 8px" onclick="deleteNote(${i})">Remove</button></div><p>${escapeHtml(n)}</p><small>Personal reminder</small></div>`).join(''):'<div class="empty">No pinned notes yet. Add a reminder above.</div>';
 renderDashboardNotes();
}
function renderDashboardNotes(){
 const list=document.getElementById('dashboardNotesList');
 if(!list) return;
 list.innerHTML=notes.length?notes.map((n,i)=>`<div class="dashboard-note"><span class="dashboard-note-text">${escapeHtml(n)}</span><button class="link-btn" onclick="navigate('notes')">View</button></div>`).join(''):'<div class="dashboard-no-notes">No pinned reminders yet. Add a personal note to keep important tasks visible here.</div>';
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function addNote(){const el=document.getElementById('newNote'),v=el.value.trim();if(!v){toast('Write a note first.');return}notes.unshift(v);el.value='';renderNotes();toast('Note pinned.')}
function deleteNote(i){notes.splice(i,1);renderNotes();toast('Note removed.')}
renderNotes();

/* Secure classroom QR check-in: live camera + GPS + server-side timetable decision.
   Configure window.SKOD_CONFIG in deployment:
   { apiBaseUrl: "https://school.example.com", lessonScanPath: "/api/teacher/lesson-scans", maxGpsAccuracyMeters: 100 }
   The server must authenticate the teacher from the session and determine the lesson/action.
*/
const skodConfig={
 apiBaseUrl:window.SKOD_CONFIG?.apiBaseUrl||'',
 lessonScanPath:window.SKOD_CONFIG?.lessonScanPath||'/api/teacher/lesson-scans',
 maxGpsAccuracyMeters:window.SKOD_CONFIG?.maxGpsAccuracyMeters||100
};
let qrStream=null,qrDetector=null,qrAnimation=null,qrBusy=false,qrLastValue='',qrLastAt=0,qrIntent='start';
let lessonRecords=[];
function setQrMessage(message,isError=false){const el=document.getElementById('qrScanMessage');if(el){el.textContent=message;el.classList.toggle('error',isError)}}
function setQrStatus(message,kind='gray'){const el=document.getElementById('qrConnectionStatus');if(el){el.textContent=message;el.className=`pill ${kind}-pill`}}
function stopQrCamera(){if(qrAnimation)cancelAnimationFrame(qrAnimation);qrAnimation=null;if(qrStream){qrStream.getTracks().forEach(track=>track.stop());qrStream=null}const video=document.getElementById('qrVideo');if(video)video.srcObject=null;const wrap=document.getElementById('qrCameraWrap');if(wrap)wrap.hidden=true;const stop=document.getElementById('stopQrScan');if(stop)stop.hidden=true;['startLessonScan','endLessonScan'].forEach(id=>{const b=document.getElementById(id);if(b)b.disabled=false});if(!qrBusy)setQrStatus('Camera off','gray')}
async function beginQrScan(intent='start'){
 if(qrBusy)return;qrIntent=intent;
 if(!window.isSecureContext){setQrMessage('Camera and GPS require a secure HTTPS connection (or localhost).',true);toast('Open Skod over HTTPS to use camera check-in.');return}
 if(!navigator.mediaDevices?.getUserMedia){setQrMessage('This browser cannot access a live camera. Use a supported, up-to-date browser.',true);return}
 if(!('BarcodeDetector' in window)){setQrMessage('Live QR detection is not supported by this browser. Please use an up-to-date Chrome browser on Android or another browser with BarcodeDetector support.',true);return}
 try{
  const detector=await BarcodeDetector.getSupportedFormats();if(!detector.includes('qr_code'))throw new Error('QR scanning is not supported by this camera browser.');
  qrDetector=new BarcodeDetector({formats:['qr_code']});
  qrStream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});
  const video=document.getElementById('qrVideo');video.srcObject=qrStream;await video.play();
  document.getElementById('qrCameraWrap').hidden=false;['startLessonScan','endLessonScan'].forEach(id=>{const b=document.getElementById(id);if(b)b.disabled=true});
  setQrStatus('Camera active','green');setQrMessage('Camera is live. Point it at the QR code mounted in your classroom.');scanQrFrame();
 }catch(error){stopQrCamera();setQrMessage(error.message||'Camera permission was denied or the camera is unavailable.',true);toast('Unable to start the live camera.')}
}
async function scanQrFrame(){
 if(!qrStream||!qrDetector||qrBusy)return;
 const video=document.getElementById('qrVideo');
 try{if(video.readyState>=2){const found=await qrDetector.detect(video);if(found.length){const raw=found[0].rawValue||'';const now=Date.now();if(raw&&!(raw===qrLastValue&&now-qrLastAt<5000)){qrLastValue=raw;qrLastAt=now;stopQrCamera();await verifyLiveScan(raw);return}}}}catch(error){}
 qrAnimation=requestAnimationFrame(scanQrFrame);
}
function getCurrentPosition(){return new Promise((resolve,reject)=>{if(!navigator.geolocation){reject(new Error('Location services are not available on this device.'));return}navigator.geolocation.getCurrentPosition(resolve,reject,{enableHighAccuracy:true,maximumAge:0,timeout:15000})})}
async function verifyLiveScan(qrPayload){
 if(qrBusy)return;qrBusy=true;setQrStatus('Checking location…','orange');setQrMessage('QR captured from the live camera. Checking your current school location…');
 const locBadge=document.getElementById('qrLocationBadge'),locStatus=document.getElementById('qrLocationStatus');
 try{
  const position=await getCurrentPosition();const {latitude,longitude,accuracy}=position.coords;
  if(locBadge){locBadge.textContent='GPS acquired';locBadge.className='pill green-pill'}
  if(locStatus)locStatus.textContent=`Current location captured (accuracy approximately ${Math.round(accuracy)} metres). Verifying school boundary…`;
  if(accuracy>skodConfig.maxGpsAccuracyMeters){throw new Error(`GPS accuracy is too low (${Math.round(accuracy)}m). Move to a clearer area and scan again.`)}
  setQrStatus('Checking timetable…','orange');setQrMessage('Location captured. Skod is checking your timetable, classroom and scan time…');
  const endpoint=(skodConfig.apiBaseUrl||'')+skodConfig.lessonScanPath;
  const response=await fetch(endpoint,{method:'POST',credentials:'include',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({qrPayload,latitude,longitude,accuracyMeters:accuracy,scannedAt:new Date().toISOString(),source:'live_camera',requestedAction:qrIntent})});
  let result={};try{result=await response.json()}catch(e){}
  if(!response.ok||result.success===false){throw new Error(result.message||`The school system could not verify this scan (HTTP ${response.status}).`)}
  if(!result.lesson||!result.action)throw new Error('The server response did not include a confirmed lesson and action. No attendance event was recorded on this screen.');
  renderConfirmedLesson(result);setQrStatus('Verified','green');setQrMessage(result.message||`Lesson ${result.action==='start'?'started':'ended'} successfully.`);toast(result.message||'Lesson scan verified.');
  if(locStatus)locStatus.textContent='The school system accepted your location check.';
  if(locBadge){locBadge.textContent='In school boundary';locBadge.className='pill green-pill'}
  if(Array.isArray(result.recentEvents)){lessonRecords=result.recentEvents;renderLessonQrHistory()}
  // The DOS portal reads school-wide events from its authenticated server endpoint; never use browser-local data as school-wide truth.
 }catch(error){setQrStatus('Not verified','red');setQrMessage(error.message||'Scan could not be verified. Please try again.',true);if(locBadge){locBadge.textContent='Not verified';locBadge.className='pill red-pill'}if(locStatus)locStatus.textContent='Location or timetable verification did not complete. No lesson event was confirmed.';toast(error.message||'Lesson scan failed.')}
 finally{qrBusy=false;['startLessonScan','endLessonScan'].forEach(id=>{const b=document.getElementById(id);if(b)b.disabled=false})}
}
function renderConfirmedLesson(result){
 const box=document.getElementById('lessonLiveStatus'),lesson=result.lesson,started=result.action==='start';
 box.className=`lesson-live-status ${started?'is-active':'is-complete'}`;
 const time=started?(lesson.startedAt||result.recordedAt):(lesson.endedAt||result.recordedAt);
 const label=started?'Lesson started':'Lesson completed';
 const detail=[lesson.className,lesson.subject,lesson.period].filter(Boolean).join(' · ');
 const duration=lesson.durationMinutes!=null?` · Duration: ${lesson.durationMinutes} minutes`:'';
 box.innerHTML=`<span class="status-indicator"></span><div><b>${label}${lesson.className?' · '+escapeHtml(lesson.className):''}</b><p>${escapeHtml(detail)}${time?' · '+(started?'Started ':'Ended ')+new Date(time).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):''}${duration}</p></div>`;
}
function renderLessonQrHistory(){const el=document.getElementById('lessonScanHistory');if(!el)return;el.innerHTML=lessonRecords.length?lessonRecords.slice(-8).reverse().map(r=>`<div class="scan-history-row"><div><b>${escapeHtml([r.className,r.subject].filter(Boolean).join(' · ')||'Lesson')}</b><small>${r.timestamp?new Date(r.timestamp).toLocaleString():''}</small></div><span class="pill ${r.action==='start'?'green-pill':'gray-pill'}">${r.action==='start'?'Started':'Ended'}</span></div>`).join(''):'<div class="empty">No confirmed lesson scans loaded.</div>'}
setQrStatus('Camera off','gray');

// Editable seven-day teacher timetable.
let teacherTimetable=[];
function openTimetableEditor(){const m=document.getElementById('teacherTimetableEditor');m.classList.add('open');m.setAttribute('aria-hidden','false');renderTimetableEntries()}
function closeTimetableEditor(){const m=document.getElementById('teacherTimetableEditor');m.classList.remove('open');m.setAttribute('aria-hidden','true')}
function addTimetableEntry(){const day=document.getElementById('ttDay').value,period=document.getElementById('ttPeriod').value.trim(),start=document.getElementById('ttStart').value,end=document.getElementById('ttEnd').value,subject=document.getElementById('ttSubject').value.trim(),cls=document.getElementById('ttClass').value.trim(),room=document.getElementById('ttRoom').value.trim();if(!period||!start||!end||!subject||!cls){toast('Complete period, time, subject and class details.');return}if(end<=start){toast('End time must be later than start time.');return}teacherTimetable.push({day,period,start,end,subject,cls,room});renderTimetableEntries();toast('Timetable period added.')}
function renderTimetableEntries(){const el=document.getElementById('ttEntries');if(!el)return;el.innerHTML=teacherTimetable.map((x,i)=>`<article><b>${x.day} · ${x.period}</b><p>${x.start}–${x.end} · ${escapeHtml(x.subject)} · ${escapeHtml(x.cls)} ${escapeHtml(x.room)}</p><button class="btn btn-danger" onclick="removeTimetableEntry(${i})">Remove</button></article>`).join('')||'<p>No custom periods added yet.</p>'}
function removeTimetableEntry(i){if(!confirm('Remove this timetable period?'))return;teacherTimetable.splice(i,1);renderTimetableEntries()}

