// Sen Soul Education — Interactive Frontend Logic
const WHATSAPP_NUMBER = "919601010821";

// Course catalog for the interactive "Find Your Right Course" selector
const COURSES = [
  {
    title: "Primary All-Subject Foundation",
    level: "primary",
    stream: "foundation",
    boards: "CBSE • ICSE • GSEB",
    badge: "Std. 1–5",
    desc: "Gentle, encouraging coaching for core subjects, reading, numeracy, and daily study habits."
  },
  {
    title: "Middle School Concept Batch",
    level: "middle",
    stream: "foundation",
    boards: "CBSE • ICSE • GSEB",
    badge: "Std. 6–8",
    desc: "Strong foundations in Maths, Science, English, and Social Studies with weekly revision."
  },
  {
    title: "Board Excellence Batch",
    level: "secondary",
    stream: "foundation",
    boards: "CBSE • ICSE • GSEB",
    badge: "Std. 9–10",
    desc: "Concept mastery, previous-year paper solving, and weekly mock tests for board confidence."
  },
  {
    title: "Higher Secondary Science (PCM / PCB)",
    level: "higher",
    stream: "science",
    boards: "CBSE • ICSE • GSEB",
    badge: "Std. 11–12",
    desc: "Physics, Chemistry, Mathematics & Biology taught by dedicated subject specialists."
  },
  {
    title: "Commerce Mastery Batch",
    level: "higher",
    stream: "commerce",
    boards: "CBSE • ICSE • GSEB",
    badge: "Std. 11–12",
    desc: "Accountancy, Economics, Business Studies & Statistics with practical problem-solving."
  },
  {
    title: "Arts & Humanities Mentoring",
    level: "higher",
    stream: "arts",
    boards: "All Boards",
    badge: "Std. 11–12",
    desc: "Structured guidance for English, History, Psychology, Sociology, and Political Science."
  },
  {
    title: "B.Com Semester Coaching",
    level: "college",
    stream: "commerce",
    boards: "University",
    badge: "B.Com",
    desc: "Concept-driven classes for Accounting, Taxation, Statistics, and core degree subjects."
  },
  {
    title: "JEE (Main & Advanced)",
    level: "higher",
    stream: "competitive",
    boards: "Engineering",
    badge: "Competitive",
    desc: "Intensive PCM problem solving, speed drills, and full-length mock test analysis."
  },
  {
    title: "NEET Medical Entrance",
    level: "higher",
    stream: "competitive",
    boards: "Medical",
    badge: "Competitive",
    desc: "NCERT-focused Biology, Physics & Chemistry with regular accuracy-based mock tests."
  },
  {
    title: "CAT, SSC CGL & Banking",
    level: "college",
    stream: "competitive",
    boards: "Graduates",
    badge: "Competitive",
    desc: "Quantitative Aptitude, Reasoning, Verbal Ability, and timed sectional mock practice."
  }
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Toast Notification
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3800);
}

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Soft Reveal Animations
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

// Interactive "Find Your Right Course" Selector
const classSelect = document.getElementById("classSelect");
const streamSelect = document.getElementById("streamSelect");
const finderResults = document.getElementById("finderResults");
const finderCount = document.getElementById("finderCount");
const resetFinder = document.getElementById("resetFinder");

function renderCourses() {
  if (!finderResults || !classSelect || !streamSelect) return;
  const selectedClass = classSelect.value;
  const selectedStream = streamSelect.value;

  const filtered = COURSES.filter((course) => {
    const matchClass = selectedClass === "all" || course.level === selectedClass;
    const matchStream = selectedStream === "all" || course.stream === selectedStream;
    return matchClass && matchStream;
  });

  if (finderCount) {
    finderCount.textContent =
      filtered.length === 1
        ? "Showing 1 matching program"
        : `Showing ${filtered.length} matching programs`;
  }

  if (filtered.length === 0) {
    finderResults.innerHTML = `
      <div class="course-result-card" style="grid-column: 1 / -1; text-align: center;">
        <h4>Need a custom study plan?</h4>
        <p>We offer flexible small-batch options across all classes and streams. Book a free demo or message us on WhatsApp and we will guide you personally.</p>
        <div>
          <a href="#demo" class="btn btn-primary btn-sm">Book Free Demo</a>
        </div>
      </div>
    `;
    return;
  }

  finderResults.innerHTML = filtered
    .map((course) => {
      const waMsg = `Hello Sen Soul Education, I am interested in "${course.title}" (${course.badge}). Please share batch timings and free demo details.`;
      return `
        <article class="course-result-card">
          <div>
            <div class="course-meta">
              <span class="chip">${course.badge}</span>
              <span class="chip gold">${course.boards}</span>
            </div>
            <h4>${course.title}</h4>
            <p>${course.desc}</p>
          </div>
          <div style="display:flex; gap:0.65rem; align-items:center; flex-wrap:wrap;">
            <a href="#demo" class="btn btn-primary btn-sm course-demo-link" data-course="${course.title}">Book Demo</a>
            <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener" class="btn-link">WhatsApp &rarr;</a>
          </div>
        </article>
      `;
    })
    .join("");

  // Pre-fill demo subject when user clicks "Book Demo" from a course card
  finderResults.querySelectorAll(".course-demo-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const subjectInput = document.getElementById("subject");
      if (subjectInput) {
        subjectInput.value = btn.dataset.course || "";
      }
    });
  });
}

