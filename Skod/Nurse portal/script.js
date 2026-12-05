const students = [
  { id: "STU-1042", name: "Amina Nansubuga", age: 14, cls: "S.2 Blue" },
  { id: "STU-1088", name: "Brian Okello", age: 16, cls: "S.4 East" },
  { id: "STU-1103", name: "Cynthia Atim", age: 13, cls: "S.1 Green" },
  { id: "STU-1127", name: "Daniel Mugisha", age: 15, cls: "S.3 North" },
  { id: "STU-1164", name: "Esther Nakato", age: 17, cls: "S.5 Arts" },
  { id: "STU-1190", name: "Faridah Kato", age: 12, cls: "S.1 Blue" },
  { id: "STU-1211", name: "George Ouma", age: 15, cls: "S.3 East" },
  { id: "STU-1239", name: "Hannah Achieng", age: 14, cls: "S.2 North" },
];
const illnesses = [
  "Flu",
  "Cough",
  "Headache",
  "Fever",
  "Stomach ache",
  "Diarrhoea",
  "Vomiting",
  "Common cold",
  "Sore throat",
  "Skin infection",
  "Eye infection",
  "Injury",
  "Other",
];
const returnPeriods = [
  "Prep",
  "After preps",
  "At break",
  "After break",
  "At lunch",
  "After lunch",
  "After lessons",
  "After supper",
  "During evening preps",
  "After evening preps",
];
const key = "skod_nurse_dashboard_v3";
let db = JSON.parse(localStorage.getItem(key) || "null");
if (!db) {
  db = {
    treatments: [
      {
        id: 1,
        sid: "STU-1042",
        sicknesses: ["Flu", "Cough"],
        taken: 1,
        total: 3,
        next: "At break",
        priority: "routine",
        comment: "Encourage fluids.",
        status: "active",
        created: Date.now() - 86400000,
        updated: Date.now(),
        doseTimes: [Date.now() - 3600000],
      },
      {
        id: 2,
        sid: "STU-1088",
        sicknesses: ["Headache"],
        taken: 2,
        total: 2,
        next: "After lessons",
        priority: "completed",
        comment: "Review if symptoms persist.",
        status: "completed",
        created: Date.now() - 2 * 86400000,
        updated: Date.now(),
        doseTimes: [Date.now() - 86400000, Date.now() - 3600000],
      },
      {
        id: 3,
        sid: "STU-1127",
        sicknesses: ["Fever"],
        taken: 1,
        total: 3,
        next: "After lunch",
        priority: "attention",
        comment: "Please reassess the student.",
        status: "active",
        created: Date.now() - 86400000,
        updated: Date.now(),
        doseTimes: [Date.now() - 7200000],
      },
    ],
    activity: [],
  };
  save();
}
// Migrate older local demo data without retaining or displaying medicine information.
db.treatments.forEach((t) => {
  delete t.medicines;
  if (!Array.isArray(t.doseTimes)) t.doseTimes = [];
  if (typeof t.taken !== "number") t.taken = 0;
});
let selectedId = null,
  selectedSicknesses = [],
  newTreatmentId = null;
