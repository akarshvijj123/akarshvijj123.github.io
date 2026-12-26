/* =====================================================
   PORTFOLIO – ADVANCED SCRIPT
   ===================================================== */

// ---- DATA ----------------------------------------------------------------

const PROJECTS = [
  {
    title: "CareAxis",
    description:
      "An end-to-end healthcare management platform that streamlines patient registrations, doctor consultations, and pharmacy workflows through real-time.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "FastAPI", "websockets", "PostgreSQL", "SQLAlchemy"],
    github: "https://github.com/akarsh277/CareAxis",
    live: "https://careaxis-three.vercel.app",
    image: "assets/projects/CareAxis.jpg",
  },
  {
    title: "StudyFinder",
    description:
      "An automated Python and PostgreSQL Telegram bot that streamlines academic resource sharing, role-based moderation, and real-time usage analytics for 78+ students.",
    tech: ["Python", "python-telegram-bot", "SQLAlchemy ORM", "PostgreSQL (Neon)", "APScheduler", "HTTPX"],
    github: "https://github.com/akarsh277/StudyFinder",
    live: "https://t.me/HighlessbestBot",
    image: "assets/projects/StudyFinder.png",
  },
  {
    title: "DisasterLink",
    description:
      "A real-time, centralized disaster response platform that coordinates emergency reporting, volunteer management, and live authority alerts to stream-line crisis operations.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "FastAPI", "websockets", "SQLAlchemy", "PostgreSQL"],
    github: "https://github.com/akarsh277/DisasterLink",
    live: "https://disaster-link-omega.vercel.app",
    image: "assets/projects/DisasterLink.png",
  },
];

const EXPERIENCE = [
  {
    role: "Junior Backend Developer Internship",
    company: "YuvaIntern",
    period: "2026",
    desc: "Successfully completed the Junior Backend Developer internship, demonstrating dedication, professionalism, and a strong willingness to learn and contribute.",
    certImage: "assets/certificates/yuva internship.jpeg"
  },
  {
    role: "Hackathon – Mind Sprint 2K25",
    company: "48-Hour National Level Hackathon - PSCMR College, Vijayawada.",
    period: "Dec 2025",
    desc: "Designed and developed a functional web application within 36 hours, collaborating with a team to deliver a working prototype under strict time constraints.",
    certImage: "assets/certificates/Mindsprint Hackathon.jpg"
  },
  {
    role: "Hackathon – Srujana",
    company: "48-Hour State Level Hackathon - SVPEC College, Vizag.",
    period: "April 2026",
    desc: "Successfully worked in a team to design and develop a functional prototype within 48 hours, contributing to feature development, problem solving, and overall project execution under strict time constraints.",
    certImage: "assets/certificates/Srujana Hackathon.jpg"
  },
  {
    role: "Self-Driven Full Stack Projects",
    company: "Personal Development",
    period: "2024 – Present",
    desc: "Building and deploying projects using Java, Python, and modern web technologies. Actively strengthening Data Structures and backend development skills.",
    viewUrl: "https://github.com/akarsh277/Python-Projects"
  },
];

