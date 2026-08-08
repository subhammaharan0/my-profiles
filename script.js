/* =====================================================================
   EDIT ME — everything on the page is generated from this object.
   This file contains the data and the code that builds the page.
   The HTML mostly contains placeholders and IDs that the JS fills.
===================================================================== */
const CONFIG = {
  // Your name appears in the hero title and footer.
  name: "Subham Maharana",
  // Initials are shown in the top-left logo circle.
  initials: "IME",
  // These are the role strings that appear in the hero section.
  roles: [
    "Video Editor",
    "Content Creator",
    "Frontend Developer",
    "Python Developer",
    "Founder"
  ],
  tagline: "I make videos, edit them, and build the websites that host them. Three tracks, one timeline.",

  links: {
    youtube: "https://youtube.com/@yourchannel",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    instagram: "https://instagram.com/yourusername",
    // This email is used in the contact section link and mailto.
    email: "you@example.com"
  },

  heroStats: [
    { value: "250K+", label: "Subscribers" },
    { value: "800+", label: "Videos edited" },
    { value: "40+", label: "Web projects" }
  ],

  about: "I run a YouTube channel, edit every frame myself in Premiere Pro, and design the thumbnails, sets and screens that go with it. Off camera, I build the tools and websites that keep the whole operation running — including the big screen at the studio. Three disciplines, one workflow.",

  aboutStats: [
    { value: "5+", label: "Years creating" },
    { value: "1", label: "Company founded" },
    { value: "100%", label: "Self-taught" }
  ],

  skillTracks: [
    {
      id: "video",
      name: "Video & Design",
      clips: ["Premiere Pro", "After Effects", "Photoshop", "DaVinci Resolve", "Thumbnail Design", "Color Grading"]
    },
    {
      id: "code",
      name: "Code",
      clips: ["HTML", "CSS", "JavaScript", "React", "Python", "Django", "Git"]
    },
    {
      id: "business",
      name: "Business",
      clips: ["Channel Strategy", "Brand Management", "Team Leadership", "Client Delivery"]
    }
  ],

  filters: ["All", "Video", "Web", "Branding"],

  projects: [
    { title: "Weekly Vlog Series", category: "Video", duration: "12:45", sub: "YouTube · Editing + Color" },
    { title: "Studio Portfolio Site", category: "Web", duration: "React", sub: "Frontend build" },
    { title: "Brand Identity Refresh", category: "Branding", duration: "2024", sub: "Logo + Screens" },
    { title: "Product Launch Trailer", category: "Video", duration: "01:30", sub: "After Effects" },
    { title: "Internal Dashboard", category: "Web", duration: "Django", sub: "Full-stack app" },
    { title: "Channel Thumbnail Pack", category: "Branding", duration: "Set of 20", sub: "Photoshop" }
  ],

  companyName: "YOUR COMPANY",
  companyCopy: "Every screen in the building — from the lobby display to the studio backdrop — runs on software I wrote. It's the same instinct as editing a video: build the thing, watch it play back, fix what's off, ship it again."
};

