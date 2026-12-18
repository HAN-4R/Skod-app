"use strict";

/*
  SKOD STUDENT REPORT CARD

  Each report is a complete JSON document.
  The selected report supplies:
  - Attendance
  - Overall average
  - Class and stream positions
  - Subject results
  - Three-examination overall performance history
  - Recommendations
  - Notifications

  In production, getReport() will retrieve one complete
  report document from the Skod backend.
*/

// --------------------------------------------------
// 1. STUDENT INFORMATION
// --------------------------------------------------

const student = {
  schoolName: "Greenfield Secondary School",
  academicYear: "2026",
  name: "Michael Ssenyonjo",
  id: "GSS/2026/0142",
  class: "S.2",
  stream: "East",
  house: "Blue House",
  photo: "https://placehold.co/160x160/f5f7fb/718096?text=Michael",
};

// --------------------------------------------------
// 2. REPORT DOCUMENT DATA
// --------------------------------------------------

const reportDocuments = [
  {
    reportId: "2026-term-3-final",
    academicYear: "2026",
    examination: "End of Term Examination",
    term: "Term 3",
    generatedDate: "13 December 2026",

    attendance: {
      percentage: 92,
      daysPresent: 46,
      totalSchoolDays: 50,
    },

    overallPerformance: {
      average: 78,
      grade: "B",
    },

    classPosition: {
      position: 8,
      totalStudents: 64,
      variance: 2,
    },

    streamPosition: {
      position: 3,
      totalStudents: 32,
      variance: -1,
    },

    subjects: [
      {
        name: "Mathematics",
        score: 72,
        grade: "B",
        streamPosition: 5,
        variance: 3,
        comment: "Good improvement.",
      },
      {
        name: "English",
        score: 84,
        grade: "A",
        streamPosition: 2,
        variance: 1,
        comment: "Very good command of English.",
      },
      {
        name: "Biology",
        score: 79,
        grade: "B",
        streamPosition: 3,
        variance: 2,
        comment: "Shows good understanding.",
      },
      {
        name: "Chemistry",
        score: 65,
        grade: "C",
        streamPosition: 9,
        variance: -2,
        comment: "Needs more revision.",
      },
      {
        name: "Physics",
        score: 76,
        grade: "B",
        streamPosition: 4,
        variance: 2,
        comment: "Good work. Keep practising.",
      },
      {
        name: "Geography",
        score: 81,
        grade: "A",
        streamPosition: 2,
        variance: 0,
        comment: "Excellent effort.",
      },
      {
        name: "History",
        score: 83,
        grade: "A",
        streamPosition: 1,
        variance: 3,
        comment: "Excellent performance.",
      },
      {
        name: "Computer Studies",
        score: 84,
        grade: "A",
        streamPosition: 2,
        variance: 1,
        comment: "Very good practical work.",
      },
    ],

    performanceHistory: {
      labels: ["Term 1 Exam", "Term 2 Exam", "Term 3 Exam"],
      overallAverages: [69, 74, 78],
    },

    comments: {
      classTeacher: {
        comment:
          "Michael has shown good improvement this term. He should maintain his effort and participate more actively in class discussions.",
        teacherName: "Mr. John Mugisha",
      },

      recommendations: {
        comment:
          "Give more attention to Mathematics and Chemistry. Maintain a consistent revision timetable and complete all assigned exercises.",
        author: "Director of Studies",
      },
    },

    notifications: [
      {
        title: "End of term report released",
        message:
          "Your Term 3 academic report is now available. Review your results and discuss areas that need improvement with your class teacher.",
        date: "13 December 2026",
        type: "report",
      },
      {
        title: "Holiday assignment",
        message:
          "Remember to collect and complete your holiday assignments before reporting for the next term.",
        date: "12 December 2026",
        type: "notice",
      },
      {
        title: "Academic improvement",
        message:
          "Your overall average has improved compared with your previous examination. Keep working hard.",
        date: "10 December 2026",
        type: "achievement",
      },
    ],
  },

  {
    reportId: "2026-term-2-final",
    academicYear: "2026",
    examination: "End of Term Examination",
    term: "Term 2",
    generatedDate: "20 August 2026",

    attendance: {
      percentage: 88,
      daysPresent: 44,
      totalSchoolDays: 50,
    },

    overallPerformance: {
      average: 74,
      grade: "B",
    },

    classPosition: {
      position: 10,
      totalStudents: 64,
      variance: 2,
    },

    streamPosition: {
      position: 2,
      totalStudents: 32,
      variance: 3,
    },

    subjects: [
      {
        name: "Mathematics",
        score: 66,
        grade: "C",
        streamPosition: 8,
        variance: 2,
        comment: "Showing improvement.",
      },
      {
        name: "English",
        score: 80,
        grade: "A",
        streamPosition: 3,
        variance: 1,
        comment: "Very good work.",
      },
      {
        name: "Biology",
        score: 73,
        grade: "B",
        streamPosition: 5,
        variance: 2,
        comment: "Good understanding.",
      },
      {
        name: "Chemistry",
        score: 68,
        grade: "C",
        streamPosition: 7,
        variance: -1,
        comment: "Needs more practice.",
      },
      {
        name: "Physics",
        score: 70,
        grade: "B",
        streamPosition: 6,
        variance: 2,
        comment: "Good progress.",
      },
      {
        name: "Geography",
        score: 78,
        grade: "B",
        streamPosition: 2,
        variance: 2,
        comment: "Good performance.",
      },
      {
        name: "History",
        score: 76,
        grade: "B",
        streamPosition: 4,
        variance: 2,
        comment: "Good effort.",
      },
      {
        name: "Computer Studies",
        score: 80,
        grade: "A",
        streamPosition: 3,
        variance: 2,
        comment: "Very good practical work.",
      },
    ],

    performanceHistory: {
      labels: ["Term 3 Exam 2025", "Term 1 Exam 2026", "Term 2 Exam 2026"],
      overallAverages: [66, 69, 74],
    },

    comments: {
      classTeacher: {
        comment:
          "Michael is becoming more consistent in his academic work. He should continue improving his participation and revision habits.",
        teacherName: "Mr. John Mugisha",
      },

      recommendations: {
        comment:
          "Continue practising Mathematics and Chemistry. More regular revision will help improve performance.",
        author: "Director of Studies",
      },
    },

    notifications: [
      {
        title: "Term 2 report released",
        message: "Your Term 2 examination report is available for review.",
        date: "20 August 2026",
        type: "report",
      },
      {
        title: "Keep improving",
        message:
          "Your academic performance has improved. Maintain your effort.",
        date: "21 August 2026",
        type: "achievement",
      },
    ],
  },

  {
    reportId: "2026-term-1-final",
    academicYear: "2026",
    examination: "End of Term Examination",
    term: "Term 1",
    generatedDate: "25 April 2026",

    attendance: {
      percentage: 86,
      daysPresent: 43,
      totalSchoolDays: 50,
    },

    overallPerformance: {
      average: 69,
      grade: "C",
    },

    classPosition: {
      position: 12,
      totalStudents: 64,
      variance: 3,
    },

    streamPosition: {
      position: 5,
      totalStudents: 32,
      variance: 3,
    },

    subjects: [
      {
        name: "Mathematics",
        score: 58,
        grade: "C",
        streamPosition: 10,
        variance: 2,
        comment: "Needs more practice.",
      },
      {
        name: "English",
        score: 75,
        grade: "B",
        streamPosition: 4,
        variance: 2,
        comment: "Good performance.",
      },
      {
        name: "Biology",
        score: 65,
        grade: "C",
        streamPosition: 7,
        variance: 2,
        comment: "Satisfactory work.",
      },
      {
        name: "Chemistry",
        score: 70,
        grade: "B",
        streamPosition: 6,
        variance: 2,
        comment: "Good understanding.",
      },
      {
        name: "Physics",
        score: 63,
        grade: "C",
        streamPosition: 8,
        variance: 2,
        comment: "Keep practising.",
      },
      {
        name: "Geography",
        score: 72,
        grade: "B",
        streamPosition: 4,
        variance: 2,
        comment: "Good work.",
      },
      {
        name: "History",
        score: 68,
        grade: "C",
        streamPosition: 6,
        variance: 2,
        comment: "Satisfactory performance.",
      },
      {
        name: "Computer Studies",
        score: 75,
        grade: "B",
        streamPosition: 5,
        variance: 2,
        comment: "Good practical work.",
      },
    ],

    performanceHistory: {
      labels: ["Term 2 Exam 2025", "Term 3 Exam 2025", "Term 1 Exam 2026"],
      overallAverages: [62, 66, 69],
    },

    comments: {
      classTeacher: {
        comment:
          "Michael has settled well into the class. He should develop a more consistent revision routine and ask questions whenever he needs help.",
        teacherName: "Mr. John Mugisha",
      },

      recommendations: {
        comment:
          "Pay closer attention to Mathematics and Physics. Regular practice and timely completion of assignments are encouraged.",
        author: "Director of Studies",
      },
    },

    notifications: [
      {
        title: "Term 1 report released",
        message: "Your Term 1 examination report is now available.",
        date: "25 April 2026",
        type: "report",
      },
    ],
  },
];