const CERTIFICATIONS = [
  {
    title: "PROGRAMMING IN JAVA",
    provider: "NPTEL – IIT Kharagpur",
    description:
      "Elite certification with a consolidated score of 82%. Completed a 12-week proctored programme covering OOP, collections, exception handling, and core Java fundamentals.",
    year: "2025",
    logo: `<img src="assets/certificates/logos/nptel.jpg" class="w-10 h-10 object-contain rounded-full" alt="NPTEL Logo">`,
    certImage: "assets/certificates/nptel java.jpeg"
  },
  {
    title: "WEB DEVELOPMENT WORKSHOP & HACKATHON",
    provider: "Brainovision",
    description:
      "Participated in a 2-day workshop and 24-hour hackathon on Web Application Development using Design Thinking and Innovation, collaborating on real-world problem solving and rapid project development.",
    year: "2025",
    logo: `<img src="assets/certificates/logos/brainovision.jpg" class="w-full h-full object-cover rounded-full" alt="Brainovision Logo">`,
    certImage: "assets/certificates/Brain o vision workshop.jpg"
  },
  {
    title: "ESSENTIALS IN PYTHON",
    provider: "Scaler Academy",
    description:
      "Successfully completed a fundamentals course on Python programming, covering core syntax, control structures, and basic scripting applications.",
    year: "2025",
    logo: `<img src="assets/certificates/logos/scaler.png" class="w-full h-full object-contain rounded-full" alt="Scaler Logo">`,
    certImage: "assets/certificates/Python scalar.jpg"
  },
  {
    title: "AI TOOLS WORKSHOP",
    provider: "Be10X",
    description:
      "Completed an AI Tools and ChatGPT workshop focused on practical AI-assisted workflows, productivity enhancement, data analysis, and debugging techniques.",
    year: "2026",
    logo: `<img src="assets/certificates/logos/be10x.png" class="w-full h-full object-fill rounded-full" alt="Be10x Logo">`,
    certImage: "assets/certificates/Be10x.jpg"
  },
  {
    title: "SQL and Relational Databases",
    provider: "IBM Skills Network | CognitiveClass.ai",
    description:
      "Completed IBM's SQL and Relational Databases 101 course, covering SQL fundamentals, relational database design, joins, filtering, aggregation, normalization, and database querying.",
    year: "2026",
    logo: `<img src="assets/certificates/logos/ibm.jpg" class="w-full h-full object-contain rounded-full bg-white" alt="IBM Logo">`,
    certImage: "assets/certificates/IBM sql.jpeg"
  }

];

// ---- HELPERS -------------------------------------------------------------

/** Clamp value between min and max */
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

/** Respect user's reduced-motion preference */
const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SKIP_WELCOME_KEY = "skipWelcomeSplash";

function setSkipWelcomeSplash() {
  try {
    sessionStorage.setItem(SKIP_WELCOME_KEY, "true");
  } catch (_) {}
}

function shouldSkipWelcomeSplash() {
  try {
    return sessionStorage.getItem(SKIP_WELCOME_KEY) === "true";
  } catch (_) {
    return false;
  }
}

function clearSkipWelcomeSplash() {
  try {
    sessionStorage.removeItem(SKIP_WELCOME_KEY);
  } catch (_) {}
}

// ---- CUSTOM CURSOR -------------------------------------------------------

function initCursor() {
  const ring = document.getElementById("cursor-ring");
  if (!ring) return;
  if (prefersReducedMotion()) {
    ring.remove();
    return;
  }

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth trailing animation via requestAnimationFrame
  function animate() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animate);
  }
  animate();

  // Enlarge cursor ring ONLY on explicitly defined small interactive elements
  function attachCursorHover() {
    const interactiveSelector = "#logo, .btn-hover-line, .resume-btn, .github-btn, .work-btn, .home-return-btn, #back-to-top, #submit-btn, .certification-card";

    document.querySelectorAll(interactiveSelector).forEach(el => {
      // Avoid attaching multiple times
      if (el.dataset.cursorAttached) return;
      el.dataset.cursorAttached = "true";

      el.addEventListener("mouseenter", () => ring.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => ring.classList.remove("cursor-hover"));
    });
  }

  // Initial attach
  attachCursorHover();

  // Re-attach after dynamic content injection
  // Uses MutationObserver to catch elements added by JS
  const observer = new MutationObserver(() => attachCursorHover());
  observer.observe(document.body, { childList: true, subtree: true });
}

