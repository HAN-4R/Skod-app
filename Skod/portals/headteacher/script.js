(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = {
    page: "dashboard",
    history: [],
    notes: [
      { id: 1, text: "Review the S.4 academic progress report.", done: false },
      { id: 2, text: "Meet the heads of department on Friday.", done: false },
      { id: 3, text: "Confirm preparations for the parents' meeting.", done: true }
    ],
    comments: [
      { id: 1, source: "Teacher", text: "The science laboratory needs a few additional practical materials before the next assessment.", date: "Today · 10:15 AM" },
      { id: 2, source: "Parent", text: "Please consider sharing the school activity calendar earlier so parents can plan ahead.", date: "Yesterday · 4:20 PM" },
      { id: 3, source: "Teacher", text: "It would be helpful to have a common time for departmental planning meetings.", date: "Yesterday · 1:05 PM" },
      { id: 4, source: "Parent", text: "Thank you for the recent communication about the upcoming examinations.", date: "Monday · 9:30 AM" }
    ],
    students: [
      {id:"GSS001",name:"Michael Ssenyonjo",class:"S.1",stream:"East",dob:"14 March 2012",gender:"Male",guardian:"Sarah Namusisi",phone:"0701 234 567",address:"Kampala",admission:"2025",house:"Blue House"},
      {id:"GSS002",name:"Mary Ssenyonjo",class:"S.2",stream:"West",dob:"22 July 2011",gender:"Female",guardian:"Sarah Namusisi",phone:"0701 234 567",address:"Kampala",admission:"2024",house:"Green House"},
      {id:"GSS003",name:"Daniel Okello",class:"S.3",stream:"East",dob:"03 January 2010",gender:"Male",guardian:"Grace Okello",phone:"0772 111 234",address:"Wakiso",admission:"2023",house:"Red House"},
      {id:"GSS004",name:"Amina Nakiwala",class:"S.4",stream:"West",dob:"19 May 2009",gender:"Female",guardian:"Hassan Nakiwala",phone:"0754 222 876",address:"Kampala",admission:"2022",house:"Yellow House"},
      {id:"GSS005",name:"Peter Mugisha",class:"S.5",stream:"Arts",dob:"11 November 2008",gender:"Male",guardian:"John Mugisha",phone:"0703 876 123",address:"Mukono",admission:"2021",house:"Blue House"},
      {id:"GSS006",name:"Esther Achieng",class:"S.6",stream:"Sciences",dob:"08 August 2007",gender:"Female",guardian:"Susan Achieng",phone:"0781 456 321",address:"Kampala",admission:"2020",house:"Green House"}
    ],
    teachers: [
      {id:"T001",name:"James Kato",phone:"0702 111 222",email:"j.kato@greenfield.ug",gender:"Male",dob:"12 May 1983",qualification:"Bachelor of Education",subjects:[{name:"Mathematics",classes:"S.1, S.2, S.3"},{name:"Physics",classes:"S.5, S.6"}],hod:"Mathematics",joined:"2018",address:"Kampala",photo:""},
      {id:"T002",name:"Sarah Atim",phone:"0771 222 333",email:"s.atim@greenfield.ug",gender:"Female",dob:"20 September 1987",qualification:"Bachelor of Science Education",subjects:[{name:"Biology",classes:"S.3, S.4, S.5, S.6"},{name:"Chemistry",classes:"S.5, S.6"}],hod:"Biology",joined:"2020",address:"Wakiso",photo:""},
      {id:"T003",name:"Robert Ssemanda",phone:"0755 333 444",email:"r.ssemanda@greenfield.ug",gender:"Male",dob:"02 February 1981",qualification:"Bachelor of Arts",subjects:[{name:"History",classes:"S.1, S.2, S.3, S.4"},{name:"CRE",classes:"S.1, S.2"}],hod:"History",joined:"2016",address:"Mukono",photo:""},
      {id:"T004",name:"Grace Namara",phone:"0704 444 555",email:"g.namara@greenfield.ug",gender:"Female",dob:"07 June 1990",qualification:"Bachelor of Education",subjects:[{name:"English",classes:"S.1, S.2, S.3, S.4, S.5"}],hod:"English",joined:"2022",address:"Kampala",photo:""},
      {id:"T005",name:"David Ouma",phone:"0782 555 666",email:"d.ouma@greenfield.ug",gender:"Male",dob:"18 December 1985",qualification:"Bachelor of Arts",subjects:[{name:"Geography",classes:"S.3, S.4, S.5, S.6"},{name:"History",classes:"S.5, S.6"}],hod:"Geography",joined:"2019",address:"Entebbe",photo:""}
    ],
    exams: [
      {id:"EX001",name:"Beginning of Term Exams",term:"Term I",year:"2026",classes:"S.1 – S.6",total:1248,submitted:1248,dosApproved:true,published:false},
      {id:"EX002",name:"Mid-Term Assessment",term:"Term II",year:"2026",classes:"S.1 – S.6",total:1248,submitted:1248,dosApproved:true,published:false},
      {id:"EX003",name:"End of Term Exams",term:"Term II",year:"2026",classes:"S.1 – S.6",total:1248,submitted:1180,dosApproved:false,published:false}
    ],
    activities: [
      {day:"12",month:"JUN",title:"Parents' general meeting",detail:"School hall · 9:00 AM"},
      {day:"16",month:"JUN",title:"S.6 career guidance session",detail:"Main assembly hall · 10:00 AM"},
      {day:"20",month:"JUN",title:"Beginning of term assessment",detail:"All classes"}
    ],
    selectedStudent: null,
    selectedTeacher: null,
    toastTimer: null
  };

  const pageInfo = {
    dashboard:["Dashboard","A clear overview of what is happening across your school."],
    attendance:["Attendance","Review student attendance records for previous school days."],
    academics:["Academics","Review examination marks and give final school approval."],
    students:["Students","Find students and view their individual school profiles."],
    staff:["Teachers","Manage teacher information, subject allocations and profiles."],
    comments:["School comments","Read anonymous comments and opinions shared by teachers and parents."],
    communication:["Communication","Send targeted announcements and notification messages."],
    calendar:["Calendar","Keep track of important school activities and dates."],
    recovery:["Account Recovery Assistant","Restricted biodata lookup with an auditable access record."],
    administration:["Administration","Manage general school information and portal settings."]
  };

  function escapeHTML(value="") {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function toast(message) {
    const el = $("#toast"); el.textContent = message; el.classList.add("show");
    clearTimeout(state.toastTimer); state.toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }
  function openModal(title, content) {
    $("#modalTitle").textContent = title; $("#modalBody").innerHTML = content; $("#modal").classList.remove("hidden");
  }
  function closeModal() { $("#modal").classList.add("hidden"); }
  function openDrawer(content) {
    $("#drawerContent").innerHTML = content; $("#profileDrawer").classList.add("open");
    if (!$("#drawerBackdrop")) { const b=document.createElement("div"); b.id="drawerBackdrop"; b.className="drawer-backdrop"; document.body.appendChild(b); b.addEventListener("click",closeDrawer); }
    $("#drawerBackdrop").classList.remove("hidden");
  }
  function closeDrawer() { $("#profileDrawer").classList.remove("open"); $("#drawerBackdrop")?.classList.add("hidden"); }
  function initials(name) { return name.split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase(); }
  function navigate(page, push=true) {
    if (!pageInfo[page]) return;
    if (push && state.page !== page) state.history.push(state.page);
    state.page = page;
    $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
    $("#dashboard").classList.toggle("hidden",page!=="dashboard");
    $("#otherPage").classList.toggle("hidden",page==="dashboard");
    $("#breadcrumb").textContent=pageInfo[page][0]; $("#pageTitle").textContent=pageInfo[page][0]; $("#pageSubtitle").textContent=pageInfo[page][1];
    $("#backButton").classList.toggle("hidden",state.history.length===0);
    if(page!=="dashboard") renderPage(page);
    closeDrawer(); closeSidebar();
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function goBack() { const prev=state.history.pop(); if(prev) navigate(prev,false); $("#backButton").classList.toggle("hidden",state.history.length===0); }
  function closeSidebar(){ $("#sidebar").classList.remove("open"); $("#sidebarOverlay").classList.remove("show"); }
  function openSidebar(){ $("#sidebar").classList.add("open"); $("#sidebarOverlay").classList.add("show"); }

  function renderNotes() {
    $("#notesList").innerHTML=state.notes.length?state.notes.map(n=>`<div class="note-item ${n.done?"done":""}"><input class="note-check" type="checkbox" data-note-done="${n.id}" ${n.done?"checked":""} aria-label="Mark note complete"><span class="note-text">${escapeHTML(n.text)}</span><button class="note-remove" data-note-remove="${n.id}" aria-label="Remove note">×</button></div>`).join(""):`<div class="empty-state">Your personal notes and reminders will appear here.</div>`;
  }
  function renderCommentsPreview() {
    $("#dashboardComments").innerHTML=state.comments.slice(0,2).map(c=>`<div class="comment-item"><div class="comment-meta"><span class="source-tag">Anonymous</span><small>${escapeHTML(c.date)}</small></div><p>${escapeHTML(c.text)}</p></div>`).join("");
  }
  function renderActivities() {
    $("#dashboardActivities").innerHTML=state.activities.slice(0,3).map(a=>`<div class="activity-item"><div class="activity-date"><strong>${a.day}</strong><small>${a.month}</small></div><div><strong>${escapeHTML(a.title)}</strong><small>${escapeHTML(a.detail)}</small></div></div>`).join("");
  }
  function renderDashboard(){renderNotes();renderCommentsPreview();renderActivities();}

  function renderPage(page) {
    const target=$("#dynamicContent");
    const renderers={attendance:renderAttendance,academics:renderAcademics,students:renderStudents,staff:renderStaff,comments:renderComments,communication:renderCommunication,calendar:renderCalendar,recovery:renderRecovery,administration:renderAdministration};
    target.innerHTML=renderers[page]();
  }

  function renderAttendance(){return `
    <div class="content-grid">
      <section class="content-panel"><h3>Yesterday's attendance</h3><p class="panel-description">Attendance summary for the previous school day. Today's attendance is not treated as final.</p>
        <div class="metric-strip"><div class="metric-box"><strong>1,181</strong><span>Present</span></div><div class="metric-box"><strong>67</strong><span>Absent</span></div><div class="metric-box"><strong>94.6%</strong><span>Attendance rate</span></div></div>
        <div class="inline-note">Current school overview.</div>
      </section>
      <section class="content-panel"><h3>Attendance by class</h3><p class="panel-description">Yesterday's attendance breakdown across the school.</p>
        <div class="table-wrap"><table><thead><tr><th>Class</th><th>Present</th><th>Absent</th><th>Attendance</th></tr></thead><tbody>
        ${[["S.1","205","11","94.9%"],["S.2","198","12","94.3%"],["S.3","192","13","93.7%"],["S.4","201","10","95.3%"],["S.5","194","9","95.6%"],["S.6","191","12","94.1%"]].map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}
        </tbody></table></div>
      </section>
    </div>`;}

  function renderAcademics(){return `
    <section class="content-panel"><div class="toolbar"><div><h3>Examination approval</h3><p class="panel-description">Final approval is available only after the DOS has approved all marks for an examination.</p></div><span class="status-pill status-review">Headteacher review</span></div>
      <div class="inline-note">Once you give final approval, the examination results become available in the academic reports section of student portals.</div>
      <div class="table-wrap"><table><thead><tr><th>Examination</th><th>Period</th><th>Classes</th><th>Marks submitted</th><th>DOS review</th><th>Final status</th><th>Action</th></tr></thead><tbody>
      ${state.exams.map(e=>`<tr><td><strong>${escapeHTML(e.name)}</strong></td><td>${e.term}, ${e.year}</td><td>${e.classes}</td><td>${e.submitted.toLocaleString()} / ${e.total.toLocaleString()}</td><td><span class="status-pill ${e.dosApproved?"status-published":"status-pending"}">${e.dosApproved?"All marks approved":"Not complete"}</span></td><td><span class="status-pill ${e.published?"status-published":"status-review"}">${e.published?"Published to students":"Awaiting final approval"}</span></td><td>${e.published?'<span class="small-muted">Completed</span>':`<button class="action-link" data-final-approve="${e.id}" ${!e.dosApproved?"disabled":""}>Final approve</button>`}</td></tr>`).join("")}
      </tbody></table></div>
    </section>
    <section class="content-panel" style="margin-top:16px"><h3>Approval process</h3><p class="panel-description">The examination moves through these stages before appearing in student reports.</p><div class="metric-strip"><div class="metric-box"><strong>1</strong><span>Teachers submit marks</span></div><div class="metric-box"><strong>2</strong><span>DOS verifies and approves</span></div><div class="metric-box"><strong>3</strong><span>Headteacher gives final approval</span></div></div></section>`;}

  function renderStudents(){return `
    <section class="content-panel"><div class="toolbar"><div><h3>Student records</h3><p class="panel-description">Search the school student list and open an individual profile.</p></div><div class="toolbar-right"><input class="filter-control search-box" id="studentSearch" placeholder="Search by name or student ID"><select class="filter-control" id="studentClassFilter"><option value="">All classes</option>${["S.1","S.2","S.3","S.4","S.5","S.6"].map(x=>`<option>${x}</option>`).join("")}</select></div></div>
      <div class="table-wrap"><table><thead><tr><th>Student</th><th>Student ID</th><th>Class</th><th>Stream</th><th>Parent / Guardian</th><th>Action</th></tr></thead><tbody id="studentRows">${studentRows(state.students)}</tbody></table></div>
    </section>`;}
  function studentRows(rows){return rows.length?rows.map(s=>`<tr><td><div class="table-name"><span class="avatar-small">${initials(s.name)}</span><span><strong>${escapeHTML(s.name)}</strong><small>${escapeHTML(s.gender)}</small></span></div></td><td>${s.id}</td><td>${s.class}</td><td>${escapeHTML(s.stream)}</td><td>${escapeHTML(s.guardian)}</td><td><button class="action-link secondary" data-view-student="${s.id}">View profile</button></td></tr>`).join(""):`<tr><td colspan="6" class="empty-table">No students match your search.</td></tr>`;}
  function showStudent(id){const s=state.students.find(x=>x.id===id);if(!s)return;state.selectedStudent=id;
    openDrawer(`<div class="profile-hero"><div class="profile-photo">${initials(s.name)}</div><div><span class="section-kicker">STUDENT PROFILE</span><h3>${escapeHTML(s.name)}</h3><p>${s.id} · ${s.class} ${escapeHTML(s.stream)}</p></div></div>
      <div class="drawer-section-title">Biographical information</div><div class="detail-grid">${detail("Date of birth",s.dob)}${detail("Gender",s.gender)}${detail("Admission year",s.admission)}${detail("House",s.house)}${detail("Class",s.class)}${detail("Stream",s.stream)}</div>
      <div class="drawer-section-title">Parent / guardian information</div><div class="detail-grid">${detail("Parent / guardian",s.guardian)}${detail("Contact number",s.phone)}${detail("Address",s.address)}</div>
      <div class="drawer-actions"><button class="btn btn-outline" id="drawerBackToStudents">← Back to students</button></div>`);
  }
  function detail(label,value){return `<div class="detail-item"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value||"Not provided")}</strong></div>`;}

  function renderStaff(){const subjects=[...new Set(state.teachers.flatMap(t=>t.subjects.map(s=>s.name)))].sort();const hods=[...new Set(state.teachers.map(t=>t.hod).filter(Boolean))].sort();return `
    <section class="content-panel"><div class="toolbar"><div><h3>Teacher records</h3><p class="panel-description">View teacher profiles, update personal details and manage subject allocations.</p></div><button class="btn btn-primary" id="addTeacherButton">＋ Add teacher</button></div>
      <div class="toolbar"><div class="toolbar-left"><input class="filter-control search-box" id="teacherSearch" placeholder="Search teacher name or ID"></div><div class="toolbar-right"><select class="filter-control" id="teacherHodFilter"><option value="">All HODs</option>${hods.map(x=>`<option>${escapeHTML(x)}</option>`).join("")}</select><select class="filter-control" id="teacherSubjectFilter"><option value="">All subjects</option>${subjects.map(x=>`<option>${escapeHTML(x)}</option>`).join("")}</select></div></div>
      <div class="table-wrap"><table><thead><tr><th>Teacher</th><th>Teacher ID</th><th>Phone</th><th>Subjects & classes</th><th>Action</th></tr></thead><tbody id="teacherRows">${teacherRows(state.teachers)}</tbody></table></div>
    </section>`;}
  function teacherRows(rows){return rows.length?rows.map(t=>`<tr><td><div class="table-name"><span class="avatar-small">${initials(t.name)}</span><span><strong>${escapeHTML(t.name)}</strong><small>${escapeHTML(t.email)}</small></span></div></td><td>${t.id}</td><td>${escapeHTML(t.phone)}</td><td>${t.subjects.map(s=>`${escapeHTML(s.name)} (${escapeHTML(s.classes)})`).join("<br>")}</td><td><button class="action-link secondary" data-view-teacher="${t.id}">View</button></td></tr>`).join(""):`<tr><td colspan="5" class="empty-table">No teachers match your filters.</td></tr>`;}
  function teacherConfirmation(id){const t=state.teachers.find(x=>x.id===id);if(!t)return;state.selectedTeacher=id;
    openModal("Headteacher confirmation",`<div class="confirm-box"><strong>Confirm access to teacher profile</strong><p>You are about to view the personal and professional details of ${escapeHTML(t.name)}. Please confirm that you are authorised to access this record.</p></div><div class="form-actions"><button class="btn btn-outline" data-close-modal>Cancel</button><button class="btn btn-primary" data-confirm-teacher="${t.id}">Confirm and view</button></div>`);
  }
  function showTeacher(id){const t=state.teachers.find(x=>x.id===id);if(!t)return;closeModal();state.selectedTeacher=id;
    openDrawer(`<div class="profile-hero"><div class="profile-photo">${t.photo?`<img src="${t.photo}" alt="Teacher photo" style="width:100%;height:100%;object-fit:cover;border-radius:18px">`:initials(t.name)}</div><div><span class="section-kicker">TEACHER PROFILE</span><h3>${escapeHTML(t.name)}</h3><p>${t.id} · Head of Department: ${escapeHTML(t.hod||"Not assigned")}</p></div></div>
      <div class="drawer-section-title">Personal information</div><div class="detail-grid">${detail("Phone number",t.phone)}${detail("Email",t.email)}${detail("Gender",t.gender)}${detail("Date of birth",t.dob)}${detail("Address",t.address)}${detail("Year joined",t.joined)}${detail("Qualification",t.qualification)}${detail("Head of department",t.hod)}</div>
      <div class="drawer-section-title">Subjects and classes taught</div><div class="table-wrap"><table style="min-width:0"><thead><tr><th>Subject</th><th>Classes</th></tr></thead><tbody>${t.subjects.map(s=>`<tr><td>${escapeHTML(s.name)}</td><td>${escapeHTML(s.classes)}</td></tr>`).join("")}</tbody></table></div>
      <div class="drawer-actions"><button class="btn btn-primary" data-edit-teacher="${t.id}">Edit teacher details</button><button class="btn btn-outline" id="drawerBackToTeachers">← Back to teachers</button></div>`);
  }
  function teacherForm(t=null){const editing=!!t;return `<form id="teacherForm" data-editing="${editing?t.id:""}">
    <div class="field-grid">
      <div class="field"><label>Full name *</label><input name="name" required value="${escapeHTML(t?.name||"")}" placeholder="Teacher's full name"></div>
      <div class="field"><label>Phone number *</label><input name="phone" required value="${escapeHTML(t?.phone||"")}" placeholder="07xx xxx xxx"></div>
      <div class="field"><label>Email address</label><input name="email" type="email" value="${escapeHTML(t?.email||"")}"></div>
      <div class="field"><label>Gender</label><select name="gender"><option value="">Select gender</option>${["Male","Female"].map(x=>`<option ${t?.gender===x?"selected":""}>${x}</option>`).join("")}</select></div>
      <div class="field"><label>Date of birth</label><input name="dob" type="date" value="${escapeHTML(t?.dob||"")}"></div>
      <div class="field"><label>Qualification</label><input name="qualification" value="${escapeHTML(t?.qualification||"")}"></div>
      <div class="field"><label>Address</label><input name="address" value="${escapeHTML(t?.address||"")}"></div>
      <div class="field"><label>Year joined</label><input name="joined" value="${escapeHTML(t?.joined||"")}" placeholder="2026"></div>
      <div class="field"><label>Head of department</label><input name="hod" value="${escapeHTML(t?.hod||"")}" placeholder="e.g. Mathematics"></div>
      <div class="field"><label>Profile picture</label><input name="photo" type="file" accept="image/*"></div>
      <div class="field full"><label>Subjects and classes taught *</label><textarea name="subjects" required placeholder="One subject per line, in this format: Mathematics | S.1, S.2, S.3">${escapeHTML(t?t.subjects.map(s=>`${s.name} | ${s.classes}`).join("\n"):"")}</textarea><small class="small-muted">Enter one subject per line using: Subject name | Classes taught.</small></div>
    </div>
    <div class="form-actions"><button class="btn btn-light" type="reset">↺ Reset form</button><button class="btn btn-outline" type="button" data-close-modal>Cancel</button><button class="btn btn-primary" type="submit">${editing?"Save changes":"Add teacher"}</button></div>
  </form>`;}

  function renderComments(){return `<section class="content-panel"><div class="toolbar"><div><h3>Anonymous school comments</h3><p class="panel-description">Comments are anonymous. Sender identity and sender category are hidden.</p></div><span class="status-pill status-review">${state.comments.length} comments</span></div>
    <div id="commentFeed" class="comment-feed">${commentCards()}</div></section>`;}
  function commentCards(){
    let shared=[];try{shared=JSON.parse(localStorage.getItem("skod-anon-comments")||"[]");if(!Array.isArray(shared))shared=[];}catch(e){shared=[];}
    const submitted=shared.map(c=>({text:c.message,date:c.created?new Date(c.created).toLocaleDateString():"Recently submitted"}));
    const all=[...submitted,...state.comments];
    return all.map(c=>`<article class="comment-card"><div class="comment-meta"><span class="source-tag">Anonymous</span><small>${escapeHTML(c.date)}</small></div><p>${escapeHTML(c.text)}</p></article>`).join("")||'<div class="empty-state">No comments have been submitted.</div>';
  }

  function renderCommunication(){return `<div class="content-grid"><section class="content-panel"><h3>Send an announcement</h3><p class="panel-description">Send a targeted announcement or notification message to a selected school audience.</p>
    <form id="announcementForm"><div class="field-grid">
      <div class="field full"><label>Recipient group *</label><select name="recipientType" id="recipientType" required><option value="Parents">All parents</option><option value="Individual parent">Individual parent</option><option value="Teachers">All teachers</option><option value="DOS">Director of Studies (DOS)</option></select></div>
      <div class="field full hidden" id="individualRecipient"><label>Parent name or contact *</label><input name="recipient" placeholder="Enter parent's name or phone number"></div>
      <div class="field full"><label>Announcement title *</label><input name="title" required placeholder="Enter announcement title"></div>
      <div class="field full"><label>Message *</label><textarea name="message" required placeholder="Write your announcement or notification..."></textarea></div>
    </div><div class="form-actions"><button type="reset" class="btn btn-light">↺ Reset</button><button type="submit" class="btn btn-primary">Send announcement</button></div></form>
  </section><section class="content-panel"><h3>Recent announcements</h3><p class="panel-description">Recent announcements from the Headteacher's office.</p><div id="announcementHistory"><div class="approval-row"><div><strong>Parents' general meeting</strong><small>All parents · Yesterday</small></div><span class="status-pill status-published">Sent</span></div><div class="approval-row"><div><strong>Staff briefing</strong><small>All teachers · Monday</small></div><span class="status-pill status-published">Sent</span></div><div class="approval-row"><div><strong>Academic report review</strong><small>DOS · Friday</small></div><span class="status-pill status-published">Sent</span></div></div></section></div>`;}

  function renderCalendar(){return `<section class="content-panel"><div class="toolbar"><div><h3>School calendar</h3><p class="panel-description">Upcoming activities and important school dates.</p></div><button class="btn btn-primary" id="addActivity">＋ Add activity</button></div><div class="activity-list">${state.activities.map(a=>`<div class="activity-item"><div class="activity-date"><strong>${a.day}</strong><small>${a.month}</small></div><div><strong>${escapeHTML(a.title)}</strong><small>${escapeHTML(a.detail)}</small></div></div>`).join("")}</div></section>`;}
  function renderReports(){return `<div class="content-grid"><section class="content-panel"><h3>School reports</h3><p class="panel-description">Quick access to school-wide summaries.</p><div class="approval-row"><div><strong>Student enrolment summary</strong><small>Student population by class</small></div><button class="action-link" data-report="Student enrolment summary">View</button></div><div class="approval-row"><div><strong>Teacher listing</strong><small>Current teacher records</small></div><button class="action-link" data-report="Teacher listing">View</button></div><div class="approval-row"><div><strong>Yesterday's attendance report</strong><small>Attendance by class</small></div><button class="action-link" data-report="Yesterday's attendance report">View</button></div></section><section class="content-panel"><h3>Academic reports</h3><p class="panel-description">Final-approved examinations are the examinations made available in student academic reports.</p>${state.exams.filter(e=>e.published).map(e=>`<div class="approval-row"><div><strong>${escapeHTML(e.name)}</strong><small>${e.term}, ${e.year}</small></div><span class="status-pill status-published">Published</span></div>`).join("")||'<div class="empty-state">No examinations have received final approval yet.</div>'}</section></div>`;}
  function renderRecovery(){return `<div class="recovery-hub"><div class="recovery-hub-head"><div class="recovery-hub-icon">⌕</div><div><span class="section-kicker">RESTRICTED SCHOOL SUPPORT</span><h2>Account Recovery Assistant</h2><p>Authorise a guest to search only basic student, parent, teacher or nurse identity details. The guest works in a separate, restricted interface and cannot see the Headteacher portal.</p></div></div><div class="recovery-rules"><div><strong>Restricted information</strong><span>Names, school identifiers and contact details only.</span></div><div><strong>Time-limited access</strong><span>Guest access expires automatically.</span></div><div><strong>Audited activity</strong><span>Every search is recorded for Headteacher review.</span></div></div><section class="content-panel recovery-authorise"><div class="recovery-panel-heading"><div><span class="section-kicker">AUTHORISE ACCESS</span><h3>Guest account details</h3><p class="panel-description">Do not authorise a guest unless their identity and phone number have been verified.</p></div><span class="recovery-lock">Restricted</span></div><div class="recovery-form-grid"><div class="form-group"><label for="recoveryGuestName">Guest full name</label><input id="recoveryGuestName" autocomplete="name" placeholder="Full name" maxlength="100"></div><div class="form-group"><label for="recoveryGuestPhone">Verified phone number</label><input id="recoveryGuestPhone" type="tel" autocomplete="tel" inputmode="tel" placeholder="07xx xxx xxx" maxlength="20"></div><div class="form-group"><label for="recoveryExpiry">Access expires</label><input id="recoveryExpiry" type="datetime-local"></div></div><div class="recovery-authorise-actions"><button class="btn btn-primary" id="authoriseRecoveryGuest">Authorise and open restricted workspace</button><span id="recoveryGuestStatus" class="inline-note" role="status">No guest access is currently authorised.</span></div></section><section class="content-panel recovery-audit"><div class="recovery-panel-heading"><div><span class="section-kicker">HEADTEACHER CONTROL</span><h3>Access history</h3><p class="panel-description">Review guest access and search activity from this school.</p></div></div><div id="recoveryAuditLog" class="timeline">${(()=>{const logs=JSON.parse(localStorage.getItem("skod-recovery-audit")||"[]");return logs.length?logs.slice(0,30).map(x=>`<div class="timeline-item"><div><strong>${escapeHTML(x.type||"Account search")}: ${escapeHTML(x.query||"")}</strong><small>${escapeHTML(x.at||"")} · ${escapeHTML(x.guest||"")}</small></div></div>`).join(""):`<p class="small-muted">No recovery activity recorded yet.</p>`})()}</div></section></div>`;}
  function renderAdministration(){return `<div class="content-grid"><section class="content-panel"><h3>School information</h3><p class="panel-description">School information and institutional details.</p><div class="detail-grid">${detail("School name","Greenfield Secondary School")}${detail("School level","Secondary")}${detail("Location","Kampala, Uganda")}${detail("Portal","Headteacher")}</div></section><section class="content-panel"><h3>Portal information</h3><p class="panel-description">Manage the school information available in this workspace.</p><div class="inline-note">Updates are reflected in this workspace.</div><button class="btn btn-light" id="restoreWorkspace">↺ Restore workspace information</button></section></div>`;}

  function restoreWorkspace(){state.notes=[{id:1,text:"Review the S.4 academic progress report.",done:false},{id:2,text:"Meet the heads of department on Friday.",done:false},{id:3,text:"Confirm preparations for the parents' meeting.",done:true}];state.comments=state.comments.slice(0,4);state.exams.forEach(e=>e.published=false);renderDashboard();if(state.page!=="dashboard")renderPage(state.page);toast("Dashboard restored.");}

  // Event handling
  document.addEventListener("click",e=>{
    const go=e.target.closest("[data-go]");if(go){navigate(go.dataset.go);return;}
    const nav=e.target.closest("[data-page]");if(nav){navigate(nav.dataset.page);return;}
    if(e.target.id==="authoriseRecoveryGuest"){const name=$("#recoveryGuestName").value.trim(),phone=$("#recoveryGuestPhone").value.trim(),expiry=$("#recoveryExpiry").value;if(!name||!phone||!expiry){toast("Complete all guest details.");return;}if(!/^\+?[0-9\s()-]{9,20}$/.test(phone)){toast("Enter a valid phone number.");return;}if(new Date(expiry)<=new Date()){toast("Choose an expiry time in the future.");return;}if(!confirm("Authorise this person for restricted biodata recovery only?"))return;const guest={name,phone,expiry,authorisedBy:"Current Headteacher",authorisedAt:new Date().toISOString()};localStorage.setItem("skod-recovery-guest",JSON.stringify(guest));$("#recoveryGuestStatus").textContent=`Restricted access authorised for ${name}.`;const audit=JSON.parse(localStorage.getItem("skod-recovery-audit")||"[]");audit.unshift({type:"Guest access authorised",query:name,at:new Date().toLocaleString(),guest:"Headteacher"});localStorage.setItem("skod-recovery-audit",JSON.stringify(audit));window.open("recovery-assistant.html","_blank","noopener");toast("Restricted recovery workspace opened.");return;}

    const viewS=e.target.closest("[data-view-student]");if(viewS){showStudent(viewS.dataset.viewStudent);return;}
    const viewT=e.target.closest("[data-view-teacher]");if(viewT){teacherConfirmation(viewT.dataset.viewTeacher);return;}
    const approve=e.target.closest("[data-final-approve]");if(approve){const exam=state.exams.find(x=>x.id===approve.dataset.finalApprove);if(!exam||!exam.dosApproved)return;openModal("Final examination approval",`<div class="confirm-box"><strong>Approve ${escapeHTML(exam.name)}?</strong><p>You are giving the final school approval for ${escapeHTML(exam.name)} (${exam.term}, ${exam.year}). After approval, these results will be available in student academic reports.</p></div><div class="form-actions"><button class="btn btn-outline" data-close-modal>Cancel</button><button class="btn btn-primary" data-publish-exam="${exam.id}">Confirm final approval</button></div>`);return;}
    const publish=e.target.closest("[data-publish-exam]");if(publish){const ex=state.exams.find(x=>x.id===publish.dataset.publishExam);if(ex){ex.published=true;closeModal();renderPage("academics");toast("Final approval completed. Results are now available in student academic reports.");}return;}
    const confirmT=e.target.closest("[data-confirm-teacher]");if(confirmT){showTeacher(confirmT.dataset.confirmTeacher);return;}
    const editT=e.target.closest("[data-edit-teacher]");if(editT){const t=state.teachers.find(x=>x.id===editT.dataset.editTeacher);if(t)openModal("Edit teacher details",teacherForm(t));return;}
    if(e.target.closest("[data-close-modal]")){closeModal();return;}
    if(e.target.closest("#modalClose")){closeModal();return;}
    if(e.target.closest("#backButton")){goBack();return;}
    if(e.target.closest("#menuBtn")){openSidebar();return;}
    if(e.target.closest("#closeSidebar")||e.target.closest("#sidebarOverlay")){closeSidebar();return;}
    if(e.target.closest("#drawerClose")){closeDrawer();return;}
    if(e.target.closest("#drawerBack")||e.target.closest("#drawerBackToStudents")){closeDrawer();if(state.page!=="students")navigate("students");return;}
    if(e.target.closest("#drawerBackToTeachers")){closeDrawer();if(state.page!=="staff")navigate("staff");return;}
    const done=e.target.closest("[data-note-remove]");if(done){state.notes=state.notes.filter(n=>n.id!==Number(done.dataset.noteRemove));renderNotes();return;}
    const addTeacher=e.target.closest("#addTeacherButton");if(addTeacher){openModal("Add a teacher",teacherForm());return;}

    if(e.target.closest("#restoreWorkspace")){restoreWorkspace();return;}
    if(e.target.closest("#addActivity")){openModal("Add school activity",`<form id="activityForm"><div class="field-grid"><div class="field"><label>Activity title *</label><input name="title" required></div><div class="field"><label>Date *</label><input name="date" type="date" required></div><div class="field full"><label>Details</label><input name="detail" placeholder="Venue or time"></div></div><div class="form-actions"><button class="btn btn-light" type="reset">↺ Reset</button><button class="btn btn-primary" type="submit">Add activity</button></div></form>`);return;}
    const report=e.target.closest("[data-report]");if(report){openModal(report.dataset.report,`<p class="panel-description">Report information will appear here when report data is connected.</p><div class="metric-strip"><div class="metric-box"><strong>${report.dataset.report.includes("Teacher")?"64":"1,248"}</strong><span>Records</span></div><div class="metric-box"><strong>2026</strong><span>Academic year</span></div><div class="metric-box"><strong>Greenfield</strong><span>School</span></div></div>`);return;}
    if(e.target.closest("#resetPageButton")){if(state.page==="dashboard"){state.notes=[];renderNotes();toast("Personal notes cleared.");}else{renderPage(state.page);toast("Current page reset.");}return;}
    if(e.target.closest("#profileButton")){openModal("Headteacher account",'<div class="metric-strip"><div class="metric-box"><strong>HT</strong><span>Signed-in role</span></div><div class="metric-box"><strong>Greenfield</strong><span>School</span></div></div><p class="panel-description">Account profile and school access settings are managed by the authorised account administrator.</p>');return;}
    if(e.target.closest("#notificationBtn")){openModal("Notifications",'<div class="approval-row"><div><strong>Examination marks approved by DOS</strong><small>Academic office · Today</small></div><span class="status-pill status-review">New</span></div><div class="approval-row"><div><strong>New school comment submitted</strong><small>School comments · Today</small></div><span class="status-pill status-review">New</span></div>');return;}
  });

  document.addEventListener("change",e=>{
    if(e.target.matches("[data-note-done]")){const n=state.notes.find(x=>x.id===Number(e.target.dataset.noteDone));if(n){n.done=e.target.checked;renderNotes();}}
    if(e.target.id==="studentClassFilter"||e.target.id==="studentSearch")filterStudents();
    if(e.target.id==="teacherHodFilter"||e.target.id==="teacherSubjectFilter"||e.target.id==="teacherSearch")filterTeachers();
    if(e.target.id==="recipientType"){$("#individualRecipient")?.classList.toggle("hidden",e.target.value!=="Individual parent");}
  });
  document.addEventListener("input",e=>{
    if(e.target.id==="studentSearch")filterStudents();
    if(e.target.id==="teacherSearch")filterTeachers();
  });
  function filterStudents(){const q=($("#studentSearch")?.value||"").toLowerCase(),cl=$("#studentClassFilter")?.value||"";const rows=state.students.filter(s=>(!cl||s.class===cl)&&(`${s.name} ${s.id}`.toLowerCase().includes(q)));$("#studentRows").innerHTML=studentRows(rows);}
  function filterTeachers(){const q=($("#teacherSearch")?.value||"").toLowerCase(),hod=$("#teacherHodFilter")?.value||"",sub=$("#teacherSubjectFilter")?.value||"";const rows=state.teachers.filter(t=>(!hod||t.hod===hod)&&(!sub||t.subjects.some(s=>s.name===sub))&&(`${t.name} ${t.id}`.toLowerCase().includes(q)));$("#teacherRows").innerHTML=teacherRows(rows);}

  document.addEventListener("submit",e=>{
    if(e.target.id==="noteForm"){e.preventDefault();const value=$("#noteInput").value.trim();if(value){state.notes.unshift({id:Date.now(),text:value,done:false});$("#noteInput").value="";renderNotes();toast("Personal note added.");}return;}
    if(e.target.id==="teacherForm"){e.preventDefault();const form=e.target,fd=new FormData(form);const subjects=String(fd.get("subjects")||"").split("\n").map(line=>{const p=line.split("|");return{name:(p[0]||"").trim(),classes:(p[1]||"").trim()};}).filter(x=>x.name&&x.classes);if(!subjects.length){toast("Add at least one subject and its classes.");return;}
      const id=form.dataset.editing;if(id){const t=state.teachers.find(x=>x.id===id);Object.assign(t,{name:fd.get("name"),phone:fd.get("phone"),email:fd.get("email"),gender:fd.get("gender"),dob:fd.get("dob"),qualification:fd.get("qualification"),address:fd.get("address"),joined:fd.get("joined"),hod:fd.get("hod"),subjects});}
      else{state.teachers.push({id:"T"+String(Date.now()).slice(-5),name:fd.get("name"),phone:fd.get("phone"),email:fd.get("email"),gender:fd.get("gender"),dob:fd.get("dob"),qualification:fd.get("qualification"),address:fd.get("address"),joined:fd.get("joined"),hod:fd.get("hod"),subjects,photo:""});}
      closeModal();closeDrawer();renderPage("staff");toast(id?"Teacher details updated.":"Teacher added successfully.");return;
    }
    if(e.target.id==="announcementForm"){e.preventDefault();const fd=new FormData(e.target);const target=fd.get("recipientType");if(target==="Individual parent"&&!String(fd.get("recipient")||"").trim()){toast("Enter the individual parent's name or contact.");return;}const recipient=target==="Individual parent"?`${fd.get("recipient")} (Parent)` : target;e.target.reset();$("#individualRecipient")?.classList.add("hidden");$("#announcementHistory").insertAdjacentHTML("afterbegin",`<div class="approval-row"><div><strong>${escapeHTML(fd.get("title"))}</strong><small>${escapeHTML(recipient)} · Just now</small></div><span class="status-pill status-published">Sent</span></div>`);toast("Announcement sent to "+recipient+".");return;}
    if(e.target.id==="activityForm"){e.preventDefault();const fd=new FormData(e.target),d=new Date(fd.get("date"));state.activities.push({day:String(d.getDate()).padStart(2,"0"),month:d.toLocaleString("en",{month:"short"}).toUpperCase(),title:fd.get("title"),detail:fd.get("detail")||"School activity"});closeModal();renderPage("calendar");renderActivities();toast("School activity added.");return;}
  });

  $("#drawerBack").addEventListener("click",closeDrawer);
  $("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal();});
  $("#currentDate").textContent=new Date().toLocaleDateString("en-UG",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
  renderDashboard();
})();