// --------------------------------------------------
// 3. PAGE ELEMENTS
// --------------------------------------------------

const elements = {
  schoolName: document.getElementById("schoolName"),
  academicYear: document.getElementById("academicYear"),

  studentPhoto: document.getElementById("studentPhoto"),
  studentName: document.getElementById("studentName"),
  studentId: document.getElementById("studentId"),
  studentClass: document.getElementById("studentClass"),
  studentStream: document.getElementById("studentStream"),
  studentHouse: document.getElementById("studentHouse"),

  reportSelect: document.getElementById("reportSelect"),
  reportTitle: document.getElementById("reportTitle"),
  reportPeriod: document.getElementById("reportPeriod"),
  reportGenerated: document.getElementById("reportGenerated"),

  attendanceValue: document.getElementById("attendanceValue"),
  attendanceDetail: document.getElementById("attendanceDetail"),

  averageValue: document.getElementById("averageValue"),
  averageGrade: document.getElementById("averageGrade"),

  classPosition: document.getElementById("classPosition"),
  classVariance: document.getElementById("classVariance"),

  streamPosition: document.getElementById("streamPosition"),
  streamVariance: document.getElementById("streamVariance"),

  subjectRows: document.getElementById("subjectRows"),

  recommendations: document.getElementById("recommendations"),

  notificationsList: document.getElementById("notificationsList"),

  subjectChartTitle: document.getElementById("subjectChartTitle"),
  subjectChartSubtitle: document.getElementById("subjectChartSubtitle"),
};