/** Custom pill-button pointer shown across the hero section (excluding action buttons) */
function initHeroCursor() {
  const heroCursor = document.getElementById("hero-cursor");
  const heroSection = document.getElementById("home");
  if (!heroCursor || !heroSection) return;

  const ring = document.getElementById("cursor-ring");
  const desktopFineQuery = window.matchMedia("(min-width: 1025px) and (pointer: fine)");
  const excludedSelector = ".work-btn, .resume-btn";

  heroSection.classList.add("has-hero-cursor");

  let lastClientX = 0;
  let lastClientY = 0;
  let isCursorVisible = false;

  const showHeroCursor = (e) => {
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    heroCursor.style.left = `${lastClientX}px`;
    heroCursor.style.top = `${lastClientY}px`;
    if (!isCursorVisible) {
      isCursorVisible = true;
      heroCursor.classList.add("visible");
      if (ring) ring.classList.add("cursor-hidden");
    }
  };

  const hideHeroCursor = () => {
    if (!isCursorVisible) return;
    isCursorVisible = false;
    heroCursor.classList.remove("visible");
    if (ring) ring.classList.remove("cursor-hidden");
  };

  const handlePointer = (e) => {
    if (!desktopFineQuery.matches || e.target.closest(excludedSelector)) {
      hideHeroCursor();
      return;
    }
    showHeroCursor(e);
  };

  heroSection.addEventListener("mouseenter", handlePointer);
  heroSection.addEventListener("mousemove", handlePointer);
  heroSection.addEventListener("mouseleave", hideHeroCursor);
  window.addEventListener("blur", hideHeroCursor);

  window.addEventListener("scroll", () => {
    if (!isCursorVisible) return;
    const el = document.elementFromPoint(lastClientX, lastClientY);
    if (!el || !heroSection.contains(el) || el.closest(excludedSelector)) {
      hideHeroCursor();
    }
  }, { passive: true });

  heroSection.addEventListener("click", (e) => {
    if (e.target.closest(".hero-photo-container")) {
      setSkipWelcomeSplash();
      return;
    }
    if (!desktopFineQuery.matches) return;
    if (e.target.closest(excludedSelector)) return;
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) return;
    setSkipWelcomeSplash();
    window.location.href = "about.html";
  });
}

// ---- HERO TITLE HOVER EFFECT ---------------------------------------------

function initHeroTitle() {
  const title = document.getElementById("hero-title");
  if (!title) return;

  const text = title.textContent.trim();
  title.innerHTML = text
    .split("")
    .map(char => {
      if (char === " ") {
        return `<span class="inline-block">&nbsp;</span>`;
      }
      return `<span class="hover-letter inline-block">${char}</span>`;
    })
    .join("");
}

// ---- SCROLL PROGRESS BAR -------------------------------------------------

function initScrollProgress() {
  const progressCircle = document.getElementById("progress-circle");
  if (!progressCircle) return;
  const circumference = 100.53; // 2 * Math.PI * 16

  function updateProgress() {
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) {
      progressCircle.style.strokeDashoffset = circumference;
      return;
    }
    const scrollPercent = scrolled / maxScroll;
    const offset = circumference - (scrollPercent * circumference);
    progressCircle.style.strokeDashoffset = clamp(offset, 0, circumference);
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

// ---- BACK TO TOP ---------------------------------------------------------

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
}

// ---- PARTICLE CANVAS (hero) ---------------------------------------------

function initParticles() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let particles = [];
  const maxParticles = 65;
  const connectionDist = 120;
  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  let mouse = { x: null, y: null, radius: 150 };

  window.addEventListener("resize", () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });

  const heroSection = document.getElementById("home");
  if (heroSection) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    heroSection.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });
  }

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 2;
          this.y += Math.sin(angle) * force * 2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      ctx.fill();
    }
  }

  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < connectionDist) {
          const alpha = (1 - dist / connectionDist) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 0, 0, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

// ---- TYPEWRITER EFFECT ---------------------------------------------------

function initTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;

  const phrases = [
    "Full Stack Developer.",
    "FastAPI Engineer.",
    "React Enthusiast.",
    "Problem Solver.",
    "Java DSA Practitioner.",
  ];

  if (prefersReducedMotion()) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const current = phrases[phraseIndex];
    if (deleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 500);
      } else {
        setTimeout(tick, 40);
      }
    } else {
      charIndex++;
      el.textContent = current.substring(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 2000);
      } else {
        setTimeout(tick, 80);
      }
    }
  }
  tick();
}

// ---- ANIMATED COUNTERS ---------------------------------------------------

function initCounters() {
  const elements = document.querySelectorAll(".stat-value[data-target]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || "";
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current + suffix;
          if (current >= target) clearInterval(timer);
        }, 30);
      });
    },
    { threshold: 0.5 }
  );
  elements.forEach(el => observer.observe(el));
}

// ---- SKILL CARD 3-D TILT -------------------------------------------------

