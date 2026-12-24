(function () {
  const data = window.portfolioData;
  if (!data) return;
  const $ = (id) => document.getElementById(id);
  const p = data.profile;

  // ---------- Live Palette State ----------
  const palettes = {
    aura: {
      hex: "#a78bfa",
      hex2: "#38bdf8",
      rgb: "167, 139, 250",
      tHex: 0xa78bfa,
      sHex: 0x38bdf8,
      gA: [0.18, 0.08, 0.36],
      gB: [0.05, 0.24, 0.42],
    },
    noir: {
      hex: "#34d399",
      hex2: "#22d3ee",
      rgb: "52, 211, 153",
      tHex: 0x34d399,
      sHex: 0x22d3ee,
      gA: [0.04, 0.24, 0.17],
      gB: [0.05, 0.21, 0.28],
    },
    crimson: {
      hex: "#f472b6",
      hex2: "#fb923c",
      rgb: "244, 114, 182",
      tHex: 0xf472b6,
      sHex: 0xfb923c,
      gA: [0.30, 0.08, 0.22],
      gB: [0.32, 0.14, 0.06],
    },
    abyss: {
      hex: "#2dd4bf",
      hex2: "#60a5fa",
      rgb: "45, 212, 191",
      tHex: 0x2dd4bf,
      sHex: 0x60a5fa,
      gA: [0.04, 0.24, 0.26],
      gB: [0.07, 0.18, 0.38],
    },
  };
  let curPalette = palettes.aura;
  let glUpdatePalette = null;

  function applyPalette(name) {
    const pal = palettes[name] || palettes.aura;
    curPalette = pal;
    document.documentElement.setAttribute("data-palette", name);
    localStorage.setItem("portfolio-palette", name);
    document.querySelectorAll(".pal-btn").forEach((b) => b.classList.toggle("active", b.dataset.palette === name));
    if (typeof glUpdatePalette === "function") glUpdatePalette(pal);
    if (typeof activeRadarCat === "string") drawRadar(activeRadarCat);
  }
  document.querySelectorAll(".pal-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      applyPalette(btn.dataset.palette);
      showToast(`THEME → ${btn.dataset.palette.toUpperCase()}`);
    })
  );

  // ---------- Toast & FX Particle Burst ----------
  let toastTimer;
  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  const fxCanvas = $("fx-canvas");
  const fx = fxCanvas.getContext("2d");
  const bursts = [];
  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  resizeFx();
  window.addEventListener("resize", resizeFx);

  function spawnBurst(x, y, color, count = 24) {
    const col = color || curPalette.hex;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 2.5 + Math.random() * 6;
      bursts.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, color: col, size: 2 + Math.random() * 3 });
    }
  }
  window.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input, textarea")) return;
    spawnBurst(e.clientX, e.clientY, curPalette.hex, 10);
  });

  function drawFx() {
    fx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx; b.y += b.vy; b.vy += 0.08; b.life -= 0.025;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      fx.globalAlpha = b.life;
      fx.fillStyle = b.color;
      fx.beginPath();
      fx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
      fx.fill();
    }
    fx.globalAlpha = 1;
    requestAnimationFrame(drawFx);
  }
  drawFx();

  // ---------- Populate Profile & Hero ----------
  document.title = `${p.name} // 3D Interactive World`;
  $("nav-logo").innerHTML = `${p.initials}<span>//</span>`;
  $("hero-availability").textContent = p.availability.toUpperCase();
  $("hero-greeting").textContent = p.greeting.toUpperCase();
  const nameParts = p.name.trim().split(/\s+/);
  $("hero-name-top").textContent = (nameParts[0] || "YOUR").toUpperCase();
  $("hero-name-bottom").textContent = (nameParts.slice(1).join(" ") || "NAME").toUpperCase();
  $("hero-role").textContent = p.role;
  $("hero-tagline").textContent = p.tagline;

  setInterval(() => {
    $("live-clock").textContent = new Date().toLocaleTimeString([], { hour12: false });
  }, 1000);
  $("live-clock").textContent = new Date().toLocaleTimeString([], { hour12: false });

  function renderSocials(id) {
    $(id).innerHTML = data.socials
      .map((s) => `<a class="social-chip" href="${s.url}" target="${s.url.startsWith("mailto:") ? "_self" : "_blank"}" rel="noopener">${s.label} ↗</a>`)
      .join("");
  }
  renderSocials("hero-socials");
  renderSocials("contact-socials");

  // ---------- 02. ABOUT: Draggable Foil ID Pass + Word-Scrub Bio ----------
  $("id-year").textContent = new Date().getFullYear();
  $("id-name").textContent = p.name.toUpperCase();
  $("id-role").textContent = p.role.toUpperCase();
  $("id-loc").textContent = p.location.toUpperCase();
  if (p.avatarImage) $("hero-avatar").innerHTML = `<img src="${p.avatarImage}" alt="${p.name}" />`;
  else $("hero-avatar").textContent = p.initials;

  const pass = $("id-pass");
  let dragging = false, sx = 0, sy = 0, dx = 0, dy = 0;
  pass.addEventListener("pointerdown", (e) => {
    dragging = true;
    sx = e.clientX - dx; sy = e.clientY - dy;
    pass.setPointerCapture(e.pointerId);
    pass.style.transition = "none";
  });
  pass.addEventListener("pointermove", (e) => {
    const r = pass.getBoundingClientRect();
    pass.style.setProperty("--fx", `${((e.clientX - r.left) / r.width) * 100}%`);
    pass.style.setProperty("--fy", `${((e.clientY - r.top) / r.height) * 100}%`);
    if (dragging) {
      dx = e.clientX - sx; dy = e.clientY - sy;
      pass.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.06}deg) scale(1.03)`;
    } else {
      const rx = -((e.clientY - r.top) / r.height - 0.5) * 20;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 20;
      pass.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  });
  pass.addEventListener("pointerup", () => {
    dragging = false; dx = 0; dy = 0;
    pass.style.transition = "transform 0.55s cubic-bezier(0.22,1,0.36,1)";
    pass.style.transform = "";
  });
  pass.addEventListener("pointerleave", () => {
    if (!dragging) {
      pass.style.transition = "transform 0.4s ease";
      pass.style.transform = "";
    }
  });

  // Word-by-word scroll-scrubbed bio
  $("scrub-bio").innerHTML = data.about.paragraphs
    .map((para) => `<p>${para.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ")}</p>`)
    .join("");
  const bioWords = Array.from(document.querySelectorAll("#scrub-bio .w"));

  $("flip-facts").innerHTML = data.about.quickFacts
    .map(
      (f) => `
      <div class="flip-card" data-cursor="FLIP">
        <div class="flip-inner">
          <div class="flip-f"><span class="mono">${f.label.toUpperCase()}</span><strong>Click to reveal ↻</strong></div>
          <div class="flip-b">${f.value}</div>
        </div>
      </div>`
    )
    .join("");
  document.querySelectorAll(".flip-card").forEach((c) => c.addEventListener("click", () => c.classList.toggle("flipped")));

  $("stats-grid").innerHTML = data.about.stats
    .map((s) => `<div class="stat-tile"><strong>${s.value}</strong><span>${s.label}</span></div>`)
    .join("");

  // ---------- 03. SKILLS: Dual Velocity Ribbons + Radar Canvas ----------
  const allSkills = data.skills.flatMap((g) =>
    g.items.map((name, i) => ({ name, category: g.category, level: 96 - ((i * 6 + g.category.length) % 24) }))
  );
  const rib1Items = allSkills.map((s) => `<span>${s.name}</span><span>✦</span>`).join("");
  $("ribbon-1").innerHTML = rib1Items + rib1Items + rib1Items;
  const rib2Items = data.skills.map((g) => `<span>${g.category}</span><span>//</span>`).join("");
  $("ribbon-2").innerHTML = rib2Items + rib2Items + rib2Items + rib2Items;

  const radarCanvas = $("radar-canvas");
  const rctx = radarCanvas.getContext("2d");
  const radarGroups = data.skills.slice(0, 6);
  let activeRadarCat = radarGroups[0]?.category || "";

  function drawRadar(highlightCat) {
    activeRadarCat = highlightCat;
    const cw = radarCanvas.width, ch = radarCanvas.height;
    const cx = cw / 2, cy = ch / 2, R = 82;
    rctx.clearRect(0, 0, cw, ch);
    const n = radarGroups.length;

    // Rings
    for (let ring = 1; ring <= 4; ring++) {
      rctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const a = (Math.PI * 2 * i) / n - Math.PI / 2;
        const r = (R * ring) / 4;
        i === 0 ? rctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : rctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      rctx.strokeStyle = "rgba(255,255,255,0.12)";
      rctx.stroke();
    }

    // Polygon
    rctx.beginPath();
    radarGroups.forEach((g, i) => {
      const a = (Math.PI * 2 * i) / n - Math.PI / 2;
      const val = g.category === highlightCat ? 0.96 : 0.72 + ((i * 11) % 18) / 100;
      const px = cx + Math.cos(a) * R * val;
      const py = cy + Math.sin(a) * R * val;
      i === 0 ? rctx.moveTo(px, py) : rctx.lineTo(px, py);
    });
    rctx.closePath();
    rctx.fillStyle = `rgba(${curPalette.rgb}, 0.24)`;
    rctx.fill();
    rctx.strokeStyle = curPalette.hex;
    rctx.lineWidth = 2;
    rctx.stroke();

    // Labels
    rctx.font = "600 10px JetBrains Mono, monospace";
    rctx.textAlign = "center";
    radarGroups.forEach((g, i) => {
      const a = (Math.PI * 2 * i) / n - Math.PI / 2;
      const lx = cx + Math.cos(a) * (R + 24);
      const ly = cy + Math.sin(a) * (R + 18);
      rctx.fillStyle = g.category === highlightCat ? curPalette.hex : "rgba(255,255,255,0.65)";
      rctx.fillText(g.category.split(" ")[0].toUpperCase(), lx, ly);
    });
  }

  $("node-matrix").innerHTML = allSkills
    .map((s, i) => `<button class="skill-node" data-si="${i}" data-cursor="VIEW">${s.name}</button>`)
    .join("");

  function selectSkill(i) {
    const s = allSkills[i];
    document.querySelectorAll(".skill-node").forEach((n, idx) => n.classList.toggle("active", idx === i));
    $("insp-name").textContent = s.name;
    $("insp-cat").textContent = s.category.toUpperCase();
    $("insp-pct").textContent = `${s.level}%`;
    $("insp-bar").style.width = `${s.level}%`;
    drawRadar(s.category);
  }
  document.querySelectorAll(".skill-node").forEach((btn) => {
    const idx = Number(btn.dataset.si);
    btn.addEventListener("mouseenter", () => selectSkill(idx));
    btn.addEventListener("click", () => selectSkill(idx));
  });
  if (allSkills.length) selectSkill(0);

  // ---------- 04. PROJECTS: Pinned Horizontal Scroll Cinema ----------
  const cats = ["All", ...new Set(data.projects.map((pr) => pr.category))];
  let activeCat = "All";

  function renderProjectFilters() {
    $("project-filters").innerHTML = cats
      .map((c) => `<button class="pill-btn mono ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`)
      .join("");
    $("project-filters").querySelectorAll(".pill-btn").forEach((b) =>
      b.addEventListener("click", () => {
        activeCat = b.dataset.cat;
        renderProjectFilters();
        renderHorizontalProjects();
      })
    );
  }

  function renderHorizontalProjects() {
    const list = activeCat === "All" ? data.projects : data.projects.filter((pr) => pr.category === activeCat);
    $("hscroll-rail").innerHTML = list
      .map((pr, idx) => {
        const realIdx = data.projects.indexOf(pr);
        return `
        <article class="cinema-card glass" data-cursor="OPEN">
          <div class="cinema-banner" style="background:${pr.gradient}">
            <span class="cinema-num">0${idx + 1}</span>
            <span class="mono" style="font-size:0.7rem;color:rgba(255,255,255,0.85)">${pr.category.toUpperCase()}</span>
            <h3>${pr.title}</h3>
          </div>
          <div class="cinema-body">
            <p>${pr.shortDescription}</p>
            <div class="tag-row">${pr.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
            <div class="cinema-foot">
              <div class="cinema-links">
                <a href="${pr.liveUrl || "#"}" target="_blank" rel="noopener">Live ↗</a>
                <a href="${pr.repoUrl || "#"}" target="_blank" rel="noopener">Code</a>
              </div>
              <button class="pill-btn mono" data-open="${realIdx}">Case Study →</button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    $("hscroll-rail").querySelectorAll("[data-open]").forEach((b) =>
      b.addEventListener("click", () => openDrawer(Number(b.dataset.open)))
    );
    $("hscroll-counter").textContent = `01 / 0${list.length}`;
    bindCursorHover();
  }
  renderProjectFilters();
  renderHorizontalProjects();

  // Case Study Drawer
  const drawer = $("project-drawer");
  function openDrawer(idx) {
    const pr = data.projects[idx];
    if (!pr) return;
    $("drawer-banner").style.background = pr.gradient;
    $("drawer-banner").textContent = pr.title;
    $("drawer-cat").textContent = `// ${pr.category.toUpperCase()}`;
    $("drawer-title").textContent = pr.title;
    $("drawer-desc").textContent = pr.shortDescription;
    $("drawer-highlights").innerHTML = pr.highlights.map((h) => `<li>${h}</li>`).join("");
    $("drawer-tags").innerHTML = pr.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    $("drawer-links").innerHTML = `
      <a class="btn-primary" href="${pr.liveUrl || "#"}" target="_blank" rel="noopener">Live Demo ↗</a>
      <a class="btn-glass" href="${pr.repoUrl || "#"}" target="_blank" rel="noopener">Source Code</a>
    `;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }
  $("drawer-close").addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (e) => { if (e.target === drawer) closeDrawer(); });

  // ---------- 05. JOURNEY: SVG Spine + Accordion ----------
  let activeTab = "experience";
  function renderJourney() {
    const list = data[activeTab] || [];
    $("journey-list").innerHTML = list
      .map(
        (it, i) => `
        <div class="glass t-card ${i === 0 ? "open" : ""}" data-cursor="TOGGLE">
          <div class="t-head">
            <div>
              <span class="mono accent" style="font-size:0.74rem">${it.period}</span>
              <h3>${it.role}</h3>
              <span class="muted" style="font-size:0.86rem">${it.organization}</span>
            </div>
            <span class="mono accent toggle-sym">${i === 0 ? "−" : "+"}</span>
          </div>
          <div class="t-extra">
            <p>${it.description}</p>
            ${it.bullets ? `<ul>${it.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
          </div>
        </div>`
      )
      .join("");
    $("journey-list").querySelectorAll(".t-card").forEach((card) =>
      card.addEventListener("click", () => {
        const open = card.classList.toggle("open");
        card.querySelector(".toggle-sym").textContent = open ? "−" : "+";
      })
    );
  }
  document.querySelectorAll(".tab-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.tab;
      renderJourney();
    })
  );
  renderJourney();

  // SVG Spine setup
  const spinePath = $("spine-progress");
  const spineLen = spinePath.getTotalLength ? spinePath.getTotalLength() : 600;
  spinePath.style.strokeDasharray = `${spineLen}`;
  spinePath.style.strokeDashoffset = `${spineLen}`;

  // ---------- 06. SIGNALS: 3D Fling Testimonial Stack ----------
  let qIdx = 0;
  function renderStack() {
    const tList = data.testimonials;
    $("testimonial-stack").innerHTML = tList
      .map((t, i) => {
        const off = (i - qIdx + tList.length) % tList.length;
        const rot = off === 0 ? 0 : off * 4;
        const tx = off * 14;
        const ty = off * 10;
        const sc = 1 - off * 0.05;
        return `
        <div class="glass stack-card" style="z-index:${tList.length - off}; transform: translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc}); opacity:${off > 2 ? 0 : 1 - off * 0.18}">
          <p>"${t.quote}"</p>
          <div>
            <strong>${t.author}</strong>
            <div class="muted" style="font-size:0.82rem">${t.role}</div>
          </div>
        </div>`;
      })
      .join("");
    $("deck-count").textContent = `${qIdx + 1} / ${tList.length}`;
  }
  renderStack();
  let deckBusy = false;
  function flingDeck(dir) {
    if (deckBusy) return;
    const stack = $("testimonial-stack");
    const topCard = stack.querySelector(".stack-card");
    if (!topCard) {
      qIdx = (qIdx + dir + data.testimonials.length) % data.testimonials.length;
      renderStack();
      return;
    }
    deckBusy = true;
    topCard.style.transition = "transform 0.52s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.44s ease";
    topCard.style.transform = `perspective(1000px) translate3d(0px, ${-dir * 95}%, 40px) rotateX(${dir * 42}deg) scale(0.92)`;
    topCard.style.opacity = "0";
    setTimeout(() => {
      qIdx = (qIdx + dir + data.testimonials.length) % data.testimonials.length;
      renderStack();
      const newTop = stack.querySelector(".stack-card");
      if (newTop) {
        newTop.style.transition = "none";
        newTop.style.transform = `perspective(1000px) translate3d(0px, ${dir * 28}px, -40px) rotateX(${-dir * 16}deg) scale(0.95)`;
        newTop.style.opacity = "0.35";
        requestAnimationFrame(() => {
          newTop.style.transition = "transform 0.48s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.42s ease";
          newTop.style.transform = "translate3d(0px, 0px, 0px) rotateX(0deg) scale(1)";
          newTop.style.opacity = "1";
        });
      }
      setTimeout(() => { deckBusy = false; }, 500);
    }, 360);
  }
  function nextQuote() { flingDeck(1); }
  function prevQuote() { flingDeck(-1); }
  $("testimonial-stack").addEventListener("click", nextQuote);
  $("deck-next").addEventListener("click", nextQuote);
  $("deck-prev").addEventListener("click", prevQuote);

  const certsEl = $("certs-list");
  certsEl.innerHTML = data.certifications
    .map((c) => {
      const preview = c.file
        ? `<a href="${c.file}" target="_blank" rel="noopener" class="cert-thumb-wrap" style="display:block;width:100%;height:165px;overflow:hidden;border-radius:10px;margin-bottom:12px"><img src="${c.file}" alt="${c.title}" class="cert-thumb" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block" /></a>`
        : `<div class="cert-thumb-wrap cert-thumb-empty" style="display:flex;align-items:center;justify-content:center;width:100%;height:165px;border-radius:10px;margin-bottom:12px"><span class="mono accent" style="font-size:0.72rem;opacity:0.75">CERTIFICATE</span></div>`;
      const actions = c.file
        ? `<div class="cert-actions"><a class="mono accent" href="${c.file}" target="_blank" rel="noopener">View ↗</a><a class="mono" style="color:var(--muted)" href="${c.file}" download>Download ↓</a></div>`
        : "";
      return `<div class="glass mini-card cert-card" style="flex:0 0 320px;min-width:320px">${preview}<span class="mono accent" style="font-size:0.7rem">${c.date}</span><h4>${c.title}</h4><p>${c.issuer}</p>${actions}</div>`;
    })
    .join("");

  // Scroll-pinned horizontal translation (mirrors Section 04 Horizontal Showcase)
  const certsTrack = $("certs-track");
  const certsFill = $("certs-fill");
  const certsCounter = $("certs-counter");
  const totalCerts = data.certifications.length;
  function updateCertsScroll() {
    if (!certsTrack) return;
    const rect = certsTrack.getBoundingClientRect();
    const scrollable = Math.max(1, certsTrack.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
    const maxShift = Math.max(0, certsEl.scrollWidth - certsEl.parentElement.clientWidth);
    certsEl.style.transform = `translate3d(${-progress * maxShift}px, 0, 0)`;
    if (certsFill) certsFill.style.width = `${progress * 100}%`;
    if (certsCounter) {
      const idx = Math.min(totalCerts, Math.floor(progress * totalCerts) + 1);
      certsCounter.textContent = `${String(idx).padStart(2, "0")} / ${String(totalCerts).padStart(2, "0")}`;
    }
  }
  window.addEventListener("scroll", updateCertsScroll, { passive: true });
  window.addEventListener("resize", updateCertsScroll);
  updateCertsScroll();

  $("writing-list").innerHTML = data.writing
    .map((w) => `<a class="glass mini-card" href="${w.url}"><span class="mono accent" style="font-size:0.7rem">${w.date} · ${w.readTime}</span><h4>${w.title} ↗</h4><p>${w.summary}</p></a>`)
    .join("");

  // ---------- 07. CONTACT ----------
  $("contact-subtitle").textContent = data.contact.subtitle;
  $("cta-email").textContent = p.email;
  $("contact-meta").innerHTML = `<div>PHONE // ${p.phone}</div><div>LOCATION // ${p.location}</div>`;
  $("copy-email-burst").addEventListener("click", (e) => {
    navigator.clipboard?.writeText(p.email);
    const r = e.currentTarget.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top + r.height / 2, curPalette.hex, 36);
    showToast(`COPIED: ${p.email}`);
  });
  $("contact-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const status = $("form-status");
    const btn = form.querySelector('button[type="submit"]');
    const inputs = form.querySelectorAll("input, textarea");
    const name = inputs[0]?.value?.trim() || "Portfolio Visitor";
    const email = inputs[1]?.value?.trim() || "";
    const subject = inputs[2]?.value?.trim() || "New message from portfolio";
    const message = inputs[3]?.value?.trim() || "";

    const fd = new FormData();
    fd.append("name", name);
    fd.append("email", email);
    fd.append("subject", subject);
    fd.append("message", message);
    fd.append("_subject", `Portfolio Message: ${subject}`);
    fd.append("_template", "table");
    fd.append("_captcha", "false");

    if (btn) btn.disabled = true;
    status.textContent = ">> Transmitting signal to inbox...";

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${p.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false") {
        throw new Error(data.message || `HTTP ${res.status}`);
      }
      status.textContent = `>> Message sent directly to ${p.email}!`;
      const r = form.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, curPalette.hex2, 36);
      form.reset();
      showToast("Message Sent!");
    } catch (err) {
      clearTimeout(timer);
      const mailto = `mailto:${p.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      status.innerHTML = `>> Form service blocked/slow. <a href="${mailto}" style="color:var(--accent);text-decoration:underline">Open email app instead →</a>`;
      showToast("Use email app link");
    } finally {
      if (btn) btn.disabled = false;
    }
  });
  $("footer-copy").textContent = `© ${new Date().getFullYear()} ${p.name.toUpperCase()} // WORLD V3`;

  // ---------- Command Shell (Ctrl+K) ----------
  const cmdModal = $("cmd-modal");
  const cmdLog = $("cmd-log");
  const cmdInput = $("cmd-input");

  function logCmd(txt, cls = "") {
    const d = document.createElement("div");
    d.className = cls; d.textContent = txt;
    cmdLog.appendChild(d); cmdLog.scrollTop = cmdLog.scrollHeight;
  }
  logCmd(`Shell ready. Type "help" to navigate the world.`, "accent");

  const shellCmds = {
    help: () => "about | skills | projects | journey | signals | contact | email | clear",
    about: () => { location.hash = "#about"; closeCmd(); return "→ Identity Lab"; },
    skills: () => { location.hash = "#skills"; closeCmd(); return "→ Arsenal & Radar"; },
    projects: () => { location.hash = "#projects"; closeCmd(); return "→ Horizontal Showcase"; },
    journey: () => { location.hash = "#journey"; closeCmd(); return "→ Timeline"; },
    signals: () => { location.hash = "#signals"; closeCmd(); return "→ Signals Deck"; },
    contact: () => { location.hash = "#contact"; closeCmd(); return "→ Contact Portal"; },
    email: () => { navigator.clipboard?.writeText(p.email); showToast(`Copied ${p.email}`); return `Copied ${p.email}`; },
    clear: () => { cmdLog.innerHTML = ""; return null; },
  };

  function openCmd() {
    cmdModal.classList.add("open");
    cmdModal.setAttribute("aria-hidden", "false");
    setTimeout(() => cmdInput.focus(), 40);
  }
  function closeCmd() {
    cmdModal.classList.remove("open");
    cmdModal.setAttribute("aria-hidden", "true");
  }
  function runCmd(raw) {
    const c = raw.trim().toLowerCase();
    if (!c) return;
    logCmd(`> ${c}`, "accent");
    const out = shellCmds[c] ? shellCmds[c]() : `Unknown command "${c}". Try "help".`;
    if (out) logCmd(out, "muted");
  }
  $("cmd-open").addEventListener("click", openCmd);
  $("open-shell-hero").addEventListener("click", openCmd);
  $("cmd-close").addEventListener("click", closeCmd);
  cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmd(); });
  $("cmd-form").addEventListener("submit", (e) => { e.preventDefault(); runCmd(cmdInput.value); cmdInput.value = ""; });
  document.querySelectorAll("[data-cmd]").forEach((b) => b.addEventListener("click", () => runCmd(b.dataset.cmd)));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdModal.classList.contains("open") ? closeCmd() : openCmd();
    }
    if (e.key === "Escape") { closeCmd(); closeDrawer(); }
  });

  // ---------- Contextual Cursor & Magnetic Buttons ----------
  const cursor = $("cursor");
  const cursorLabel = $("cursor-label");
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let cx = mx, cy = my;
  window.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });

  function bindCursorHover() {
    document.querySelectorAll("[data-cursor], a, button").forEach((el) => {
      el.onmouseenter = () => {
        cursor.classList.add("active");
        cursorLabel.textContent = el.dataset.cursor || "OPEN";
      };
      el.onmouseleave = () => cursor.classList.remove("active");
    });
  }
  bindCursorHover();

  document.querySelectorAll(".btn-magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.25;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
  });

  // ---------- Master Scroll Choreography Loop ----------
  let lastY = window.scrollY;
  let velocity = 0;
  let ribOffset = 0;
  let scrollNorm = 0;

  const railItems = document.querySelectorAll(".rail-item");
  const sections = document.querySelectorAll("[data-idx]");

  function updateScrollEffects() {
    const sy = window.scrollY;
    velocity = (sy - lastY) * 0.15 + velocity * 0.85;
    lastY = sy;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight || 1;
    scrollNorm = Math.min(1, Math.max(0, sy / maxScroll));

    // Active section telemetry
    let activeIdx = "01";
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.2) {
        activeIdx = sec.dataset.idx;
      }
    });
    $("hud-telemetry").textContent = `${String(Math.round(scrollNorm * 100)).padStart(2, "0")}% · ${activeIdx}`;
    railItems.forEach((ri, i) => ri.classList.toggle("active", `0${i + 1}` === activeIdx));

    // 01 HERO Blast-Door Scroll Zoom
    const hero = $("hero");
    const hRect = hero.getBoundingClientRect();
    const hProg = Math.min(1, Math.max(0, -hRect.top / (hero.offsetHeight - window.innerHeight || 1)));
    const doorTop = document.querySelector(".door-top");
    const doorBot = document.querySelector(".door-bottom");
    if (window.innerWidth > 960) {
      doorTop.style.transform = `translateX(${-hProg * 28}vw) scale(${1 + hProg * 0.25})`;
      doorBot.style.transform = `translateX(${hProg * 28}vw) scale(${1 + hProg * 0.25})`;
      doorTop.style.opacity = `${1 - hProg * 1.1}`;
      doorBot.style.opacity = `${1 - hProg * 1.1}`;
    } else {
      doorTop.style.transform = ""; doorBot.style.transform = "";
      doorTop.style.opacity = "1"; doorBot.style.opacity = "1";
    }

    // 02 ABOUT Word-Scrub Highlight
    const aboutRect = $("about").getBoundingClientRect();
    const aProg = Math.min(1, Math.max(0, (window.innerHeight * 0.78 - aboutRect.top) / (aboutRect.height * 0.75)));
    const litCount = Math.floor(aProg * bioWords.length);
    bioWords.forEach((w, i) => {
      w.classList.toggle("lit", i <= litCount);
      w.classList.toggle("typing-caret", i === litCount && aProg > 0 && litCount < bioWords.length - 1);
    });

    // 03 SKILLS Dual Velocity Marquees
    ribOffset += 0.65 + velocity * 0.38;
    const r1 = $("ribbon-1");
    const r2 = $("ribbon-2");
    const wrap1 = r1.scrollWidth / 3 || 1000;
    const wrap2 = r2.scrollWidth / 4 || 1000;
    r1.style.transform = `translateX(${-((ribOffset % wrap1) + wrap1) % wrap1}px)`;
    r2.style.transform = `translateX(${-wrap2 + (((ribOffset * 0.85) % wrap2) + wrap2) % wrap2}px)`;

    // 04 PROJECTS Pinned Horizontal Scroll
    if (window.innerWidth > 960) {
      const hs = $("projects");
      const hsRect = hs.getBoundingClientRect();
      const total = hs.offsetHeight - window.innerHeight || 1;
      const pProg = Math.min(1, Math.max(0, -hsRect.top / total));
      const rail = $("hscroll-rail");
      const maxShift = Math.max(0, rail.scrollWidth - window.innerWidth + window.innerWidth * 0.1);
      rail.style.transform = `translateX(${-pProg * maxShift}px)`;
      $("hscroll-fill").style.width = `${pProg * 100}%`;
      const cardsCount = rail.children.length || 1;
      const curCard = Math.min(cardsCount, Math.floor(pProg * cardsCount) + 1);
      $("hscroll-counter").textContent = `0${curCard} / 0${cardsCount}`;
    }

    // 05 JOURNEY Scroll-Drawn SVG Spine
    const sp = $("spine-wrap").getBoundingClientRect();
    const sProg = Math.min(1, Math.max(0, (window.innerHeight * 0.72 - sp.top) / (sp.height || 1)));
    spinePath.style.strokeDashoffset = `${spineLen * (1 - sProg)}`;
    const lineBottom = sp.top + sProg * (sp.height || 0);
    document.querySelectorAll(".t-card").forEach((card) => {
      const cr = card.getBoundingClientRect();
      const dotY = cr.top + cr.height / 2;
      card.classList.toggle("dot-filled", lineBottom >= dotY);
    });

    // Smooth cursor follow
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;
    cursor.style.left = `${cx}px`;
    cursor.style.top = `${cy}px`;

    requestAnimationFrame(updateScrollEffects);
  }
  updateScrollEffects();

  // ---------- 3D WebGL GLSL Aurora Shader + Terrain Wave + Warp Stars ----------
  if (typeof THREE !== "undefined") {
    const canvas = $("bg-gl");
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 1.4, 7.5);

    // 1. Custom GLSL Liquid Mesh Gradient Backdrop
    const bgUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uColA: { value: new THREE.Color(...curPalette.gA) },
      uColB: { value: new THREE.Color(...curPalette.gB) },
    };
    const bgGeo = new THREE.PlaneGeometry(120, 80);
    const bgMat = new THREE.ShaderMaterial({
      uniforms: bgUniforms,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uScroll;
        uniform vec2 uMouse;
        uniform vec3 uColA;
        uniform vec3 uColB;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          float t = uTime * 0.28 + uScroll * 4.2;
          vec2 p = uv * 2.4 - 1.2;
          p.x += (uMouse.x - 0.5) * 0.55;
          p.y += (uMouse.y - 0.5) * 0.4;

          float wave1 = sin(p.x * 2.6 + t) * cos(p.y * 2.2 - t * 0.8);
          float wave2 = sin(length(p) * 3.8 - t * 1.15);
          float blend = smoothstep(-1.0, 1.0, wave1 * 0.6 + wave2 * 0.5);

          vec3 cDark = vec3(0.018, 0.018, 0.04);
          vec3 cA = mix(uColA, uColB, sin(uScroll * 3.14159) * 0.5 + 0.5);
          vec3 cB = mix(uColB, uColA, cos(uScroll * 5.0) * 0.5 + 0.5);

          vec3 col = mix(cDark, cA, blend * 0.65);
          float glow = pow(max(0.0, 1.0 - length(uv - vec2(uMouse.x, 1.0 - uMouse.y)) * 1.6), 2.5);
          col += cB * glow * 0.26;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const bgPlane = new THREE.Mesh(bgGeo, bgMat);
    bgPlane.position.set(0, 0, -14);
    scene.add(bgPlane);

    // 2. Undulating Cyberpunk Wireframe Terrain Horizon
    const terrGeo = new THREE.PlaneGeometry(36, 28, 48, 36);
    terrGeo.rotateX(-Math.PI / 2);
    const terrMat = new THREE.MeshBasicMaterial({
      color: curPalette.tHex,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const terrain = new THREE.Mesh(terrGeo, terrMat);
    terrain.position.set(0, -2.8, -4);
    scene.add(terrain);
    const basePos = terrGeo.attributes.position.array.slice();

    // 3. Velocity-Reactive Depth Starfield
    const starCount = 1200;
    const starArr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starArr[i * 3] = (Math.random() - 0.5) * 30;
      starArr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      starArr[i * 3 + 2] = (Math.random() - 0.5) * 26;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starArr, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.045, transparent: true, opacity: 0.65 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 4. Floating Geometric Shards
    const shards = [];
    const shardGeo = new THREE.OctahedronGeometry(0.45, 0);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(
        shardGeo,
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? curPalette.tHex : curPalette.sHex, wireframe: true, transparent: true, opacity: 0.4 })
      );
      m.position.set((Math.random() - 0.5) * 14, (Math.random() - 0.3) * 7, -1 - Math.random() * 6);
      scene.add(m);
      shards.push({ m, even: i % 2 === 0, speed: 0.3 + Math.random() * 0.5, phase: Math.random() * 6 });
    }

    glUpdatePalette = (pal) => {
      bgUniforms.uColA.value.setRGB(...pal.gA);
      bgUniforms.uColB.value.setRGB(...pal.gB);
      terrMat.color.setHex(pal.tHex);
      shards.forEach((s) => s.m.material.color.setHex(s.even ? pal.tHex : pal.sHex));
    };

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      bgUniforms.uRes.value.set(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    function renderGL() {
      requestAnimationFrame(renderGL);
      const t = clock.getElapsedTime();

      bgUniforms.uTime.value = t;
      bgUniforms.uScroll.value = scrollNorm;
      bgUniforms.uMouse.value.set(mx / window.innerWidth, my / window.innerHeight);

      // Animate terrain wave
      const pos = terrGeo.attributes.position.array;
      for (let i = 0; i < pos.length; i += 3) {
        const bx = basePos[i];
        const bz = basePos[i + 2];
        pos[i + 1] = Math.sin(bx * 0.42 + t * 1.1) * 0.45 + Math.cos(bz * 0.38 - t * 0.9 - scrollNorm * 6) * 0.45;
      }
      terrGeo.attributes.position.needsUpdate = true;

      // Warp stars with scroll velocity
      stars.rotation.y = t * 0.02 + scrollNorm * 0.6;
      stars.position.z = (scrollNorm * 10 + Math.abs(velocity) * 0.15) % 8;

      shards.forEach((s) => {
        s.m.rotation.x = t * s.speed + s.phase;
        s.m.rotation.y = t * s.speed * 1.3;
        s.m.position.y += Math.sin(t + s.phase) * 0.004;
      });

      // Camera mouse sway + gentle scroll dive
      const nx = (mx / window.innerWidth - 0.5) * 2;
      const ny = (my / window.innerHeight - 0.5) * 2;
      camera.position.x += (nx * 0.85 - camera.position.x) * 0.04;
      camera.position.y += (1.3 - ny * 0.45 - camera.position.y) * 0.04;
      camera.lookAt(0, -0.3, -4);

      renderer.render(scene, camera);
    }
    renderGL();
  }

  // Restore saved palette on load
  const savedPal = localStorage.getItem("portfolio-palette") || "aura";
  applyPalette(savedPal);
})();