let overallChart = null;
let subjectChart = null;

// --------------------------------------------------
// 4. HELPER FUNCTIONS
// --------------------------------------------------

function setText(element, value) {
  element.textContent = value ?? "";
}

function ordinal(number) {
  const remainder = number % 100;

  if (remainder >= 11 && remainder <= 13) {
    return `${number}th`;
  }

  switch (number % 10) {
    case 1:
      return `${number}st`;
    case 2:
      return `${number}nd`;
    case 3:
      return `${number}rd`;
    default:
      return `${number}th`;
  }
}

function getVarianceText(variance) {
  if (variance > 0) {
    return `↑ Up ${variance} ${variance === 1 ? "place" : "places"}`;
  }

  if (variance < 0) {
    const amount = Math.abs(variance);

    return `↓ Down ${amount} ${amount === 1 ? "place" : "places"}`;
  }

  return "— No change";
}

function getVarianceClass(variance) {
  if (variance > 0) return "positive";
  if (variance < 0) return "negative";
  return "neutral";
}

function getGradeClass(grade) {
  if (["A", "B"].includes(grade)) return "grade-good";
  if (["C", "D"].includes(grade)) return "grade-average";
  return "grade-low";
}

// --------------------------------------------------
// 5. LOAD STUDENT INFORMATION
// --------------------------------------------------