function init3DTilt(card) {
  if (prefersReducedMotion()) return;
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = clamp(((y - cy) / cy) * 8, -8, 8);
    const rotY = clamp(((x - cx) / cx) * -8, -8, 8);
    card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0) translateY(0)";
  });
}

// ---- FOCUS RAIL (PROJECTS CAROUSEL) --------------------------------------
// Vanilla JS re-implementation of a 3D "focus rail" carousel.
// Note: with only 3 items we show [-1, 0, 1] instead of a wider [-2..2]
// window - at N=3, a 5-wide window duplicates the same project on both
// sides, which looks broken rather than premium.

function wrapIndex(min, max, v) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function normalizeLiveUrl(url) {
  if (!url) return null;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function initFocusRail() {
  const rail = document.getElementById("focus-rail");
  if (!rail || !PROJECTS.length) return;

  const items = PROJECTS;
  const count = items.length;
  let active = 0;

  // ---- Build static DOM shell ----
  rail.innerHTML = `
    <div class="focus-rail-bg" id="fr-bg"></div>
    <div class="focus-rail-stage" id="fr-stage"></div>
    <div class="focus-rail-info">
      <div class="focus-info-text" id="fr-info" aria-live="polite" aria-atomic="true"></div>
      <div class="focus-controls">
        <div class="focus-nav">
          <button type="button" class="focus-nav-btn" id="fr-prev" aria-label="Previous project">
            <i data-lucide="chevron-left" class="w-5 h-5"></i>
          </button>
          <span class="focus-nav-count" id="fr-count" aria-live="polite"></span>
          <button type="button" class="focus-nav-btn" id="fr-next" aria-label="Next project">
            <i data-lucide="chevron-right" class="w-5 h-5"></i>
          </button>
        </div>
        <div class="flex items-center gap-3" id="fr-links"></div>
      </div>
    </div>
    <p class="focus-rail-hint">Use arrow keys to browse</p>
  `;

  const bgWrap = document.getElementById("fr-bg");
  const stage = document.getElementById("fr-stage");
  const infoEl = document.getElementById("fr-info");
  const countEl = document.getElementById("fr-count");
  const linksEl = document.getElementById("fr-links");
  const prevBtn = document.getElementById("fr-prev");
  const nextBtn = document.getElementById("fr-next");

  // Background images (crossfade layer per item, toggled via .active)
  items.forEach((p, i) => {
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = "";
    img.dataset.index = i;
    bgWrap.appendChild(img);
  });

  // Cards (one persistent DOM node per project so transitions animate smoothly)
  const cardEls = items.map((p, i) => {
    const card = document.createElement("div");
    card.className = "focus-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "-1");
    card.setAttribute("aria-label", `View project: ${p.title}`);
    card.innerHTML = `<img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async">`;
    card.addEventListener("click", () => {
      if (i !== active) setActive(i);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActive(i);
      }
    });
    stage.appendChild(card);
    return card;
  });

  function render() {
    // Background crossfade
    bgWrap.querySelectorAll("img").forEach((img) => {
      img.classList.toggle("active", Number(img.dataset.index) === active);
    });

    // Cards: only render offsets -1, 0, 1 (see note above)
    const visibleOffsets = count >= 3 ? [-1, 0, 1] : [0];
    cardEls.forEach((card, i) => {
      let offset = null;
      for (const o of visibleOffsets) {
        if (wrapIndex(0, count, active + o) === i) { offset = o; break; }
      }
      if (offset === null) {
        card.style.opacity = "0";
        card.style.pointerEvents = "none";
        card.style.zIndex = "0";
        card.style.transform = `translate(-50%, -50%) translateX(0px) translateZ(-400px) scale(0.7)`;
        card.classList.remove("is-center");
        card.setAttribute("aria-hidden", "true");
        card.setAttribute("tabindex", "-1");
        return;
      }
      const isCenter = offset === 0;
      const dist = Math.abs(offset);
      const spacing = window.innerWidth < 768 ? 190 : 300;
      const xOffset = offset * spacing;
      const zOffset = -dist * 160;
      const rotateY = offset * -18;
      const scale = isCenter ? 1 : 0.86;
      const opacity = isCenter ? 1 : 0.55;
      const blur = isCenter ? 0 : dist * 4;
      const brightness = isCenter ? 1 : 0.55;

      card.style.pointerEvents = "auto";
      card.style.zIndex = isCenter ? "30" : String(20 - dist);
      card.style.opacity = String(opacity);
      card.style.filter = `blur(${blur}px) brightness(${brightness})`;
      card.style.transform =
        `translate(-50%, -50%) translateX(${xOffset}px) translateZ(${zOffset}px) rotateY(${rotateY}deg) scale(${scale})`;
      card.classList.toggle("is-center", isCenter);
      card.setAttribute("aria-hidden", isCenter ? "false" : "true");
      card.setAttribute("tabindex", isCenter ? "0" : "-1");
    });

    // Info panel
    const project = items[active];
    const techPreview = project.tech.join(" • ");
    infoEl.style.opacity = "0";
    infoEl.style.transform = "translateY(8px)";
    setTimeout(() => {
      infoEl.innerHTML = `
        <span class="focus-info-meta">${techPreview}</span>
        <h3 class="focus-info-title">${project.title}</h3>
        <p class="focus-info-desc">${project.description}</p>
      `;
      infoEl.style.opacity = "1";
      infoEl.style.transform = "translateY(0)";
    }, 160);

    countEl.textContent = `${active + 1} / ${count}`;

    const liveUrl = normalizeLiveUrl(project.live);
    linksEl.innerHTML = `
      <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="github-btn">GitHub →</a>
      ${liveUrl ? `<a href="${liveUrl}" target="_blank" rel="noopener noreferrer" class="github-btn focus-btn-secondary">Live Preview ↗</a>` : ""}
    `;

    if (window.lucide) lucide.createIcons();
  }

  function setActive(i) {
    active = wrapIndex(0, count, i);
    render();
  }

  prevBtn.addEventListener("click", () => setActive(active - 1));
  nextBtn.addEventListener("click", () => setActive(active + 1));

  rail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") setActive(active - 1);
    if (e.key === "ArrowRight") setActive(active + 1);
  });


  // Drag / swipe (pointer events cover mouse + touch)
  let dragging = false;
  let startX = 0;
  let startTime = 0;

  let dragTargetCard = null;

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    startTime = Date.now();
    dragTargetCard = e.target.closest(".focus-card");
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    try {
      stage.releasePointerCapture(e.pointerId);
    } catch (err) { }

    const dx = e.clientX - startX;
    const dt = Math.max(Date.now() - startTime, 1);
    const velocity = Math.abs(dx) / dt;
    if (Math.abs(dx) > 60 || velocity > 0.5) {
      if (dx < 0) setActive(active + 1); else setActive(active - 1);
    } else {
      if (dragTargetCard) {
        const cardIndex = cardEls.indexOf(dragTargetCard);
        if (cardIndex !== -1 && cardIndex !== active) {
          setActive(cardIndex);
        }
      }
    }
  });

  window.addEventListener("resize", render);

  render();
}