if (classSelect && streamSelect) {
  classSelect.addEventListener("change", renderCourses);
  streamSelect.addEventListener("change", renderCourses);
  if (resetFinder) {
    resetFinder.addEventListener("click", () => {
      classSelect.value = "all";
      streamSelect.value = "all";
      renderCourses();
    });
  }
  renderCourses();
}

// Branch Selection Sync
const branchCards = document.querySelectorAll(".branch-card");
const demoBranchSelect = document.getElementById("demoBranch");

function selectBranch(branchName) {
  branchCards.forEach((card) => {
    card.classList.toggle("selected", card.dataset.branch === branchName);
  });
  if (demoBranchSelect) {
    demoBranchSelect.value = branchName;
  }
  showToast(`${branchName} branch selected`);
}

document.querySelectorAll(".select-branch-btn").forEach((btn) => {
  btn.addEventListener("click", () => selectBranch(btn.dataset.branch));
});

if (demoBranchSelect) {
  demoBranchSelect.addEventListener("change", () => {
    branchCards.forEach((card) => {
      card.classList.toggle("selected", card.dataset.branch === demoBranchSelect.value);
    });
  });
}

// Demo Booking Form Submission + WhatsApp
const demoForm = document.getElementById("demoForm");
const demoSuccess = document.getElementById("demoSuccess");
const demoSuccessText = document.getElementById("demoSuccessText");
const demoWhatsappBtn = document.getElementById("demoWhatsappBtn");

function getDemoValues() {
  return {
    name: document.getElementById("studentName").value.trim(),
    phone: document.getElementById("parentPhone").value.trim(),
    studentClass: document.getElementById("studentClass").value,
    subject: document.getElementById("subject").value.trim(),
    branch: document.getElementById("demoBranch").value
  };
}

if (demoForm) {
  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, phone, studentClass, subject, branch } = getDemoValues();

    if (!name || !phone || !studentClass || !subject) {
      showToast("Please fill in all required demo booking fields.");
      return;
    }

    demoSuccessText.textContent = `We have noted a free demo request for ${name} (${studentClass} — ${subject}) at our ${branch} branch. Our team will reach out on ${phone}.`;
    demoSuccess.hidden = false;
    showToast("Free demo class request submitted!");
    demoForm.reset();
    if (demoBranchSelect) demoBranchSelect.value = branch;
  });
}

if (demoWhatsappBtn) {
  demoWhatsappBtn.addEventListener("click", () => {
    const { name, phone, studentClass, subject, branch } = getDemoValues();
    const msg = `Hello Sen Soul Education, I would like to book a Free Demo Class.\nStudent Name: ${name || "Not provided"}\nParent Number: ${phone || "Not provided"}\nClass/Exam: ${studentClass || "Not selected"}\nSubject: ${subject || "Not provided"}\nPreferred Branch: ${branch}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });
}

// Parent Enquiry Form
const parentForm = document.getElementById("parentForm");
const parentSuccess = document.getElementById("parentSuccess");

if (parentForm) {
  parentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("parentName").value.trim();
    const contact = document.getElementById("parentContact").value.trim();

    if (!name || !contact) {
      showToast("Please enter your name and mobile number.");
      return;
    }

    parentSuccess.textContent = `Thank you, ${name}. We will call you back on ${contact} shortly.`;
    parentSuccess.hidden = false;
    showToast("Parent enquiry received!");
    parentForm.reset();
  });
}