function loadStudentInformation() {
  setText(elements.schoolName, student.schoolName);
  setText(elements.academicYear, student.academicYear);

  setText(elements.studentName, student.name);
  setText(elements.studentId, student.id);
  setText(elements.studentClass, student.class);
  setText(elements.studentStream, student.stream);
  setText(elements.studentHouse, student.house);

  elements.studentPhoto.src = student.photo;
  elements.studentPhoto.alt = `${student.name}'s photograph`;
}

// --------------------------------------------------
// 6. REPORT SELECTOR
// --------------------------------------------------

function buildReportSelector() {
  elements.reportSelect.innerHTML = "";

  reportDocuments.forEach((report) => {
    const option = document.createElement("option");

    option.value = report.reportId;
    option.textContent = `${report.term} ${report.academicYear} — ${report.examination}`;

    elements.reportSelect.appendChild(option);
  });

  elements.reportSelect.addEventListener("change", () => {
    loadSelectedReport(elements.reportSelect.value);
  });
}

// --------------------------------------------------
// 7. GET COMPLETE REPORT DOCUMENT
// --------------------------------------------------

async function getReport(reportId) {
  /*
    REPORT DATA ADAPTER:
    Return one complete report document from the configured data source.
  */

  const report = reportDocuments.find((item) => item.reportId === reportId);

  if (!report) {
    throw new Error("Selected report was not found.");
  }

  return report;

  /*
    PRODUCTION BACKEND EXAMPLE:

    const response = await fetch(
      `/api/students/${encodeURIComponent(student.id)}/reports/${encodeURIComponent(reportId)}`,
      {
        method: "GET",
        credentials: "include",
        headers: {
          "Accept": "application/json"
        }
      }
    );

    if (!response.ok) {
      throw new Error("Unable to load the report.");
    }

    return await response.json();
  */
}

// --------------------------------------------------
// 8. LOAD SELECTED REPORT
// --------------------------------------------------

async function loadSelectedReport(reportId) {
  try {
    const report = await getReport(reportId);
    renderReport(report);
  } catch (error) {
    console.error(error);

    elements.subjectRows.innerHTML = `
      <tr>
        <td colspan="6">
          Unable to load the selected report. Please try again.
        </td>
      </tr>
    `;
  }
}

// --------------------------------------------------
// 9. RENDER REPORT CARD
// --------------------------------------------------

function renderReport(report) {
  setText(elements.academicYear, report.academicYear);

  setText(elements.reportTitle, report.examination);

  setText(elements.reportPeriod, `${report.term} · ${report.academicYear}`);

  setText(
    elements.reportGenerated,
    `Report generated: ${report.generatedDate}`,
  );

  // Attendance
  setText(elements.attendanceValue, `${report.attendance.percentage}%`);

  setText(
    elements.attendanceDetail,
    `${report.attendance.daysPresent} of ${report.attendance.totalSchoolDays} school days`,
  );

  // Overall average
  setText(elements.averageValue, `${report.overallPerformance.average}%`);

  setText(elements.averageGrade, `Grade: ${report.overallPerformance.grade}`);

  // Class position
  setText(
    elements.classPosition,
    `${ordinal(report.classPosition.position)} / ${report.classPosition.totalStudents}`,
  );

  elements.classVariance.textContent = getVarianceText(
    report.classPosition.variance,
  );

  elements.classVariance.className = `variance ${getVarianceClass(report.classPosition.variance)}`;

  // Stream position
  setText(
    elements.streamPosition,
    `${ordinal(report.streamPosition.position)} / ${report.streamPosition.totalStudents}`,
  );

  elements.streamVariance.textContent = getVarianceText(
    report.streamPosition.variance,
  );

  elements.streamVariance.className = `variance ${getVarianceClass(report.streamPosition.variance)}`;

  // Subject results
  renderSubjects(report.subjects);

  // Combined recommendations (without author attribution)
  setText(
    elements.recommendations,
    `${report.comments.classTeacher.comment} ${report.comments.recommendations.comment}`,
  );

  // Charts
  renderPerformanceCharts(report);

  // Notifications
  renderNotifications(report.notifications);
}