// ---- INJECT CERTIFICATIONS -----------------------------------------------

function injectCertifications() {
  const grid = document.getElementById("certifications-grid");
  if (!grid) return;
  CERTIFICATIONS.forEach((cert, i) => {
    const div = document.createElement("div");
    div.className = "glass rounded-3xl p-8 flex flex-col justify-between group border border-black/5 hover:border-black/10 transition-all certification-card reveal relative overflow-hidden cursor-pointer";
    div.style.transitionDelay = `${i * 100}ms`;

    if (cert.certImage) {
      div.onclick = () => showModal(cert.certImage);
    }

    div.innerHTML = `
      <div class="relative z-10 transition-all duration-300 group-hover:blur-sm group-hover:opacity-40 flex flex-col justify-between h-full">
        <div>
          <div class="w-12 h-12 rounded-full overflow-hidden border border-zinc-100 bg-white flex items-center justify-center mb-6 shadow-sm">
            ${cert.logo}
          </div>
          <p class="text-zinc-600 text-base leading-relaxed mb-6">${cert.description}</p>
        </div>
        <div>
          <h3 class="text-2xl font-black tracking-tight text-black uppercase mb-1">${cert.title}</h3>
          <p class="text-zinc-500 text-xs font-semibold">${cert.provider}</p>
        </div>
      </div>
      
      <!-- Hover Overlay -->
      <div class="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span class="bg-black text-white px-6 py-3 rounded-full font-bold uppercase tracking-wider text-xs flex items-center gap-2 shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          View Certificate <i data-lucide="external-link" class="w-4 h-4"></i>
        </span>
      </div>
    `;
    grid.appendChild(div);
  });
}

