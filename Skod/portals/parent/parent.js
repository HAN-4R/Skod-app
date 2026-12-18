(() => {
  "use strict";

  // ==========================================
  // 
  // Later, this information will come from Skod's backend.
  // ==========================================

  const parent = {
    name: "Sarah Namusisi",
    phone: "0701 234 567",
    email: "sarah.namusisi@example.com",
    address: "Kampala, Uganda",
    relationship: "Mother",
    linkedSince: "2024",
  };

  const students = [
    {
      id: "GSS/2026/0142",
      name: "Michael Ssenyonjo",
      initials: "MS",
      gender: "Male",
      dob: "14 March 2012",
      age: 14,
      class: "S.1",
      stream: "East",
      house: "Blue House",
      admissionYear: "2026",
      admissionDate: "05 February 2026",
      studentStatus: "Active",
      classTeacher: "Mr. James Kato",
      parentRelationship: "Son",
      reports: [
        {
          name: "Term I Examination",
          term: "Term I",
          year: "2026",
          status: "Published",
        },
        {
          name: "Beginning of Term Assessment",
          term: "Term I",
          year: "2026",
          status: "Not yet published",
        },
      ]
    },
    {
      id: "GSS/2026/0143",
      name: "Mary Ssenyonjo",
      initials: "MS",
      gender: "Female",
      dob: "22 July 2011",
      age: 15,
      class: "S.2",
      stream: "West",
      house: "Green House",
      admissionYear: "2025",
      admissionDate: "03 February 2025",
      studentStatus: "Active",
      classTeacher: "Ms. Sarah Atim",
      parentRelationship: "Daughter",
      reports: [
        {
          name: "Term I Examination",
          term: "Term I",
          year: "2026",
          status: "Published",
        },
        {
          name: "Beginning of Term Assessment",
          term: "Term I",
          year: "2026",
          status: "Not yet published",
        },
      ]
    },
  ];

  let notifications = [
    {
      id: 1,
      title: "Parents' general meeting",
      message:
        "Parents are invited to attend the general meeting at the school hall. Please check the school calendar for details.",
      date: "Today · 9:00 AM",
      type: "announcement",
      read: false,
    },
    {
      id: 3,
      title: "Academic report published",
      message:
        "Mary Ssenyonjo's Term I academic report is available. You can access it through her Student Portal.",
      date: "Yesterday · 2:15 PM",
      type: "academic",
      read: false,
    },
    {
      id: 4,
      title: "School activity update",
      message:
        "The school has updated its calendar with upcoming academic activities.",
      date: "Monday · 10:00 AM",
      type: "announcement",
      read: true,
    },
  ];

  notifications = notifications.filter(n => !/fees?|payment|balance/i.test(n.title + " " + n.message));

  // ==========================================
  // ELEMENTS AND HELPERS
  // ==========================================

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const pageContent = $("#pageContent");

  function escapeHTML(value = "") {
    return String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  }

  function money(value) {
    return "UGX " + Number(value).toLocaleString("en-UG");
  }

  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");

    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      el.classList.remove("show");
    }, 2800);
  }

  function studentById(id) {
    return students.find((student) => student.id === id);
  }

  function unreadCount() {
    return notifications.filter((n) => !n.read).length;
  }

  function updateNotificationCount() {
    const count = unreadCount();
    $("#navNotificationCount").textContent = count;
    $("#navNotificationCount").style.display = count ? "grid" : "none";
    $(".notification-dot").style.display = count ? "block" : "none";
  }

  // Portal navigation destinations.
  // Real portal access will use authenticated backend sessions.

  function studentPortalLink(student) {
    return `/student-portal.html?student=${encodeURIComponent(student.id)}`;
  }


  // ==========================================
  // SCHOOL AND PARENT INFORMATION
  // ==========================================

  function renderParentInformation() {
    return `
      <section class="content-card">
        <h3>Parent / Guardian Information</h3>

        <div class="detail-grid">
          ${detail("Full name", parent.name)}
          ${detail("Relationship", parent.relationship)}
          ${detail("Phone number", parent.phone)}
          ${detail("Email address", parent.email)}
          ${detail("Residential address", parent.address)}
          ${detail("Linked to school since", parent.linkedSince)}
        </div>
      </section>
    `;
  }

  function detail(label, value) {
    return `
      <div class="detail-item">
        <small>${escapeHTML(label)}</small>
        <strong>${escapeHTML(value || "Not provided")}</strong>
      </div>
    `;
  }

  // ==========================================
  // STUDENT CARDS
  // ==========================================

  function renderStudentCard(student) {
    return `
      <article class="child-card">

        <div class="child-card-top">
          <div class="student-avatar">${escapeHTML(student.initials)}</div>

          <div>
            <h3>${escapeHTML(student.name)}</h3>
            <p>${escapeHTML(student.id)}</p>
          </div>

          <span class="class-pill">${escapeHTML(student.class)} ${escapeHTML(student.stream)}</span>
        </div>

        <div class="child-summary">
          <div class="summary-item">
            <small>House</small>
            <strong>${escapeHTML(student.house)}</strong>
          </div>

          <div class="summary-item">
            <small>Age</small>
            <strong>${student.age} years</strong>
          </div>

          <div class="summary-item">
            <small>Student status</small>
            <strong>${escapeHTML(student.studentStatus)}</strong>
          </div>

          <div class="summary-item">
            <small>Class teacher</small>
            <strong>${escapeHTML(student.classTeacher)}</strong>
          </div>
        </div>

        <div class="child-actions">
          <button class="btn btn-outline" data-view-child="${escapeHTML(student.id)}">
            Student information
          </button>

          <a class="btn btn-primary" href="${studentPortalLink(student)}">
            Academic reports ↗
          </a>
        </div>

      </article>
    `;
  }

  function renderOverviewChildren() {
    $("#overviewChildren").innerHTML = students.map(renderStudentCard).join("");

    $("#childrenCount").textContent =
      `${students.length} ${students.length === 1 ? "child" : "children"}`;
  }

  // ==========================================
  // DETAILED STUDENT PROFILE
  // ==========================================

  function renderStudentProfile(student) {
    pageContent.innerHTML = `
      <div class="page-title-row">
        <h2>Student Information</h2>
        <p>Detailed school and personal information for your child.</p>
      </div>

      <section class="content-card">

        <div class="child-profile-header">
          <div class="student-avatar profile-avatar">
            ${escapeHTML(student.initials)}
          </div>

          <div>
            <h2>${escapeHTML(student.name)}</h2>
            <p>${escapeHTML(student.id)} · ${escapeHTML(student.class)} ${escapeHTML(student.stream)}</p>
          </div>
        </div>

        <h3>Personal Information</h3>

        <div class="detail-grid">
          ${detail("Full name", student.name)}
          ${detail("Student ID / Admission number", student.id)}
          ${detail("Gender", student.gender)}
          ${detail("Date of birth", student.dob)}
          ${detail("Age", student.age + " years")}
          ${detail("Relationship to parent", student.parentRelationship)}
        </div>

      </section>

      <section class="content-card">
        <h3>Academic and School Information</h3>

        <div class="detail-grid">
          ${detail("School", "Greenfield Secondary School")}
          ${detail("Academic year", "2026")}
          ${detail("Class", student.class)}
          ${detail("Stream", student.stream)}
          ${detail("House", student.house)}
          ${detail("Class teacher", student.classTeacher)}
          ${detail("Admission year", student.admissionYear)}
          ${detail("Admission date", student.admissionDate)}
          ${detail("Student status", student.studentStatus)}
        </div>
      </section>

      <section class="content-card">
        <h3>Parent / Guardian Information</h3>

        <div class="detail-grid">
          ${detail("Parent / Guardian", parent.name)}
          ${detail("Relationship", parent.relationship)}
          ${detail("Phone number", parent.phone)}
          ${detail("Email address", parent.email)}
          ${detail("Address", parent.address)}
        </div>
      </section>

      <section class="content-card">
        <h3>Access Student Services</h3>

        <p style="color:var(--muted);font-size:11px;line-height:1.8;margin-bottom:14px">
          Access your child's academic reports and school information through the relevant Skod portals.
        </p>

        <div class="child-actions">
          <a class="btn btn-primary" href="${studentPortalLink(student)}">
            Open Student Portal ↗
          </a>
        </div>
      </section>

      <button class="btn btn-light" data-open-section="children">
        ← Back to my children
      </button>
    `;
  }

  // ==========================================
  // FEES REMINDERS AND THANK-YOU NOTICES
  // ==========================================

  // ==========================================
  // ACADEMIC REPORT ACCESS
  // ==========================================

  function renderReportsPage() {
    pageContent.innerHTML = `
      <div class="page-title-row">
        <h2>Academic Reports</h2>
        <p>Select a child to access their individual academic reports.</p>
      </div>

      ${students
        .map(
          (student) => `
        <section class="content-card">

          <div class="child-profile-header">
            <div class="student-avatar">${escapeHTML(student.initials)}</div>

            <div>
              <h2>${escapeHTML(student.name)}</h2>
              <p>${escapeHTML(student.class)} ${escapeHTML(student.stream)} · ${escapeHTML(student.id)}</p>
            </div>
          </div>

          <h3>Available Reports</h3>

          ${student.reports
            .map(
              (report) => `
            <div class="report-row">
              <div>
                <strong>${escapeHTML(report.name)}</strong>
                <small>${escapeHTML(report.term)}, ${escapeHTML(report.year)}</small>
              </div>

              ${
                report.status === "Published"
                  ? `<a class="btn btn-primary" href="${studentPortalLink(student)}">View report ↗</a>`
                  : `<span class="fee-status unpaid">Not yet published</span>`
              }
            </div>
          `,
            )
            .join("")}

          <div class="child-actions">
            <a class="btn btn-outline" href="${studentPortalLink(student)}">
              Open ${escapeHTML(student.name.split(" ")[0])}'s Student Portal ↗
            </a>
          </div>

        </section>
      `,
        )
        .join("")}
    `;
  }

  // ==========================================
  // NOTIFICATIONS
  // ==========================================

  function notificationIcon(type) {
    const icons = {
      announcement: "▣",
      academic: "▤",
      general: "♧",
    };

    return icons[type] || icons.general;
  }

  function notificationCard(notification) {
    return `
      <article class="notification-item ${notification.read ? "" : "unread"}">

        <div class="notification-symbol">
          ${notificationIcon(notification.type)}
        </div>

        <div style="flex:1;min-width:0">
          <h3>${escapeHTML(notification.title)}</h3>
          <p>${escapeHTML(notification.message)}</p>
          <small>${escapeHTML(notification.date)}</small>

          ${
            notification.read
              ? `<span class="small-label">Read</span>`
              : `<button class="read-button" data-mark-read="${notification.id}">Mark as read</button>`
          }
        </div>

      </article>
    `;
  }

  function renderOverviewNotifications() {
    $("#overviewNotifications").innerHTML = notifications
      .slice(0, 3)
      .map(notificationCard)
      .join("");
  }

  function renderNotificationsPage() {
    pageContent.innerHTML = `
      <div class="page-title-row">
        <h2>Notifications</h2>
        <p>Announcements, academic updates and important messages from the school.</p>
      </div>

      <section class="content-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:15px">
          <h3>School notifications</h3>
          <span class="small-label">${unreadCount()} unread</span>
        </div>

        <div class="notifications-preview">
          ${
            notifications.length
              ? notifications.map(notificationCard).join("")
              : `<div class="empty-state">There are no notifications at the moment.</div>`
          }
        </div>

        ${
          unreadCount()
            ? `<button class="btn btn-light" id="markAllRead" style="margin-top:16px">Mark all as read</button>`
            : ""
        }
      </section>
    `;
  }

  // ==========================================
  // OVERVIEW PAGE
  // ==========================================

  function renderOverview() {
    pageContent.innerHTML = `
      <section class="page-section">

        <div class="welcome-card">
          <div>
            <span class="eyebrow light-eyebrow">PARENT DASHBOARD</span>
            <h2>Welcome back, ${escapeHTML(parent.name.split(" ")[0])}!</h2>
            <p>Keep track of your children's school life, academic progress and important updates.</p>
          </div>
          <div class="welcome-decoration">✦</div>
        </div>

        <div class="section-heading">
          <div>
            <h2>Your children</h2>
            <p>Quick access to your linked students.</p>
          </div>
          <span class="small-label">${students.length} children</span>
        </div>

        <div class="children-grid">
          ${students.map(renderStudentCard).join("")}
        </div>

        <div class="section-heading">
          <div>
            <h2>Parent information</h2>
            <p>Your registered contact and account information.</p>
          </div>
        </div>

        ${renderParentInformation()}

        <div class="section-heading">
          <div>
            <h2>Recent notifications</h2>
            <p>Important messages from the school.</p>
          </div>
          <button class="text-link" data-open-section="notifications">View all →</button>
        </div>

        <div class="notifications-preview">
          ${notifications.slice(0, 3).map(notificationCard).join("")}
        </div>

      </section>
    `;
  }

  // ==========================================
  // PAGE NAVIGATION
  // ==========================================

  const pageInfo = {
    overview: {
      title: "Welcome, Sarah",
      breadcrumb: "Overview",
      render: renderOverview,
    },
    children: {
      title: "My Children",
      breadcrumb: "My Children",
      render: renderChildrenPage,
    },
    reports: {
      title: "Academic Reports",
      breadcrumb: "Academic Reports",
      render: renderReportsPage,
    },
    comments: {
      title: "Anonymous Comments",
      breadcrumb: "Anonymous Comments",
      render: () => {
        const comments = window.skodParentCommentsSection;
        if (comments) pageContent.replaceChildren(comments);
      },
    }
  };

  function renderChildrenPage() {
    pageContent.innerHTML = `
      <div class="page-title-row">
        <h2>My Children</h2>
        <p>View your children's personal and school information.</p>
      </div>

      <div class="children-grid">
        ${students.map(renderStudentCard).join("")}
      </div>
    `;
  }

  function navigate(section) {
    const page = pageInfo[section];
    if (!page) return;

    $("#pageHeading").textContent = page.title;
    $("#breadcrumb").textContent = page.breadcrumb;

    $$(".nav-item").forEach((button) => {
      button.classList.toggle("active", button.dataset.section === section);
    });

    page.render();
    closeSidebar();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==========================================
  // SIDEBAR
  // ==========================================

  function openSidebar() {
    $("#sidebar").classList.add("open");
    $("#sidebarOverlay").classList.add("show");
  }

  function closeSidebar() {
    $("#sidebar").classList.remove("open");
    $("#sidebarOverlay").classList.remove("show");
  }

  // ==========================================
  // EVENTS
  // ==========================================

  document.addEventListener("click", (event) => {
    const nav = event.target.closest("[data-section]");
    if (nav) {
      navigate(nav.dataset.section);
      return;
    }

    const openSection = event.target.closest("[data-open-section]");
    if (openSection) {
      navigate(openSection.dataset.openSection);
      return;
    }

    const viewChild = event.target.closest("[data-view-child]");
    if (viewChild) {
      const student = studentById(viewChild.dataset.viewChild);
      if (student) {
        $("#pageHeading").textContent = student.name;
        $("#breadcrumb").textContent = "Student Information";

        $$(".nav-item").forEach((button) => {
          button.classList.toggle(
            "active",
            button.dataset.section === "children",
          );
        });

        renderStudentProfile(student);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const markRead = event.target.closest("[data-mark-read]");
    if (markRead) {
      const notification = notifications.find(
        (n) => n.id === Number(markRead.dataset.markRead),
      );

      if (notification) {
        notification.read = true;
        updateNotificationCount();
        refreshCurrentPage();
        toast("Notification marked as read.");
      }
      return;
    }

    if (event.target.closest("#markAllRead")) {
      notifications.forEach((n) => (n.read = true));
      updateNotificationCount();
      refreshCurrentPage();
      toast("All notifications marked as read.");
      return;
    }

    if (event.target.closest("#menuButton")) {
      openSidebar();
      return;
    }

    if (event.target.closest("#sidebarOverlay")) {
      closeSidebar();
      return;
    }

    if (event.target.closest("#topNotificationButton")) {
      navigate("notifications");
      return;
    }

    if (event.target.closest("#logoutButton")) {
      toast("Connect this button to the secure Skod sign-out process.");
      return;
    }
  });

  let currentPage = "overview";

  function refreshCurrentPage() {
    const page = pageInfo[currentPage];
    if (page) page.render();
    else renderOverview();
  }

  // Keep current page in sync with navigation.
  const originalNavigate = navigate;

  navigate = function (section) {
    currentPage = section;
    originalNavigate(section);
  };

  // ==========================================
  // INITIALISE
  // ==========================================

  $("#currentDate").textContent = new Date().toLocaleDateString("en-UG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  $("#footerYear").textContent = new Date().getFullYear();

  renderOverview();
  updateNotificationCount();
})();