// --------------------------------------------------
// 10. SUBJECT TABLE
// --------------------------------------------------

function renderSubjects(subjects) {
  elements.subjectRows.innerHTML = "";

  subjects.forEach((subject) => {
    const row = document.createElement("tr");

    const varianceClass = getVarianceClass(subject.variance);

    const gradeClass = getGradeClass(subject.grade);

    const values = [
      subject.name,
      `${subject.score}%`,
      subject.grade,
      ordinal(subject.streamPosition),
      getVarianceText(subject.variance),
      subject.comment,
    ];

    values.forEach((value, index) => {
      const cell = document.createElement("td");

      if (index === 1) {
        cell.className = "score-value";
      }

      if (index === 2) {
        const grade = document.createElement("span");

        grade.className = `grade-pill ${gradeClass}`;
        grade.textContent = value;

        cell.appendChild(grade);
      } else if (index === 4) {
        const variance = document.createElement("span");

        variance.className = `subject-variance ${varianceClass}`;
        variance.textContent = value;

        cell.appendChild(variance);
      } else {
        cell.textContent = value;
      }

      row.appendChild(cell);
    });

    elements.subjectRows.appendChild(row);
  });
}

// --------------------------------------------------
// 11. CHART CONFIGURATION
// --------------------------------------------------

const chartColors = [
  "#f5a623",
  "#2374d8",
  "#22a66a",
  "#e45c5c",
  "#8064c8",
  "#17a2b8",
  "#d97706",
  "#64748b",
];

function chartDefaults() {
  return {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#2d3748",
        padding: 11,

        titleFont: {
          family: "Poppins",
          size: 11,
        },

        bodyFont: {
          family: "Poppins",
          size: 10,
        },
      },
    },

    scales: {
      y: {
        beginAtZero: true,
        min: 0,
        max: 100,

        ticks: {
          stepSize: 20,
          color: "#718096",

          font: {
            family: "Poppins",
            size: 10,
          },
        },

        grid: {
          color: "#edf0f4",
        },
      },

      x: {
        ticks: {
          color: "#718096",

          font: {
            family: "Poppins",
            size: 10,
          },
        },

        grid: {
          display: false,
        },
      },
    },
  };
}

// --------------------------------------------------
// 12. RENDER BOTH GRAPHS
// --------------------------------------------------

function renderPerformanceCharts(report) {
  if (typeof Chart === "undefined") {
    console.error("Chart.js has not loaded.");
    return;
  }

  renderOverallBarChart(report.performanceHistory);
  renderSubjectLineChart(report);
}

// --------------------------------------------------
// 13. OVERALL PERFORMANCE BAR GRAPH
// --------------------------------------------------