// ---- INJECT EXPERIENCE ---------------------------------------------------

function injectExperience() {
  const list = document.getElementById("experience-list");
  if (!list) return;
  EXPERIENCE.forEach((exp, i) => {
    const div = document.createElement("div");
    div.className = "p-6 md:p-8 rounded-3xl border border-white/10 bg-white/[0.03] flex flex-col justify-between gap-4 reveal hover:border-white/20 transition-all duration-300";
    div.style.transitionDelay = `${i * 100}ms`;
    const actionMarkup = exp.certImage
      ? `<button onclick="showModal('${exp.certImage}')" class="github-btn cursor-pointer">VIEW →</button>`
      : exp.viewUrl
        ? `<a href="${exp.viewUrl}" target="_blank" rel="noopener noreferrer" class="github-btn">VIEW →</a>`
        : "";
    div.innerHTML = `
      <div>
        <div class="flex items-center gap-2">
          <div class="flex items-center relative pr-4">
            <span class="w-1.5 h-1.5 bg-white rounded-full"></span>
            <span class="w-6 h-[1px] bg-zinc-700"></span>
          </div>
          <span class="bg-white text-black text-[10px] font-bold tracking-wider px-3.5 py-1.5 rounded-full uppercase">${exp.period}</span>
        </div>
        <h4 class="text-2xl md:text-3xl font-black tracking-tight text-white uppercase mt-4">${exp.role}</h4>
        <p class="text-zinc-500 text-sm font-medium mt-2">@ ${exp.company}</p>
        <p class="text-zinc-400 text-base leading-relaxed mt-4">${exp.desc}</p>
      </div>
      ${actionMarkup ? `<div class="mt-4">${actionMarkup}</div>` : ""}
    `;
    list.appendChild(div);
  });
}

// ---- CERTIFICATE MODAL ---------------------------------------------------

function initModal() {
  const modal = document.getElementById("cert-modal");
  const closeBtn = document.getElementById("close-modal");

  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("opacity-100", "pointer-events-auto");
    modal.classList.add("opacity-0", "pointer-events-none");
    setTimeout(() => {
      document.getElementById("modal-img").src = "";
    }, 300);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest('.relative') === null) {
      closeBtn.click();
    }
  });
}

window.showModal = function (imageSrc) {
  const modal = document.getElementById("cert-modal");
  const modalImg = document.getElementById("modal-img");

  if (!modal || !modalImg) return;

  modalImg.src = imageSrc;
  modal.classList.remove("opacity-0", "pointer-events-none");
  modal.classList.add("opacity-100", "pointer-events-auto");
};

// ---- SCROLL REVEAL -------------------------------------------------------

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("active"); }),
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// ---- HERO INTRO SEQUENCE / SPLASH SCREEN ---------------------------------

