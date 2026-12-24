(function () {
  const data = window.portfolioData;
  if (!data) return;

  const $ = (id) => document.getElementById(id);

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  // Accent / Vibe switcher
  const savedAccent = localStorage.getItem("portfolio-accent") || "acid";
  setAccent(savedAccent);

  function setAccent(accent) {
    document.documentElement.setAttribute("data-accent", accent);
    localStorage.setItem("portfolio-accent", accent);
    document.querySelectorAll(".vibe-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.setAccent === accent);
    });
  }

  document.querySelectorAll(".vibe-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setAccent(btn.dataset.setAccent);
      showToast(`Vibe switched → ${btn.dataset.setAccent.toUpperCase()}`);
    });
  });

  // Live Clock
  function tickClock() {
    const now = new Date();
    $("live-clock").textContent = now.toLocaleTimeString([], { hour12: false });
  }
  tickClock();
  setInterval(tickClock, 1000);

  // Scroll Progress
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100;
    $("scroll-progress").style.width = `${pct}%`;
  });

  // Mobile Menu
  const hamburger = $("hamburger");
  const navLinks = $("nav-links");
  hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // Populate Hero & Profile
  const p = data.profile;
  document.title = `${p.name} // Creative Portfolio`;
  $("nav-logo").innerHTML = `${p.initials}<span>//</span>`;
  $("nav-resume").href = p.resumeUrl || "#";
  $("availability-text").textContent = p.availability.toUpperCase();
  $("hero-greeting").textContent = p.greeting.toUpperCase();
  $("hero-name").textContent = p.name.toUpperCase();
  $("hero-name").setAttribute("data-text", p.name.toUpperCase());
  $("hero-role").textContent = p.role;
  $("hero-tagline").textContent = p.tagline;
  $("avatar-location").textContent = p.location;
  $("avatar-status").textContent = p.statusCaption;
  $("term-whoami").textContent = p.name.toLowerCase().replace(/\s+/g, "_");

  if (p.avatarImage) {
    $("hero-avatar").innerHTML = `<img src="${p.avatarImage}" alt="${p.name}" />`;
  } else {
    $("hero-avatar").textContent = p.initials;
  }

  $("copy-email-hero").addEventListener("click", () => {
    navigator.clipboard?.writeText(p.email);
    showToast(`Copied: ${p.email}`);
  });

  function renderSocials(id) {
    $(id).innerHTML = data.socials
      .map(
        (s) =>
          `<a class="social-chip" href="${s.url}" target="${s.url.startsWith("mailto:") ? "_self" : "_blank"}" rel="noopener">${s.label} ↗</a>`
      )
      .join("");
  }
  renderSocials("hero-socials");
  renderSocials("contact-socials");

  // Kinetic Marquee
  const marqueeItems = [
    p.role,
    ...data.skills.flatMap((g) => g.items.slice(0, 3)),
  ];
  const marqueeHtml = marqueeItems
    .map((item) => `<span>${item}</span><span class="dot">✦</span>`)
    .join("");
  $("marquee-track-1").innerHTML = marqueeHtml + marqueeHtml;

  // About Bento
  $("about-paragraphs").innerHTML = data.about.paragraphs
    .map((txt) => `<p>${txt}</p>`)
    .join("");

  $("quick-facts").innerHTML = data.about.quickFacts
    .map((f) => `<li><span>${f.label}</span><strong>${f.value}</strong></li>`)
    .join("");

  $("stats-grid").innerHTML = data.about.stats
    .map(
      (s) =>
        `<div class="stat-tile spotlight"><strong>${s.value}</strong><span>${s.label}</span></div>`
    )
    .join("");

  // Skills
  $("skills-grid").innerHTML = data.skills
    .map(
      (g) => `
      <div class="bento-card skill-card spotlight tilt-card">
        <div class="card-label mono">MODULE // ${g.category.toUpperCase()}</div>
        <h3>${g.category}</h3>
        <div class="tag-list">
          ${g.items.map((i) => `<span class="tag">${i}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");

  // Projects + Filters
  const categories = ["All", ...new Set(data.projects.map((pr) => pr.category))];
  let activeCategory = "All";

  function renderFilters() {
    $("project-filters").innerHTML = categories
      .map(
        (c) =>
          `<button class="filter-btn ${c === activeCategory ? "active" : ""}" data-cat="${c}">${c}</button>`
      )
      .join("");
    $("project-filters")
      .querySelectorAll(".filter-btn")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.cat;
          renderFilters();
          renderProjects();
        });
      });
  }

  function renderProjects() {
    const list =
      activeCategory === "All"
        ? data.projects
        : data.projects.filter((pr) => pr.category === activeCategory);

    $("projects-grid").innerHTML = list
      .map((pr) => {
        const idx = data.projects.indexOf(pr);
        return `
        <article class="project-card spotlight tilt-card">
          <div class="project-banner" style="background: ${pr.gradient}">${pr.title}</div>
          <div class="project-body">
            <span class="mono accent" style="font-size:0.74rem">${pr.category.toUpperCase()}</span>
            <h3>${pr.title}</h3>
            <p>${pr.shortDescription}</p>
            <div class="tag-list">${pr.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
            <div class="project-foot">
              <div class="project-links">
                <a href="${pr.liveUrl || "#"}" target="_blank" rel="noopener">Live ↗</a>
                <a href="${pr.repoUrl || "#"}" target="_blank" rel="noopener">Code</a>
              </div>
              <button class="filter-btn" data-open-drawer="${idx}">Case Study →</button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    $("projects-grid")
      .querySelectorAll("[data-open-drawer]")
      .forEach((btn) => {
        btn.addEventListener("click", () => openDrawer(Number(btn.dataset.openDrawer)));
      });

    bindInteractiveEffects();
  }

  renderFilters();
  renderProjects();

  // Case Study Drawer
  const drawer = $("project-drawer");
  function openDrawer(idx) {
    const pr = data.projects[idx];
    if (!pr) return;
    $("drawer-banner").style.background = pr.gradient;
    $("drawer-banner").textContent = pr.title;
    $("drawer-category").textContent = `// ${pr.category.toUpperCase()}`;
    $("drawer-title").textContent = pr.title;
    $("drawer-description").textContent = pr.shortDescription;
    $("drawer-highlights").innerHTML = pr.highlights.map((h) => `<li>${h}</li>`).join("");
    $("drawer-tags").innerHTML = pr.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    $("drawer-links").innerHTML = `
      <a class="btn-primary" href="${pr.liveUrl || "#"}" target="_blank" rel="noopener">Live Demo ↗</a>
      <a class="btn-ghost" href="${pr.repoUrl || "#"}" target="_blank" rel="noopener">Source Code</a>
    `;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }
  $("drawer-close").addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
  });

  // Timeline
  function renderTimeline(items, id) {
    $(id).innerHTML = items
      .map(
        (it) => `
        <div class="timeline-item spotlight">
          <span class="mono accent" style="font-size:0.75rem">${it.period}</span>
          <h4>${it.role}</h4>
          <div class="muted" style="font-size:0.88rem;margin-bottom:0.5rem">${it.organization}</div>
          <p class="muted" style="font-size:0.9rem">${it.description}</p>
          ${it.bullets ? `<ul>${it.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
        </div>`
      )
      .join("");
  }
  renderTimeline(data.experience, "experience-timeline");
  renderTimeline(data.education, "education-timeline");

  // Certs, Testimonials, Writing
  $("certs-grid").innerHTML = data.certifications
    .map(
      (c) => `
      <div class="bento-card spotlight tilt-card">
        <span class="mono accent" style="font-size:0.74rem">${c.date}</span>
        <h3 style="margin:0.35rem 0">${c.title}</h3>
        <p class="muted" style="font-size:0.88rem">${c.issuer}</p>
      </div>`
    )
    .join("");

  $("testimonials-grid").innerHTML = data.testimonials
    .map(
      (t) => `
      <div class="bento-card spotlight">
        <p class="quote-text">"${t.quote}"</p>
        <strong>${t.author}</strong>
        <div class="muted" style="font-size:0.84rem">${t.role}</div>
      </div>`
    )
    .join("");

  $("writing-grid").innerHTML = data.writing
    .map(
      (w) => `
      <a class="bento-card spotlight tilt-card" href="${w.url}" target="${w.url === "#" ? "_self" : "_blank"}" rel="noopener">
        <span class="mono accent" style="font-size:0.74rem">${w.date} · ${w.readTime}</span>
        <h3 style="margin:0.45rem 0">${w.title}</h3>
        <p class="muted" style="font-size:0.9rem">${w.summary}</p>
      </a>`
    )
    .join("");

  // Contact
  $("contact-subtitle").textContent = data.contact.subtitle;
  $("contact-details").innerHTML = `
    <div class="contact-item"><span class="mono">EMAIL</span><strong><a href="mailto:${p.email}">${p.email}</a></strong></div>
    <div class="contact-item"><span class="mono">PHONE</span><strong>${p.phone}</strong></div>
    <div class="contact-item"><span class="mono">LOCATION</span><strong>${p.location}</strong></div>
  `;

  $("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    $("form-status").textContent = ">> Message queued (demo mode — connect Formspree/EmailJS later).";
    e.target.reset();
    showToast("Message transmitted!");
  });

  $("footer-copy").textContent = `© ${new Date().getFullYear()} ${p.name.toUpperCase()} // ALL RIGHTS RESERVED`;

  // Command Palette (Ctrl+K)
  const commands = [
    { label: "Jump → About", run: () => location.hash = "#about" },
    { label: "Jump → Stack / Skills", run: () => location.hash = "#skills" },
    { label: "Jump → Projects / Work", run: () => location.hash = "#projects" },
    { label: "Jump → Experience & Education", run: () => location.hash = "#experience" },
    { label: "Jump → Awards & Certifications", run: () => location.hash = "#certifications" },
    { label: "Jump → Contact", run: () => location.hash = "#contact" },
    { label: "Action → Copy Email Address", run: () => { navigator.clipboard?.writeText(p.email); showToast(`Copied: ${p.email}`); } },
    { label: "Vibe → Acid Lime", run: () => setAccent("acid") },
    { label: "Vibe → Cyber Cyan", run: () => setAccent("cyber") },
    { label: "Vibe → Hyper Magenta", run: () => setAccent("hyper") },
    { label: "Vibe → Solar Amber", run: () => setAccent("solar") },
  ];

  const cmdPalette = $("cmd-palette");
  const cmdInput = $("cmd-input");
  const cmdList = $("cmd-list");

  function openCmd() {
    cmdPalette.classList.add("open");
    cmdPalette.setAttribute("aria-hidden", "false");
    cmdInput.value = "";
    renderCmds("");
    cmdInput.focus();
  }
  function closeCmd() {
    cmdPalette.classList.remove("open");
    cmdPalette.setAttribute("aria-hidden", "true");
  }
  function renderCmds(q) {
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
    cmdList.innerHTML = filtered
      .map((c, i) => `<li data-cmd-idx="${i}"><span>${c.label}</span><span class="mono muted">↵</span></li>`)
      .join("");
    cmdList.querySelectorAll("li").forEach((li) => {
      li.addEventListener("click", () => {
        filtered[Number(li.dataset.cmdIdx)].run();
        closeCmd();
      });
    });
  }

  $("cmd-trigger").addEventListener("click", openCmd);
  cmdPalette.addEventListener("click", (e) => { if (e.target === cmdPalette) closeCmd(); });
  cmdInput.addEventListener("input", () => renderCmds(cmdInput.value));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdPalette.classList.contains("open") ? closeCmd() : openCmd();
    }
    if (e.key === "Escape") {
      closeCmd();
      closeDrawer();
    }
  });

  // Custom Cursor
  const dot = $("cursor-dot");
  const ring = $("cursor-ring");
  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  });

  function animateCursor() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Spotlight & 3D Tilt
  function bindInteractiveEffects() {
    document.querySelectorAll(".spotlight").forEach((el) => {
      el.onmousemove = (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      };
    });

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.onmousemove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-3px)`;
      };
      card.onmouseleave = () => {
        card.style.transform = "";
      };
    });

    document.querySelectorAll("a, button").forEach((el) => {
      el.onmouseenter = () => ring.classList.add("active");
      el.onmouseleave = () => ring.classList.remove("active");
    });
  }
  bindInteractiveEffects();

  // Interactive Constellation Background Canvas
  const canvas = $("bg-canvas");
  const ctx = canvas.getContext("2d");
  let w, h, particles;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(75, Math.floor((w * h) / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
    }));
  }
  resize();
  window.addEventListener("resize", resize);

  function drawBg() {
    ctx.clearRect(0, 0, w, h);
    const accentRgb = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "200, 255, 0";

    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${accentRgb}, 0.55)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - dist / 130) * 0.16})`;
          ctx.stroke();
        }
      }

      const md = Math.hypot(a.x - mx, a.y - my);
      if (md < 160) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mx, my);
        ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - md / 160) * 0.3})`;
        ctx.stroke();
      }
    }
    requestAnimationFrame(drawBg);
  }
  drawBg();
})();