function save() {
  localStorage.setItem(key, JSON.stringify(db));
}
function getStudent(id) {
  return students.find((s) => s.id === id);
}
function activeFor(id) {
  return db.treatments.filter((t) => t.sid === id && t.status === "active");
}
function initials(n) {
  return n
    .split(" ")
    .map((x) => x[0])
    .slice(0, 2)
    .join("");
}
function time(t) {
  return new Date(t).toLocaleString([], {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
function esc(s) {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function toast(m) {
  let e = document.getElementById("toast");
  e.textContent = m;
  e.classList.add("show");
  setTimeout(() => e.classList.remove("show"), 2400);
}
function log(msg) {
  db.activity.unshift({ msg, time: Date.now(), by: "Nurse account" });
  db.activity = db.activity.slice(0, 100);
  save();
}
function go(id) {
  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.toggle("active", v.id === id));
  document
    .querySelectorAll(".nav")
    .forEach((n) => n.classList.toggle("active", n.dataset.view === id));
  document.getElementById("sidebar").classList.remove("open");
  renderAll();
  scrollTo({ top: 0, behavior: "smooth" });
}
document
  .querySelectorAll(".nav")
  .forEach((n) => (n.onclick = () => go(n.dataset.view)));
document.getElementById("menuBtn").onclick = () =>
  document.getElementById("sidebar").classList.toggle("open");
document.getElementById("today").textContent = new Date().toLocaleDateString(
  [],
  { weekday: "short", day: "numeric", month: "short", year: "numeric" },
);
function matches(q, only) {
  let a = students.filter(
    (s) =>
      s.name.toLowerCase().includes(q.toLowerCase()) ||
      s.id.toLowerCase().includes(q.toLowerCase()),
  );
  return only ? a.filter((s) => activeFor(s.id).length) : a;
}
function result(s) {
  return `<button class="result" onclick="selectStudent('${s.id}')"><strong>${s.id}</strong><strong>${s.name}</strong><span class="age-col">${s.age} yrs</span><span class="class-col">${s.cls}</span></button>`;
}
function searchRender(input, box, check) {
  let q = document.getElementById(input).value.trim(),
    only = document.getElementById(check).checked,
    el = document.getElementById(box),
    a = q ? matches(q, only) : [];
  el.classList.add("show");
  el.innerHTML = a.length
    ? a.map(result).join("")
    : `<div class="empty"><strong>${q ? "No matching students" : "Start typing a student name"}</strong>${only ? "Only students with active treatment are included." : "Search by student name or ID."}</div>`;
}
["homeSearch", "visitSearch"].forEach((id, i) =>
  document
    .getElementById(id)
    .addEventListener("input", () =>
      searchRender(
        id,
        i ? "visitResults" : "homeResults",
        i ? "visitOngoing" : "homeOngoing",
      ),
    ),
);
["homeOngoing", "visitOngoing"].forEach((id, i) =>
  document
    .getElementById(id)
    .addEventListener("change", () =>
      searchRender(
        i ? "visitSearch" : "homeSearch",
        i ? "visitResults" : "homeResults",
        id,
      ),
    ),
);
function selectStudent(id) {
  selectedId = id;
  selectedSicknesses = [];
  newTreatmentId = null;
  let s = getStudent(id);
  document.getElementById("selectedStudent").innerHTML =
    `<div class="student-banner"><div class="person-icon">${initials(s.name)}</div><div class="grow"><strong>${s.name}</strong><div class="sub">${s.id} · ${s.age} years · ${s.cls}</div></div><span class="badge ${activeFor(id).length ? "b-amber" : "b-green"}">${activeFor(id).length ? "Ongoing treatment" : "No ongoing treatment"}</span></div>`;
  document.getElementById("studentWorkspace").style.display = "block";
  renderStudentCases();
  renderChips();
  document.getElementById("firstDosePanel").style.display = "none";
  document
    .getElementById("studentWorkspace")
    .scrollIntoView({ behavior: "smooth", block: "nearest" });
  log(`Opened sickbay visit for ${s.name}.`);
}
function renderStudentCases() {
  let cases = activeFor(selectedId);
  document.getElementById("studentCases").innerHTML = cases.length
    ? cases.map(treatmentCard).join("")
    : `<div class="notice" style="margin-bottom:12px">This student has no ongoing sickbay treatment. Select the sickness or sicknesses below to start a new treatment.</div>`;
}
function options(selected) {
  return returnPeriods
    .map((p) => `<option ${p === selected ? "selected" : ""}>${p}</option>`)
    .join("");
}
function treatmentCard(t) {
  let pct = Math.min(100, (t.taken / t.total) * 100);
  return `<div class="case"><div class="case-head"><div><div class="case-title">${t.sicknesses.map(esc).join(" + ")}</div><div class="case-sub">Treatment group · ${t.taken >= t.total ? "Completed" : "Ongoing"}</div></div><span class="badge ${t.priority === "attention" ? "b-red" : "b-green"}">${t.priority === "attention" ? "Needs attention" : "Routine"}</span></div><div class="case-meta"><span>Next visit: <strong>${esc(t.next || "Not selected")}</strong></span><span>Last dose: <strong>${t.doseTimes.length ? time(t.doseTimes[t.doseTimes.length - 1]) : "Not recorded"}</strong></span></div><div class="progress"><span style="width:${pct}%"></span></div><div class="dose-row"><div><strong>${t.taken} of ${t.total} visit doses given</strong><div class="dose-time">One dose is recorded for this grouped treatment visit.</div></div><button class="btn btn-green btn-sm" ${t.taken >= t.total ? "disabled" : ""} onclick="recordDose(${t.id})">✓ Taken dose</button></div><div class="next-visit-control"><label for="next-${t.id}"><strong>Next visit on this visit</strong></label><select id="next-${t.id}">${options(t.next)}</select><button class="btn btn-soft btn-sm" onclick="updateNextVisit(${t.id})">Save next visit</button></div><div class="dose-row"><span class="sub">${t.comment ? `Nurse comment: ${esc(t.comment)}` : "No nurse comment"}</span><button class="btn btn-soft btn-sm" onclick="showCompletedAdvice(${t.id})">${t.taken >= t.total ? "Advice & remove" : "Treatment details"}</button></div></div>`;
}
function renderChips() {
  document.getElementById("illnessChips").innerHTML = illnesses
    .map(
      (x) =>
        `<button type="button" class="chip ${selectedSicknesses.includes(x) ? "selected" : ""}" onclick="toggleSickness('${x}')">${x}</button>`,
    )
    .join("");
  document.getElementById("customSicknessWrap").style.display =
    selectedSicknesses.includes("Other") ? "block" : "none";
}
function toggleSickness(x) {
  selectedSicknesses = selectedSicknesses.includes(x)
    ? selectedSicknesses.filter((v) => v !== x)
    : [...selectedSicknesses, x];
  renderChips();
}
function saveTreatment() {
  if (!selectedId) {
    toast("Select a student first");
    return;
  }
  let sicknesses = [...selectedSicknesses];
  if (sicknesses.includes("Other")) {
    let custom = document.getElementById("customSicknessName").value.trim();
    if (!custom) {
      toast("Enter the name of the other sickness");
      document.getElementById("customSicknessName").focus();
      return;
    }
    sicknesses = sicknesses.filter((x) => x !== "Other").concat(custom);
  }
  if (!sicknesses.length) {
    toast("Select at least one sickness");
    return;
  }
  let total = Number(document.getElementById("totalDoses").value);
  if (!Number.isInteger(total) || total < 1) {
    toast("Enter the total number of visit doses");
    return;
  }
  let next = document.getElementById("returnTime").value;
  if (!next) {
    toast("Select the expected return time");
    return;
  }
  let priority = document.querySelector('input[name="priority"]:checked').value,
    comment = document.getElementById("comment").value.trim();
  if (priority === "attention" && !comment) {
    toast("A comment is required for Needs attention");
    document.getElementById("comment").focus();
    return;
  }
  let now = Date.now(),
    t = {
      id: now,
      sid: selectedId,
      sicknesses,
      taken: 0,
      total,
      next,
      priority,
      comment,
      status: "active",
      created: now,
      updated: now,
      doseTimes: [],
    };
  db.treatments.push(t);
  newTreatmentId = t.id;
  log(
    `Created sickbay treatment for ${getStudent(selectedId).name}: ${sicknesses.join(", ")}. First visit dose is awaiting confirmation.`,
  );
  save();
  toast("Treatment saved. Record the first dose after it is given.");
  clearTreatmentForm();
  renderStudentCases();
  renderAll();
  document.getElementById("firstDosePanel").style.display = "flex";
  document.getElementById("firstDoseButton").onclick = () => recordDose(t.id);
  document
    .getElementById("firstDosePanel")
    .scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function clearTreatmentForm() {
  selectedSicknesses = [];
  renderChips();
  document.getElementById("totalDoses").value = "";
  document.getElementById("returnTime").value = "";
  document.getElementById("customSicknessName").value = "";
  document.getElementById("comment").value = "";
  document.querySelector('input[name="priority"][value="routine"]').checked =
    true;
  priorityChanged();
}
document.getElementById("saveTreatment").onclick = saveTreatment;
function updateNextVisit(id) {
  let t = db.treatments.find((x) => x.id === id);
  if (!t || t.status !== "active") return;
  let value = document.getElementById(`next-${id}`).value;
  if (!value) {
    toast("Select the next visit time");
    return;
  }
  t.next = value;
  t.updated = Date.now();
  log(`Updated next visit for ${getStudent(t.sid).name} to ${value}.`);
  save();
  toast("Next visit updated.");
  renderStudentCases();
  renderAll();
}
function recordDose(id) {
  let t = db.treatments.find((x) => x.id === id);
  if (!t || t.status !== "active" || t.taken >= t.total) return;
  let nextEl = document.getElementById(`next-${id}`);
  if (nextEl) t.next = nextEl.value;
  let now = Date.now();
  t.taken++;
  t.updated = now;
  t.doseTimes.push(now);
  if (t.taken >= t.total) t.status = "completed";
  log(
    `Dose ${t.taken}/${t.total} recorded for ${getStudent(t.sid).name} — ${t.sicknesses.join(", ")} at ${time(now)}. Next visit: ${t.next}.`,
  );
  save();
  toast(
    t.status === "completed"
      ? "All visit doses completed. Review advice."
      : "Visit dose recorded and next visit saved.",
  );
  renderStudentCases();
  renderAll();
  if (newTreatmentId === id && t.taken > 0)
    document.getElementById("firstDosePanel").style.display = "none";
}
function resetStudent() {
  selectedId = null;
  newTreatmentId = null;
  document.getElementById("visitSearch").value = "";
  document.getElementById("selectedStudent").innerHTML = "";
  document.getElementById("studentWorkspace").style.display = "none";
  document.getElementById("visitResults").innerHTML =
    '<div class="empty"><strong>Search for another student</strong>Type a name to start the next visit.</div>';
  document.getElementById("visitResults").classList.add("show");
  document.getElementById("firstDosePanel").style.display = "none";
  clearTreatmentForm();
  document.getElementById("visitSearch").focus();
}
function showCompletedAdvice(id) {
  let t = db.treatments.find((x) => x.id === id),
    s = getStudent(t.sid);
  document.getElementById("modalTitle").textContent =
    t.status === "completed" ? "Treatment completed" : "Treatment details";
  document.getElementById("modalBody").innerHTML =
    `<div class="student-banner"><div class="person-icon">${initials(s.name)}</div><div class="grow"><strong>${s.name}</strong><div class="sub">${s.id} · ${s.age} years · ${s.cls}</div></div><span class="badge ${t.status === "completed" ? "b-green" : "b-amber"}">${t.status === "completed" ? "Completed" : "Ongoing"}</span></div><div class="case"><strong>${t.sicknesses.map(esc).join(" + ")}</strong><p style="font-size:10px;margin-top:8px">${t.taken}/${t.total} visit doses recorded</p><p class="sub" style="margin-top:5px">Expected return: ${esc(t.next || "Not selected")}</p></div>${t.status === "completed" ? `<div class="notice" style="margin-bottom:13px"><strong>General advice to provide as appropriate</strong><br>• Maintain adequate hydration.<br>• Get sufficient rest.<br>• Follow the health professional's instructions.<br>• Return to the sickbay if symptoms persist or worsen.</div><p class="hint" style="margin-bottom:12px">Removing this profile clears it from active sickbay records. The student's historical profile remains available.</p><button class="btn btn-red btn-block" onclick="removeTreatment(${id})">Remove from ongoing sickbay</button>` : `<p class="sub">This treatment is still ongoing. Record the next visit dose from the selected student's visit screen.</p>`}`;
  document.getElementById("modalBg").classList.add("show");
}
function removeTreatment(id) {
  let t = db.treatments.find((x) => x.id === id);
  if (!t) return;
  t.status = "removed";
  t.updated = Date.now();
  log(`Removed completed sickbay treatment for ${getStudent(t.sid).name}.`);
  save();
  closeModal();
  toast("Removed from active sickbay records");
  if (selectedId === t.sid) renderStudentCases();
  renderAll();
}
function openProfile(id) {
  let s = getStudent(id),
    list = db.treatments.filter((t) => t.sid === id);
  document.getElementById("modalTitle").textContent = "Student sick profile";
  document.getElementById("modalBody").innerHTML =
    `<div class="student-banner"><div class="person-icon">${initials(s.name)}</div><div class="grow"><strong>${s.name}</strong><div class="sub">${s.id} · ${s.age} years · ${s.cls}</div></div></div>${list.length ? list.map((t) => `<div class="case"><div class="case-head"><strong>${t.sicknesses.map(esc).join(" + ")}</strong><span class="badge ${t.status === "active" ? "b-amber" : t.status === "completed" ? "b-green" : "b-blue"}">${t.status}</span></div><div class="case-meta"><span>Doses: ${t.taken}/${t.total}</span><span>Next: ${esc(t.next || "—")}</span><span>Follow-up: ${t.priority === "attention" ? "Needs attention" : "Routine"}</span></div>${t.comment ? `<p class="sub" style="margin-top:7px">Nurse comment: ${esc(t.comment)}</p>` : ""}<p class="sub" style="margin-top:6px">Recorded dose times: ${t.doseTimes.map(time).join(" · ") || "—"}</p></div>`).join("") : '<div class="empty">No sickbay history for this student.</div>'}`;
  document.getElementById("modalBg").classList.add("show");
}
function closeModal() {
  document.getElementById("modalBg").classList.remove("show");
}
function renderProfiles() {
  let q = (document.getElementById("profileSearch").value || "").toLowerCase(),
    list = students.filter(
      (s) => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q),
    );
  document.getElementById("profileList").innerHTML =
    `<div class="table-wrap"><table><thead><tr><th>STUDENT</th><th>AGE</th><th>CLASS</th><th>RECORDS</th><th></th></tr></thead><tbody>${list.map((s) => `<tr><td><div class="person-cell"><div class="mini">${initials(s.name)}</div><div><strong>${s.name}</strong><div class="hint">${s.id}</div></div></div></td><td>${s.age}</td><td>${s.cls}</td><td>${db.treatments.filter((t) => t.sid === s.id).length}</td><td><button class="btn btn-soft btn-sm" onclick="openProfile('${s.id}')">View profile</button></td></tr>`).join("")}</tbody></table></div>`;
}
function renderActivity() {
  let html =
    db.activity
      .map(
        (a) =>
          `<div class="activity"><span class="dot"></span><p><strong>${esc(a.msg)}</strong><br><small>${esc(a.by)} · ${time(a.time)}</small></p></div>`,
      )
      .join("") || '<div class="empty">No nurse updates recorded yet.</div>';
  document.getElementById("activityList").innerHTML = html;
  document.getElementById("recentActivity").innerHTML =
    db.activity
      .slice(0, 5)
      .map(
        (a) =>
          `<div class="activity"><span class="dot"></span><p>${esc(a.msg)}<br><small>${time(a.time)}</small></p></div>`,
      )
      .join("") || '<div class="empty">No recent updates.</div>';
}
function renderOverview() {
  let active = db.treatments.filter((t) => t.status === "active");
  document.getElementById("statAttention").textContent = active.filter(
    (t) => t.priority === "attention",
  ).length;
  document.getElementById("statCompleted").textContent = db.treatments.filter(
    (t) => t.status === "completed",
  ).length;
}
function renderAll() {
  renderOverview();
  renderProfiles();
  renderActivity();
}
document
  .getElementById("profileSearch")
  .addEventListener("input", renderProfiles);
document
  .querySelectorAll('input[name="priority"]')
  .forEach((x) => x.addEventListener("change", priorityChanged));
function priorityChanged() {
  let attention =
    document.querySelector('input[name="priority"]:checked').value ===
    "attention";
  document.getElementById("commentStar").style.display = attention
    ? "inline"
    : "none";
  document.getElementById("commentHelp").textContent = attention
    ? "A nurse comment is required for Needs attention."
    : "Optional for routine follow-up. Required when Needs attention is selected.";
}
renderChips();
renderAll();