async function initSplash() {
  const aboutSplash = document.getElementById("about-splash");
  if (aboutSplash) {
    setSkipWelcomeSplash();

    if (prefersReducedMotion()) {
      aboutSplash.remove();
      document.body.classList.remove("loading");
      return;
    }

    const textEl = document.getElementById("loading-text");
    const cursorEl = document.getElementById("loading-cursor");

    if (textEl && cursorEl) {
      await new Promise(r => setTimeout(r, 400));

      // Reveal text: cursor stays left, text unmasks from left to right
      textEl.style.transition = "clip-path 1.2s cubic-bezier(0.76, 0, 0.24, 1)";
      textEl.style.clipPath = "inset(0 0 0 0)";

      await new Promise(r => setTimeout(r, 1600));

      // Swallow text: cursor moves right, text masks from left to right
      textEl.style.transition = "clip-path 1s cubic-bezier(0.76, 0, 0.24, 1)";
      cursorEl.style.transition = "left 1s cubic-bezier(0.76, 0, 0.24, 1)";

      textEl.style.clipPath = "inset(0 0 0 100%)";
      cursorEl.style.left = "100%";

      await new Promise(r => setTimeout(r, 1000));
    }

    aboutSplash.style.opacity = "0";
    aboutSplash.style.transform = "translateY(-100%)";
    document.body.classList.remove("loading");
    setTimeout(() => { aboutSplash.remove(); }, 800);
    return;
  }

  if (prefersReducedMotion() || shouldSkipWelcomeSplash()) {
    const welcomeScreen = document.getElementById("welcome-screen");
    if (welcomeScreen) welcomeScreen.remove();
    document.documentElement.classList.remove("skip-welcome");
    document.body.classList.remove("loading");
    initHeroIntro();
    return;
  }

  const welcomeScreen = document.getElementById("welcome-screen");
  const welcomeBall = document.getElementById("welcome-ball");
  const welcomeText = document.getElementById("welcome-text");

  if (!welcomeScreen) {
    document.body.classList.remove("loading");
    initHeroIntro();
    return;
  }

  // 1. Wait for the ball bounce animation to complete (1.4 seconds)
  await new Promise((resolve) => setTimeout(resolve, 1400));

  // 2. Morph the ball into a horizontal light line
  if (welcomeBall) {
    welcomeBall.classList.add("line");
  }

  // Wait for the line morph to complete (600ms)
  await new Promise((resolve) => setTimeout(resolve, 600));

  // 3. Fade in and stretch the word "WELCOME" while dissolving the line
  if (welcomeText) {
    welcomeText.classList.remove("opacity-0", "scale-95");
    welcomeText.classList.add("reveal-active");
  }

  if (welcomeBall) {
    welcomeBall.classList.add("dissolve");
  }

  // 4. Hold the "WELCOME" title on screen (1.5 seconds)
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // 5. Slide welcome curtain up and fade text out
  if (welcomeText) {
    welcomeText.style.opacity = "0";
    welcomeText.style.transform = "scale(1.05)";
    welcomeText.style.transition = "all 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
  }

  welcomeScreen.classList.add("fade-out");
  document.body.classList.remove("loading");

  // Start hero entrance sequence slightly after curtain starts sliding up
  setTimeout(() => {
    initHeroIntro();
  }, 200);

  // 6. Clean up element from DOM
  setTimeout(() => {
    welcomeScreen.remove();
  }, 1200);
}

function initHeroIntro() {
  document.body.classList.add("intro-done");
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"], a[href^="index.html#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      const targetId = href.startsWith('index.html') ? href.substring(10) : href;
      if (targetId === '#' || !targetId.startsWith('#')) return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 900; // Swift, smooth scroll (0.9s)
        let start = null;

        // easeOutCubic: starts fast, slows down smoothly at the end
        function easeOutCubic(t) {
          return 1 - Math.pow(1 - t, 3);
        }

        function step(timestamp) {
          if (!start) start = timestamp;
          const progress = timestamp - start;
          const t = Math.min(progress / duration, 1);
          const ease = easeOutCubic(t);
          window.scrollTo(0, startPosition + distance * ease);
          if (progress < duration) {
            window.requestAnimationFrame(step);
          }
        }
        window.requestAnimationFrame(step);
      }
    });
  });
}

// ---- CONTACT FORM --------------------------------------------------------

const CONTACT_CONFIG = {
  serviceId: "service_4nhyjzl",
  templateId: "template_nwrbvzj",
  // EmailJS public key. Safe to expose client-side; restrict the EmailJS
  // template/service to send only to your own inbox.
  publicKey: "5UisKGC1yQommHPcj",
};

function initContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("submit-btn");
  const statusEl = document.getElementById("form-status");
  if (!form || !submitBtn) return;

  const setStatus = (message, type = "") => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.remove("hidden", "text-emerald-600", "text-red-600");
    if (type === "success") statusEl.classList.add("text-emerald-600");
    if (type === "error") statusEl.classList.add("text-red-600");
  };

  const markInvalid = (el) => {
    el.classList.remove("border-black/10");
    el.classList.add("border-red-500");
  };

  const clearInvalid = (el) => {
    el.classList.remove("border-red-500");
    el.classList.add("border-black/10");
  };

  function restoreButton(btn) {
    btn.disabled = false;
    btn.innerHTML = 'Send Message <i data-lucide="send" class="w-4 h-4"></i>';
    if (window.lucide) lucide.createIcons();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Honeypot: bots fill this hidden field, humans don't.
    const hp = document.getElementById("hp-field");
    if (hp && hp.value.trim() !== "") {
      setStatus("Message flagged as spam and discarded.", "error");
      form.reset();
      return;
    }

    const name = document.getElementById("contact-name");
    const email = document.getElementById("contact-email");
    const message = document.getElementById("contact-message");
    let valid = true;

    [name, email, message].forEach(clearInvalid);

    if (!name.value.trim()) { markInvalid(name); valid = false; }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      markInvalid(email);
      valid = false;
    }
    if (!message.value.trim()) { markInvalid(message); valid = false; }

    if (!valid) {
      setStatus("Please fill in all fields correctly.", "error");
      return;
    }

    if (!window.emailjs) {
      console.error("EmailJS SDK not loaded");
      setStatus("Something went wrong. Email me directly at akarshvijjapu@gmail.com", "error");
      restoreButton(submitBtn);
      return;
    }

    setStatus("Sending your message…");
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending… <i data-lucide="loader" class="w-4 h-4 animate-spin"></i>';
    if (window.lucide) lucide.createIcons();

    emailjs.init(CONTACT_CONFIG.publicKey);

    const formData = {
      name: name.value.trim(),
      email: email.value.trim(),
      message: message.value.trim(),
    };

    emailjs.send(CONTACT_CONFIG.serviceId, CONTACT_CONFIG.templateId, formData)
      .then(() => {
        setStatus("Message sent — I'll get back to you soon!", "success");
        form.reset();
      })
      .catch((err) => {
        console.error("EmailJS:", err);
        setStatus("Couldn't send the message. Try again or email me directly.", "error");
      })
      .finally(() => {
        setTimeout(() => restoreButton(submitBtn), 2500);
      });
  });
}

// ---- LOGO CLICK RELOAD ---------------------------------------------------

function initLogoClickReload() {
  const logo = document.getElementById("logo");
  if (!logo) return;

  logo.addEventListener("click", (e) => {
    e.preventDefault();
    const href = logo.getAttribute("href");
    if (href === "#home" || window.location.pathname.endsWith("index.html") || window.location.pathname === "/") {
      clearSkipWelcomeSplash();
      window.location.href = "index.html";
      setTimeout(() => {
        window.location.reload();
      }, 50);
    } else {
      window.location.href = "index.html";
    }
  });
}


// ---- SPLINE 3D SCENE (lazy load) -----------------------------------------

function initSplineLazy() {
  const wrap = document.getElementById("spline-wrap");
  if (!wrap) return;

  const sceneUrl = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

  if (prefersReducedMotion()) {
    wrap.remove();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const script = document.createElement("script");
        script.type = "module";
        script.src = "https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js";
        script.onload = () => {
          const viewer = document.createElement("spline-viewer");
          viewer.setAttribute("url", sceneUrl);
          viewer.className = "w-full h-full pointer-events-none";
          viewer.style.pointerEvents = "none !important";
          wrap.appendChild(viewer);
        };
        document.head.appendChild(script);
      });
    },
    { rootMargin: "600px 0px" }
  );

  observer.observe(wrap);
}

// ---- BOOT ----------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {

  // Icons (first pass – static HTML)
  lucide.createIcons();

  // Inject dynamic content
  initFocusRail();
  injectCertifications();
  injectExperience();

  // Re-render icons for injected content
  lucide.createIcons();

  // Features
  initCursor();
  initHeroCursor();
  initHeroTitle();
  initScrollProgress();
  initBackToTop();
  initParticles();
  initTypewriter();
  initCounters();
  initModal();
  initReveal();
  initSplash();
  initContactForm();
  initSplineLazy();
  initSmoothScroll();
  initLogoClickReload();

  // Initialize 3D tilts for static tech stack cards (e.g. in about.html)
  document.querySelectorAll(".tech-card").forEach((card) => {
    init3DTilt(card);
  });

  console.log("✨ Portfolio loaded – all systems go.");
});