function renderOverallBarChart(history) {
  const canvas = document.getElementById("overallTrendChart");

  if (overallChart) {
    overallChart.destroy();
  }

  overallChart = new Chart(canvas, {
    type: "bar",

    data: {
      labels: history.labels,

      datasets: [
        {
          label: "Overall average",
          data: history.overallAverages,

          backgroundColor: ["#f9dba5", "#f5c36d", "#f5a623"],

          borderRadius: 7,
          borderSkipped: false,
          maxBarThickness: 65,
        },
      ],
    },

    options: {
      ...chartDefaults(),

      plugins: {
        ...chartDefaults().plugins,

        tooltip: {
          ...chartDefaults().plugins.tooltip,

          callbacks: {
            label: (context) => ` Average: ${context.raw}%`,
          },
        },
      },
    },
  });
}

// --------------------------------------------------
// 14. SUBJECT PERFORMANCE LINE GRAPH
// --------------------------------------------------

function renderSubjectLineChart(report) {
  const canvas = document.getElementById("subjectTrendChart");

  if (subjectChart) {
    subjectChart.destroy();
  }

  /*
    IMPORTANT:

    This graph uses ONLY the subjects and scores
    belonging to the currently selected report.

    Horizontal axis = subjects
    Vertical axis = scores

    It does not combine scores from other exams.
  */

  const subjectNames = report.subjects.map((subject) => subject.name);

  const subjectScores = report.subjects.map((subject) => subject.score);

  setText(
    elements.subjectChartTitle,
    `${report.term} ${report.academicYear} subject scores`,
  );

  setText(
    elements.subjectChartSubtitle,
    `${report.examination} — individual subject results`,
  );

  subjectChart = new Chart(canvas, {
    type: "line",

    data: {
      labels: subjectNames,

      datasets: [
        {
          label: "Subject score",
          data: subjectScores,

          borderColor: "#f5a623",
          backgroundColor: "rgba(245, 166, 35, 0.12)",

          fill: true,
          tension: 0.3,

          borderWidth: 3,

          pointRadius: 5,
          pointHoverRadius: 7,

          pointBackgroundColor: "#f5a623",
          pointBorderColor: "#ffffff",
          pointBorderWidth: 2,
        },
      ],
    },

    options: {
      ...chartDefaults(),

      plugins: {
        ...chartDefaults().plugins,

        tooltip: {
          ...chartDefaults().plugins.tooltip,

          callbacks: {
            label: (context) => ` ${context.label}: ${context.raw}%`,
          },
        },
      },

      scales: {
        ...chartDefaults().scales,

        x: {
          ...chartDefaults().scales.x,

          ticks: {
            ...chartDefaults().scales.x.ticks,
            maxRotation: 35,
            minRotation: 0,
            autoSkip: false,
          },
        },
      },
    },
  });
}

// --------------------------------------------------
// 15. NOTIFICATIONS
// --------------------------------------------------

function renderNotifications(notifications) {
  elements.notificationsList.innerHTML = "";

  if (!notifications || notifications.length === 0) {
    elements.notificationsList.innerHTML = `
      <div class="empty-state">
        You have no notifications at the moment.
      </div>
    `;

    return;
  }

  const icons = {
    report: "R",
    notice: "N",
    achievement: "★",
  };

  notifications.forEach((notification) => {
    const item = document.createElement("article");
    item.className = "notification-item";

    const icon = document.createElement("div");
    icon.className = "notification-icon";
    icon.textContent = icons[notification.type] || "i";

    const content = document.createElement("div");
    content.className = "notification-content";

    const title = document.createElement("h3");
    title.textContent = notification.title;

    const message = document.createElement("p");
    message.textContent = notification.message;

    content.append(title, message);

    const date = document.createElement("span");
    date.className = "notification-date";
    date.textContent = notification.date;

    item.append(icon, content, date);

    elements.notificationsList.appendChild(item);
  });
}

// --------------------------------------------------
// 16. INITIALISE PAGE
// --------------------------------------------------

function initialiseReportPage() {
  loadStudentInformation();
  buildReportSelector();

  if (reportDocuments.length > 0) {
    loadSelectedReport(reportDocuments[0].reportId);
  }
}

document.addEventListener("DOMContentLoaded", initialiseReportPage);