/* ===================================================================
   RENDER
=================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // When the page loads, fill in the text and connect the interactive features.
  renderContent();
  initTimelineNav();
  initTypingEffect();
  initRecTimer();
  initTimecode();
  initReveal();
  initFilters();
  initForm();
  initMenu();
  document.getElementById("year").textContent = new Date().getFullYear();
});

function renderContent() {
  // The renderContent function writes values from CONFIG into the HTML.
  document.getElementById("logoMark").textContent = CONFIG.initials;
  document.getElementById("heroName").textContent = CONFIG.name;
  document.getElementById("heroTagline").textContent = CONFIG.tagline;
  document.getElementById("footerName").textContent = CONFIG.name;
  document.getElementById("aboutText").textContent = CONFIG.about;
  document.getElementById("companyCopy").textContent = CONFIG.companyCopy;
  document.getElementById("screenLogo").textContent = CONFIG.companyName;
  document.getElementById("contactEmail").textContent = CONFIG.links.email;
  document.getElementById("contactEmail").href = "mailto:" + CONFIG.links.email;

  // These buttons link to your social pages.
  document.getElementById("ctaReel").href = CONFIG.links.youtube;
  document.getElementById("ctaCode").href = CONFIG.links.github;

  // hero stats
  const heroStats = document.getElementById("heroStats");
  CONFIG.heroStats.forEach(s => heroStats.appendChild(statEl(s)));

  // about stats
  const aboutStats = document.getElementById("aboutStats");
  CONFIG.aboutStats.forEach(s => aboutStats.appendChild(statEl(s)));

  // skill tracks
  const tracks = document.getElementById("tracks");
  CONFIG.skillTracks.forEach(t => {
    const el = document.createElement("div");
    el.className = "track reveal";
    el.dataset.track = t.id;
    el.innerHTML = `
      <div class="track-head">
        <span class="track-name"><b>${t.name}</b> — track</span>
        <span class="track-count">${t.clips.length} clips</span>
      </div>
      <div class="track-clips">
        ${t.clips.map(c => `<span class="clip">${c}</span>`).join("")}
      </div>`;
    tracks.appendChild(el);
  });

  // filters
  const filters = document.getElementById("filters");
  CONFIG.filters.forEach((f, i) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (i === 0 ? " active" : "");
    btn.textContent = f;
    btn.dataset.filter = f;
    filters.appendChild(btn);
  });

  // work grid
  renderWorkGrid("All");

  // socials
  const socials = document.getElementById("contactSocials");
  const socialData = [
    ["YouTube", CONFIG.links.youtube],
    ["GitHub", CONFIG.links.github],
    ["LinkedIn", CONFIG.links.linkedin],
    ["Instagram", CONFIG.links.instagram]
  ];
  socialData.forEach(([label, href]) => {
    const a = document.createElement("a");
    a.className = "social-btn";
    a.textContent = label;
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    socials.appendChild(a);
  });
}

function statEl(s) {
  // statEl creates a small stats box used in the hero and about sections.
  const div = document.createElement("div");
  div.className = "stat-item";
  div.innerHTML = `<div class="stat-value">${s.value}</div><div class="stat-label">${s.label}</div>`;
  return div;
}

function renderWorkGrid(filter) {
  // This function builds the work cards based on the selected filter.
  const grid = document.getElementById("workGrid");
  grid.innerHTML = "";
  const items = CONFIG.projects.filter(p => filter === "All" || p.category === filter);
  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "work-card reveal";
    card.innerHTML = `
      <div class="work-thumb">
        <span class="work-cat">${p.category}</span>
        <span class="play">▶</span>
        <span class="work-duration">${p.duration}</span>
      </div>
      <div class="work-body">
        <div class="work-title">${p.title}</div>
        <div class="work-sub">${p.sub}</div>
      </div>`;
    grid.appendChild(card);
  });
  initReveal();
}

/* ===================================================================
   TIMELINE NAV — scroll spy + playhead position
=================================================================== */
function initTimelineNav() {
  const chapters = Array.from(document.querySelectorAll(".chapter"));
  const playhead = document.getElementById("playhead");
  const sections = chapters.map(c => document.getElementById(c.dataset.target));

  function update() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let activeIndex = 0;
    sections.forEach((sec, i) => {
      if (sec && sec.offsetTop <= y) activeIndex = i;
    });
    chapters.forEach((c, i) => c.classList.toggle("active", i === activeIndex));
    if (playhead) {
      const pct = (activeIndex / (chapters.length - 1)) * 100;
      playhead.style.left = pct + "%";
      playhead.style.width = (100 / chapters.length) + "%";
    }
    const header = document.getElementById("siteHeader");
    header.style.background = window.scrollY > 40
      ? "rgba(18,19,23,0.92)"
      : "linear-gradient(180deg, rgba(18,19,23,0.92), rgba(18,19,23,0.7) 70%, transparent)";
  }
  window.addEventListener("scroll", update, { passive: true });
  update();

  // close mobile menu on chapter click
  chapters.forEach(c => c.addEventListener("click", () => {
    document.getElementById("timelineNav").classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
  }));
}

function initMenu() {
  // initMenu turns the mobile menu button into an open/close toggle.
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("timelineNav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

/* ===================================================================
   HERO TYPING EFFECT
=================================================================== */
function initTypingEffect() {
  const el = document.getElementById("roleText");
  const roles = CONFIG.roles;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { el.textContent = roles[0]; return; }

  let roleIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 70);
  }
  tick();
}

/* ===================================================================
   REC TIMER + TOP TIMECODE (cosmetic, ties to the video-editor theme)
=================================================================== */
function initRecTimer() {
  const el = document.getElementById("recTime");
  let seconds = 0;
  setInterval(() => {
    seconds++;
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    el.textContent = `${m}:${s}`;
  }, 1000);
}

function initTimecode() {
  const el = document.getElementById("timecode");
  let frame = 0;
  setInterval(() => {
    frame++;
    const totalSeconds = Math.floor(frame / 24);
    const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const s = String(totalSeconds % 60).padStart(2, "0");
    const f = String(frame % 24).padStart(2, "0");
    el.textContent = `${h}:${m}:${s}:${f}`;
  }, 1000 / 24);
}

/* ===================================================================
   SCROLL REVEAL
=================================================================== */
function initReveal() {
  const els = document.querySelectorAll(".reveal:not(.in)");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

/* ===================================================================
   WORK FILTERS
=================================================================== */
function initFilters() {
  const filters = document.getElementById("filters");
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filters.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderWorkGrid(btn.dataset.filter);
  });
}

/* ===================================================================
   CONTACT FORM (front-end only — opens the user's email client)
=================================================================== */
function initForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fName").value;
    const email = document.getElementById("fEmail").value;
    const msg = document.getElementById("fMsg").value;
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${CONFIG.links.email}?subject=${subject}&body=${body}`;
    note.textContent = "Opening your email app…";
  });
}
