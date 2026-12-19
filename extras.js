(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const smooth = reduced ? "auto" : "smooth";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const make = (tag, cls, html) => { const el = document.createElement(tag); if (cls) el.className = cls; if (html) el.innerHTML = html; return el; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const icon = (n) => `image/icons/${n}.png`;

  /* ================== DATA (GANTI DI SINI) ================== */
  // Foto di bagian paling atas (Hi! I am ...): PNG tanpa background, tampil melayang tanpa bingkai
  const heroPhoto = { src: "image/foto-about.png", alt: "Foto Syafiq Rasyad" };

  // Tombol CV di About Me. href = nama file PDF di folder yang sama dengan index.html; kosong = tombol disembunyikan.
  const aboutCV = { href: "Cv Rasyad new.pdf", label: "Download CV" };

  // Chip di About Me (icon = nama file di image/icons/ tanpa .png)
  const aboutTags = [
    { icon: "joystick", text: "likes playing games" },
    { icon: "music-note", text: "likes listening to music" },
    { icon: "book", text: "likes reading books" }
  ];

  const education = [
    { logo: "image/logo-bsi.png", school: "Universitas Bina Sarana Informatika", major: "Informatika", level: "student", period: "2025-Sekarang", now: true },
    { logo: "image/logo-sma14.png", school: "SMA Negeri 14 Bekasi", major: "high school student", level: "Senior High School", period: "2022-2025" }
  ];

  // Preview di card project (key = data-project di HTML)
  const projectShots = {
    p1: "image/preview-keuangan.jpg",
    p2: "image/preview-bimba.jpg",
    p3: "image/preview-flappy-cat.jpg"
  };
  const shotByTitle = { "Financial Recording Program": "p1", "Bimba Rainbow Kids Website": "p2", "Flappy Cat": "p3" };

  // img: path gambar sertifikat. Kosong = placeholder.
  const certificates = [
    { title: "The Art of Digital Design Workshop", issuer: "HIMAIF UBSI", date: "Dec 2026", img: "image/certificates/uiux-digital-design-workshop.jpg" },
    { title: "Flutter Experience Seminar", issuer: "HIMAIF UBSI", date: "Aug 2026", img: "image/certificates/flutter-experience-seminar.jpg" },
    { title: "Machine Learning Workshop", issuer: "Universitas Bina Sarana Informatika", date: "Jul 2026", img: "image/certificates/machine-learning-workshop.jpg" },
    { title: "Study Visit to BRIN", issuer: "Universitas Bina Sarana Informatika", date: "Jun 2026", img: "image/certificates/brin-study-visit.jpg" },
    { title: "Digital Transformation & Digital Competency Seminar", issuer: "Universitas Bina Sarana Informatika", date: "Dec 2025", img: "image/certificates/digital-transformation-seminar.jpg" },
    { title: "Mandatory Entrepreneur Seminar", issuer: "BSI Entrepreneur Center", date: "Oct 2025", img: "image/certificates/entrepreneur-seminar.jpg" }
  ];

  // Galeri fly-through (Memory Wall). Tiap foto = satu kartu polaroid. Urutan array = urutan muncul saat di-scroll.
  // KOORDINAT SCATTER (gampang dikustom):
  //   x, y   = posisi tengah kartu di layar desktop, dalam % (0,0 = pojok kiri atas, 50,50 = tengah). Jaga di kisaran 20-80 biar gak mepet pinggir
  //   mx, my = (opsional) posisi manual di HP / tablet tegak. Kalau dikosongkan, otomatis zigzag. Semua foto tetap tampil di HP
  //   r      = kemiringan awal (derajat)     s = ukuran relatif (1 = normal)
  //   d      = kedalaman: makin besar = makin "dekat kamera" (membesar lebih cepat & terbang lebih jauh saat fase fly-through)
  //   ar     = lebar / tinggi foto (opsional, biar gak loncat saat dimuat)     pos = bagian foto yang difokuskan
  const gallery = [
    { src: "image/memory/good-old-days.jpg",   cap: "yearbook photo",   ar: 1.072, x: 50, y: 47, r: -3, d: 0.8, s: 1.0 },
    { src: "image/memory/class-photo.jpg",     cap: "UI/UX team",     ar: 1.053, x: 37, y: 59, r: 4,  d: 1.1, s: 0.95 },
    { src: "image/memory/campus-day.jpg",      cap: "Campus Day",      ar: 1.025, x: 63, y: 58, r: -4, d: 1.0, s: 0.95 },
    { src: "image/memory/hanging-out.jpg",     cap: "Full Team",     ar: 1.333, x: 44, y: 31, r: 5,  d: 1.2, s: 0.9 },
    { src: "image/memory/selfie-time.jpg",     cap: "Peeps",     ar: 1.333, x: 29, y: 44, r: -5, d: 1.3, s: 0.9 },
    { src: "image/memory/campus-trip.jpg",     cap: "Batik Day",     ar: 1.244, x: 71, y: 42, r: 4,  d: 1.1, s: 0.95 },
    { src: "image/memory/pkm.jpg",             cap: "PKM",             ar: 1.404, x: 56, y: 69, r: -3, d: 0.9, s: 0.9 },
    { src: "image/memory/campus-squad.jpg",    cap: "15.3A.05",    ar: 2.165, x: 31, y: 73, r: -4, d: 1.4, s: 0.9 },
    { src: "image/memory/ubsi-vibes.jpg",      cap: "Library",      ar: 1.919, x: 67, y: 25, r: 5,  d: 1.3, s: 0.9 },
    { src: "image/memory/sma-class.jpg",       cap: "Teacher's Day",       ar: 1.815, x: 73, y: 72, r: 3,  d: 1.5, s: 0.85 },
    { src: "image/memory/semot.jpg",           cap: "Semot",           ar: 1.786, x: 24, y: 27, r: -4, d: 1.2, s: 0.85 },
    { src: "image/memory/campus-day-crew.jpg", cap: "K3", ar: 0.88,  x: 78, y: 56, r: 4,  d: 1.0, s: 0.8, pos: "center 30%" }
  ];
  /* ========================================================== */

  /* ---------- Bersih-bersih ---------- */
  $("#section-whatdo")?.remove();                       // What I Do dihapus
  const bioEl = $(".hero-bio");                         // penjelasan diri dipindah ke About Me
  const bio = bioEl ? bioEl.textContent.replace(/\s+/g, " ").trim() : "";
  bioEl?.remove();

/* ---------- 0. Typing text: statis + icon PNG ---------- */
  const typingRoles = [{ text: "Web Developer", icon: "hacker" }];
  const oldTyping = $("#typingText");
  if (oldTyping) {
    const ico = make("img", "typing-ico");
    ico.alt = "";
    ico.src = icon(typingRoles[0].icon);
    const txt = make("span", "typing-text");
    txt.textContent = typingRoles[0].text;
    oldTyping.parentElement.prepend(ico);
    oldTyping.replaceWith(txt);
  }

  /* ---------- 1. Hero: foto PNG melayang ---------- */
  const card = $(".photo-card");
  const firstImg = card && $("img", card);
  if (firstImg) {
    card.classList.add("cutout");
    firstImg.alt = heroPhoto.alt;
    firstImg.removeAttribute("width"); firstImg.removeAttribute("height");
    firstImg.onerror = () => { firstImg.onerror = null; card.classList.remove("cutout"); firstImg.src = "SYAD.jpeg"; };   // PNG belum ada -> pakai foto card
    firstImg.src = heroPhoto.src;
  }

  /* ---------- 2. About Me ---------- */
  const about = make("section", "about reveal",
    `<div class="about-grid">
       <div class="about-head"><h2 class="about-title"><span>ABOUT</span><span>ME</span></h2></div>
       <div class="about-body">
         ${bio ? `<p class="about-text">${esc(bio)}</p>` : ""}
         <div class="about-tags">${aboutTags.map((t) => `<span class="about-tag"><img src="${icon(t.icon)}" alt="">${esc(t.text)}</span>`).join("")}</div>
         ${aboutCV.href ? `<a class="btn btn-dark about-cv" href="${esc(aboutCV.href)}" download>${esc(aboutCV.label)} <span aria-hidden="true">↓</span></a>` : ""}
       </div>
     </div>`);
  about.id = "section-about";
  const narrow = $(".narrow");
  narrow.before(about);

  /* ---------- 3. Education ---------- */
  const edu = make("section", "edu-section", `<h2 class="section-label reveal">✦ Education</h2>`);
  edu.id = "section-education";
  const eduList = make("div", "edu-list");
  education.forEach((e, i) => {
    const chips = [e.period && `<span class="edu-chip${e.now ? " now" : ""}">${esc(e.period)}</span>`, e.level && `<span class="edu-chip">${esc(e.level)}</span>`].filter(Boolean).join("");
    const c = make("div", "edu-card reveal",
      `<span class="edu-logo"><img src="${esc(e.logo)}" alt="Logo ${esc(e.school)}"></span>
       <div class="edu-body"><h3>${esc(e.school)}</h3>${e.major ? `<p>${esc(e.major)}</p>` : ""}<div class="edu-meta">${chips}</div></div>`);
    c.style.setProperty("--d", i * 90 + "ms");
    eduList.append(c);
  });
  edu.append(eduList);
  ($("#section-journey") || narrow.firstElementChild).after(edu);

  /* ---------- 4. Portal + halaman Portofolio ---------- */
  const projectsSection = $("#section-projects");
  const projectCards = $$(".project-card");

  const portal = make("section", "portal",
    `<div class="portal-stage" aria-hidden="true">
       <div class="portal-title">PORTOFOLIO</div>
       <p class="portal-hint">scroll to enter ↓</p>
       <div class="portal-reveal"></div>
     </div>`);
  portal.id = "section-portal";
  const pf = make("div", "pf-page");
  const pfInner = make("div", "pf-inner");
  pf.append(pfInner);
  projectsSection.before(portal);
  portal.after(pf);

  const shotOf = (c) => c.dataset.shot || projectShots[c.dataset.project];
  const projImgs = projectCards.map(shotOf).filter(Boolean).slice(0, 3).map((s) => `<img src="${esc(s)}" alt="">`);
  while (projImgs.length < 3) projImgs.push(`<i aria-hidden="true"><img src="${icon("hacker")}" alt=""></i>`);
  const peekProj = projImgs.join("");
  const certImgs = certificates.filter((c) => c.img).slice(0, 3).map((c) => `<img src="${esc(c.img)}" alt="">`);
  while (certImgs.length < 3) certImgs.push(`<i aria-hidden="true"><img src="${icon("book")}" alt=""></i>`);
  const folderHtml = (tab, count, label, peek) =>
    `<button class="folder" type="button" data-tab="${tab}" aria-label="Buka ${label}">
       <span class="fd-back"></span><span class="fd-peek">${peek}</span>
       <span class="fd-front"><b>${count}</b><span>${label}</span><em aria-hidden="true">↗</em></span>
     </button>`;

  const intro = make("div", "pf-intro",
    `<div class="folder-row reveal">
       ${folderHtml("projects", projectCards.length, "Projects", peekProj)}
       ${folderHtml("certificates", certificates.length, "Certificates", certImgs.join(""))}
     </div>
     <div class="tab-bar reveal" id="tabBar" role="tablist" aria-label="Pilih portofolio">
       <button class="tab-btn" type="button" role="tab" data-tab="projects" aria-selected="true">&lt;/&gt; Projects</button>
       <button class="tab-btn" type="button" role="tab" data-tab="certificates" aria-selected="false"><img src="${icon("book")}" alt="">Certificates</button>
     </div>`);

  /* ---------- 5. Certificates ---------- */
  const certSection = make("section", "cert-section");
  certSection.id = "section-certificates";
  certSection.hidden = true;
  const track = make("div", "car-track");
  certificates.forEach((c) => {
    const thumb = c.img
      ? `<button class="cert-thumb" type="button" data-img="${esc(c.img)}" data-title="${esc(c.title)}" aria-label="Lihat sertifikat ${esc(c.title)}"><img src="${esc(c.img)}" alt="" loading="lazy" draggable="false"></button>`
      : `<div class="cert-thumb ph"><span><img src="${icon("book")}" alt="">Place the certificate image here</span></div>`;
    track.append(make("article", "cert-card", `${thumb}<h3>${esc(c.title)}</h3><p>${esc(c.issuer)} · ${esc(c.date)}</p>`));
  });
  const wrap = make("div", "car-wrap");
  wrap.append(track);
  certSection.append(wrap);

  /* ---------- Carousel (dipakai Projects & Certificates) ---------- */
  const carousels = [];
  function carousel(wrapEl, trackEl, label) {
    trackEl.tabIndex = 0;
    trackEl.setAttribute("role", "region");
    trackEl.setAttribute("aria-label", label);
    const mkNav = (dir, txt, aria) => {
      const b = make("button", "car-nav " + dir, txt);
      b.type = "button"; b.setAttribute("aria-label", aria);
      wrapEl.prepend(b);
      return b;
    };
    const next = mkNav("next", "→", "Berikutnya");
    const prev = mkNav("prev", "←", "Sebelumnya");
    const dots = make("div", "car-dots");
    wrapEl.after(dots);

    const items = () => [...trackEl.children].filter((c) => c.offsetParent !== null);
    const padL = () => parseFloat(getComputedStyle(trackEl).paddingLeft) || 0;
    const maxScroll = () => Math.max(0, trackEl.scrollWidth - trackEl.clientWidth);
    // titik berhenti yang benar-benar ada (card terakhir yang nempel di ujung digabung jadi satu titik)
    const stops = () => {
      const out = [];
      items().forEach((el) => {
        const x = clamp(el.offsetLeft - padL(), 0, maxScroll());
        if (!out.length || x - out[out.length - 1] > 4) out.push(x);
      });
      return out;
    };
    const index = () => {
      const s = stops();
      if (!s.length) return 0;
      let best = 0, d = Infinity;
      s.forEach((x, i) => { const k = Math.abs(x - trackEl.scrollLeft); if (k < d) { d = k; best = i; } });
      return best;
    };
    const goTo = (i, behavior) => {
      const s = stops();
      if (!s.length) return;
      trackEl.scrollTo({ left: s[clamp(i, 0, s.length - 1)], behavior: behavior || smooth });
    };

    let dotCount = -1;
    function update() {
      const s = stops();
      const max = maxScroll();
      const none = max <= 4 || s.length < 2;
      wrapEl.classList.toggle("no-scroll", none);
      dots.hidden = none;
      if (dotCount !== s.length) {
        dotCount = s.length;
        dots.innerHTML = "";
        s.forEach((_, i) => {
          const d = make("button", "car-dot");
          d.type = "button";
          d.setAttribute("aria-label", "Ke halaman " + (i + 1));
          d.addEventListener("click", () => goTo(i));
          dots.append(d);
        });
      }
      const cur = index();
      [...dots.children].forEach((d, i) => {
        d.classList.toggle("on", i === cur);
        if (i === cur) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
      prev.disabled = trackEl.scrollLeft <= 2;
      next.disabled = trackEl.scrollLeft >= max - 2;
    }

    let ticking = false;
    trackEl.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
    }, { passive: true });
    prev.addEventListener("click", () => goTo(index() - 1));
    next.addEventListener("click", () => goTo(index() + 1));
    trackEl.addEventListener("keydown", (e) => {
      if (e.target !== trackEl) return;
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index() + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index() - 1); }
      else if (e.key === "Home") { e.preventDefault(); goTo(0); }
      else if (e.key === "End") { e.preventDefault(); goTo(stops().length - 1); }
    });

    // geser pakai mouse (di HP / trackpad sudah otomatis)
    let down = false, sx = 0, sl = 0, moved = 0, suppress = false, settle = 0;
    trackEl.addEventListener("dragstart", (e) => e.preventDefault());
    trackEl.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; sx = e.clientX; sl = trackEl.scrollLeft; moved = 0;
      clearTimeout(settle);
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 6) { trackEl.classList.add("dragging"); trackEl.scrollLeft = sl - dx; }
    });
    const endDrag = () => {
      if (!down) return;
      down = false;
      if (!trackEl.classList.contains("dragging")) return;
      suppress = true;
      setTimeout(() => (suppress = false), 0);               // klik palsu setelah geser dibuang
      const delta = trackEl.scrollLeft - sl;
      const s = stops();
      let i = index();
      if (Math.abs(delta) > 40 && Math.abs(delta) < trackEl.clientWidth * 0.55) {   // sentakan kecil = pindah 1 titik
        let from = 0, d = Infinity;
        s.forEach((x, k) => { if (Math.abs(x - sl) < d) { d = Math.abs(x - sl); from = k; } });
        i = clamp(from + (delta > 0 ? 1 : -1), 0, s.length - 1);
      }
      trackEl.classList.add("settling");
      trackEl.classList.remove("dragging");
      goTo(i);
      settle = setTimeout(() => trackEl.classList.remove("settling"), 700);
    };
    addEventListener("pointerup", endDrag);
    addEventListener("pointercancel", endDrag);
    trackEl.addEventListener("click", (e) => { if (suppress) { e.stopPropagation(); e.preventDefault(); } }, true);

    const api = { update, goTo, reset: () => trackEl.scrollTo({ left: 0, behavior: "auto" }) };
    carousels.push(api);
    return api;
  }
  carousel(wrap, track, "Daftar sertifikat");
  const updateCert = () => carousels.forEach((c) => c.update());

  // Projects -> carousel juga
  const projTrack = make("div", "car-track");
  const projWrap = make("div", "car-wrap reveal");
  projWrap.append(projTrack);
  projectCards.forEach((c) => { c.classList.remove("reveal"); projTrack.append(c); });
  const emptyMsg = $(".projects-empty", projectsSection);
  if (emptyMsg) emptyMsg.before(projWrap); else projectsSection.append(projWrap);
  const projCar = carousel(projWrap, projTrack, "Daftar project");
  let sig = "";
  new MutationObserver(() => {                                // filter project berubah -> carousel mulai dari awal
    const s = projectCards.map((c) => c.classList.contains("is-hidden") ? 0 : 1).join("");
    if (s === sig) return;
    sig = s;
    requestAnimationFrame(() => { projCar.reset(); projCar.update(); });
  }).observe(projTrack, { attributes: true, attributeFilter: ["class"], subtree: true });

  pfInner.append(intro, projectsSection, certSection);

  // lightbox
  const lb = make("div", "lb", `<button type="button" aria-label="Tutup">✕</button><img alt="">`);
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  document.body.append(lb);
  const lbImg = $("img", lb);
  const closeLb = () => lb.classList.remove("open");
  track.addEventListener("click", (e) => {
    const t = e.target.closest(".cert-thumb[data-img]");
    if (!t) return;
    lbImg.src = t.dataset.img;
    lbImg.alt = t.dataset.title;
    lb.classList.add("open");
  });
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "BUTTON") closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  /* ---------- tab switch ---------- */
  const tabBtns = $$(".tab-btn");
  const folders = $$(".folder");
  function switchTab(name, scroll) {
    const showCerts = name === "certificates";
    const panel = showCerts ? certSection : projectsSection;
    projectsSection.hidden = showCerts;
    certSection.hidden = !showCerts;
    tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === name)));
    folders.forEach((f) => f.classList.toggle("is-active", f.dataset.tab === name));
    panel.classList.remove("panel-in");
    void panel.offsetWidth;
    panel.classList.add("panel-in");
    if (showCerts) track.scrollTo({ left: 0, behavior: "auto" });
    requestAnimationFrame(updateCert);
    if (scroll) $("#tabBar").scrollIntoView({ behavior: smooth, block: "start" });
  }
  tabBtns.forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab, false)));
  folders.forEach((f) => f.addEventListener("click", () => switchTab(f.dataset.tab, true)));
  switchTab("projects", false);

  document.addEventListener("click", (e) => {
    if (e.target.closest('.nav-link[data-target="section-projects"], .hero-cta a[href="#section-projects"]')) switchTab("projects", false);
  }, true);

  /* ---------- 6. Preview gambar di card project + modal ---------- */
  projectCards.forEach((c) => {
    const src = shotOf(c);
    if (!src) return;
    const shot = make("div", "project-shot");
    const im = new Image();
    im.src = src; im.alt = ""; im.loading = "lazy";
    im.onerror = () => shot.remove();
    shot.append(im);
    c.prepend(shot);
  });

  const mo = $("#modalOverlay");
  if (mo) {
    new MutationObserver(() => {
      if (!mo.classList.contains("open")) return;
      const key = shotByTitle[$("#modalTitle")?.textContent.trim()];
      const img = $("#modalScreenshot");
      if (!key || !img || img.getAttribute("src") === projectShots[key]) return;
      $("#modalScreenshotFallback").style.display = "none";
      img.style.display = "";
      img.src = projectShots[key];
    }).observe(mo, { attributes: true, attributeFilter: ["class"] });
  }

  /* ---------- 7. Galeri fly-through: kartu polaroid tersebar, scroll-linked parallax zoom ---------- */
  const mq = matchMedia("(max-width:640px), (max-width:900px) and (orientation:portrait)");   // HP & tablet tegak
  const flyEl = make("section", "fly", `<div class="fly-stage"><div class="fly-topo" aria-hidden="true"></div></div>`);
  flyEl.id = "section-memory";
  const flyStage = $(".fly-stage", flyEl);

  // latar topografi halus: garis kontur (cincin berombak) digambar sekali sebagai satu <path>
  (function topo() {
    const centers = [[220, 250, 11, 0.3], [780, 720, 13, 1.7], [640, 170, 6, 2.9]];   // [cx, cy, jumlah cincin, fase]
    let d = "";
    centers.forEach(([cx, cy, n, ph]) => {
      for (let k = 1; k <= n; k++) {
        const base = 36 + k * 34;
        for (let a = 0; a <= 96; a++) {
          const t = (a / 96) * Math.PI * 2;
          const rr = base * (1 + 0.14 * Math.sin(3 * t + ph + k * 0.15) + 0.08 * Math.sin(5 * t + ph * 2) + 0.04 * Math.sin(7 * t + k * 0.3));
          d += (a ? "L" : "M") + (cx + rr * Math.cos(t)).toFixed(1) + " " + (cy + rr * Math.sin(t) * 0.8).toFixed(1);
        }
        d += "Z";
      }
    });
    $(".fly-topo", flyEl).innerHTML = `<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.3" vector-effect="non-scaling-stroke"/></svg>`;
  })();

  // bentuk bingkai mengikuti bentuk foto (portrait / kotak / landscape), dibatasi supaya gak terlalu ekstrem
  const fitShape = (fig, ratio) => {
    const r = clamp(ratio, 0.75, 1.9);
    fig.style.setProperty("--ar", r.toFixed(3));
    fig.style.setProperty("--wm", (r > 1 ? Math.min(1.5, 1 + (r - 1) * 0.5) : 1).toFixed(3));
  };
  // slot zigzag untuk HP (x%, y%): kiri-kanan bergantian, dipakai berulang tiap 6 foto
  const MOBILE_SLOTS = [[32, 20], [68, 30], [32, 44], [68, 54], [32, 68], [68, 78]];
  const flyCards = gallery.map((it, i) => {
    const slot = MOBILE_SLOTS[i % MOBILE_SLOTS.length];
    const mx = it.mx ?? slot[0], my = it.my ?? slot[1];
    const fig = make("figure", "polaroid");
    fig.style.cssText = `--x:${it.x}%;--y:${it.y}%;--mx:${mx}%;--my:${my}%;--sc:${it.s || 1};z-index:${Math.round((it.d || 1) * 10)}`;
    fig.innerHTML = `<img alt="${esc(it.cap)}" decoding="async" draggable="false" style="object-position:${esc(it.pos || "center")}"><figcaption>${esc(it.cap)}</figcaption>`;
    const im = $("img", fig);
    if (it.ar) fitShape(fig, it.ar);
    im.addEventListener("load", () => { if (!it.ar && im.naturalWidth) fitShape(fig, im.naturalWidth / im.naturalHeight); });
    // dimuat langsung (bukan lazy) supaya aman di in-app browser; kalau gagal, coba sekali lagi baru disembunyikan
    let tries = 0;
    im.onerror = () => {
      if (tries++ < 1) { setTimeout(() => { im.src = it.src + (it.src.includes("?") ? "&" : "?") + "r=1"; }, 600); return; }
      console.warn("[memory wall] foto gagal dimuat, cek nama file & huruf besar/kecil:", it.src);
      fig.remove();
    };
    im.src = it.src;
    flyStage.append(fig);
    return { el: fig, it, mx, my, d: it.d || 1 };
  });
  pf.append(flyEl);
  const flyTopo = $(".fly-topo", flyEl);
  let lastP = -1, lastM = null;
  const ease = (t) => t * t * (3 - 2 * t);                          // smoothstep

  // p = 0..1 progres scroll di dalam galeri. Semua gerak murni transform + opacity (GPU).
  // Urutan FIFO: foto yang pertama muncul = yang pertama terbang keluar. Tiap foto punya "umur" sendiri:
  //   muncul (zoom-in kecil) -> diam sebentar (LIFE) -> terbang ke tepi layar sambil membesar & berotasi (FLY) -> memudar
  // Foto berikutnya muncul selagi foto sebelumnya sudah terbang, jadi terasa seperti antrean yang bergerak ke kamera.
  // Sisa scroll setelah foto terakhir hilang = layar kosong (latar topografi saja) = jeda sebelum section berikutnya.
  const FLY_START = 0.02, FLY_END = 0.9, LIFE_D = 0.17, FLY_D = 0.26, APPEAR = 0.07;
  function renderFly(p) {
    const m = mq.matches;
    if (p === lastP && m === lastM) return;
    lastP = p; lastM = m;
    flyTopo.style.transform = `scale(${(1 + p * 0.3).toFixed(3)})`;
    const shown = flyCards.filter((c) => c.el.isConnected);
    // di HP umur kartu dipendekin supaya cuma ~6 foto di layar sekaligus (gak numpuk)
    const LIFE = m ? 0.09 : LIFE_D, FLY = m ? 0.22 : FLY_D;
    const step = (FLY_END - FLY_START - LIFE - FLY) / Math.max(1, shown.length - 1);   // jarak waktu antar foto muncul
    shown.forEach((c, i) => {
      const x = m ? c.mx : c.it.x, y = m ? c.my : c.it.y;
      let dx = (x - 50) / 50, dy = (y - 50) / 50;
      let len = Math.hypot(dx, dy);
      if (len < 0.2) { dx = Math.cos(i * 2.4) * 0.25; dy = Math.sin(i * 2.4) * 0.25; len = 0.25; }   // kartu di tengah tetap punya arah terbang
      const push = Math.max(len, 0.6) / len;
      const t0 = FLY_START + i * step;                                           // saat foto ini mulai muncul
      const inT = reduced ? 1 : ease(clamp((p - t0) / APPEAR));                                // 0 -> 1 saat muncul
      const u = reduced ? 0 : clamp((p - (t0 + LIFE)) / FLY);                                  // 0 -> 1 progres terbang foto ini
      const e = Math.pow(u, 1.6);                                                // makin cepat = makin dekat kamera
      const dist = e * c.d * 80;
      const tx = dx * push * dist, ty = dy * push * dist - clamp(p - t0, 0, 1) * c.d * 5;   // geser ke tepi (vw / vh) + drift halus
      const rot = (c.it.r || 0) + (dx < 0 ? -1 : 1) * e * c.d * 10;              // tambahan rotasi
      const sc = (0.6 + 0.4 * inT) * (1 + e * c.d * (m ? 2.2 : 3));              // zoom-in kecil saat muncul, membesar saat terbang
      const out = 1 - clamp((u - 0.55) / 0.45);                                  // memudar di akhir terbang
      c.el.style.transform = `translate(-50%,-50%) translate3d(${tx.toFixed(2)}vw,${(ty + (1 - inT) * 4).toFixed(2)}vh,0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      c.el.style.opacity = (inT * out).toFixed(3);
    });
  }
  renderFly(0);                                     // reduced-motion: semua foto tampil diam

  // penghalusan scroll (seperti useSpring): progres dikejar pelan-pelan supaya gerak foto mulus
  let flyTarget = 0, flyCur = 0, flyRaf = 0;
  function flyLoop() {
    flyRaf = 0;
    flyCur += (flyTarget - flyCur) * 0.14;
    if (Math.abs(flyTarget - flyCur) < 0.0004) flyCur = flyTarget;
    renderFly(+flyCur.toFixed(4));
    if (flyCur !== flyTarget) flyRaf = requestAnimationFrame(flyLoop);
  }
  function setFlyProgress(p) { flyTarget = p; if (!flyRaf) flyRaf = requestAnimationFrame(flyLoop); }

  /* ---------- 8. Reveal elemen baru ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const el = en.target;
      if (en.isIntersecting) el.classList.add("visible");
      else { el.classList.toggle("from-top", en.boundingClientRect.top < 0); el.classList.remove("visible"); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  [about, projWrap, ...$$(".reveal", edu), ...$$(".reveal", intro)].forEach((el) => io.observe(el));

  /* ---------- 9. Scroll: portal, parallax About, memory wall memudar ---------- */
  const stage = $(".portal-stage", portal);
  let tick = false;
  function onScroll() {
    tick = false;
    const vh = innerHeight;

    // portal: judul zoom -> lingkaran membuka halaman portofolio
    const r = portal.getBoundingClientRect();
    if (r.bottom > -50 && r.top < vh + 50 && !reduced) {
      const p = clamp(-r.top / Math.max(1, r.height - vh));
      stage.style.setProperty("--s", (1 + p * p * 16).toFixed(3));
      stage.style.setProperty("--o", (1 - clamp((p - 0.5) / 0.3)).toFixed(3));
      stage.style.setProperty("--ho", (1 - clamp(p / 0.15)).toFixed(3));
      stage.style.setProperty("--r", (clamp((p - 0.3) / 0.55) * 110).toFixed(1) + "%");
    }
    if (reduced) return;

    // galeri fly-through: progres scroll di dalam section (sticky stage) -> transform kartu
    const f = flyEl.getBoundingClientRect();
    if (f.bottom > -150 && f.top < vh + 150) setFlyProgress(clamp(-f.top / Math.max(1, f.height - vh)));
  }
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", () => { updateCert(); requestAnimationFrame(onScroll); }, { passive: true });

  /* ---------- 10. Tanpa emoji: semua emoji di web diganti icon PNG ---------- */
  const EMO_RE = /(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F)(?:\u200D(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})\uFE0F?)*/gu;
  const EMO_MAP = {
    "🌙": "light-mode", "☀": "sun", "🌗": "light-mode", "🎨": "palette", "👋": "cat", "😸": "cat", "😼": "cat", "🐾": "cat", "🐱": "cat",
    "🎵": "Bernadya", "🌈": "school", "💻": "hacker", "🚀": "hacker", "🐧": "hacker", "⚛": "hacker", "📱": "hacker", "🐙": "github",
    "🧩": "pencil", "⚙": "pencil", "🛠": "pencil", "📊": "line-chart", "⬆": "line-chart", "✉": "email",
    "💼": "user", "🔗": "user", "👤": "user", "🧭": "journey", "🌐": "journey", "📅": "journey", "🏸": "badminton",
    "❤": "svg:heart", "🔥": "svg:fire", "⭐": "svg:star"
  };
  const MONO = new Set(["user", "email", "line-chart", "pencil", "journey", "badminton", "light-mode", "github"]);
  const STRIP = "#meow-out,.meow-btn,.modal-subtitle,.contact-status,.avail-pill";
  const SVG = {
    heart: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    star: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
    fire: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2s5.5 4.6 5.5 10.2A5.5 5.5 0 0 1 12 18a5.5 5.5 0 0 1-5.5-5.8c0-2 1-3.6 2.2-4.8.1 1.8.9 2.8 2 3.1C10.4 7.6 11 4.8 12 2zm0 18.5c-2.2 0-4-1.3-4-3.2 0-1.2.7-2.2 1.6-2.8.2 1 .9 1.6 1.7 1.8.1-1.3.6-2.2 1.2-3 1.6 1.2 3.5 2.1 3.5 4.2 0 1.8-1.9 3-4 3z"/></svg>'
  };
  function fixText(t) {
    const s = t.nodeValue;
    if (!s) return;
    EMO_RE.lastIndex = 0;
    if (!EMO_RE.test(s)) return;
    const p = t.parentElement;
    if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)) return;
    const strip = p.closest(STRIP);
    const frag = document.createDocumentFragment();
    let last = 0, m;
    EMO_RE.lastIndex = 0;
    while ((m = EMO_RE.exec(s))) {
      frag.append(s.slice(last, m.index));
      last = m.index + m[0].length;
      if (strip) continue;
      const name = EMO_MAP[m[0].replace(/\uFE0F/g, "").split("\u200D")[0]];
      if (!name) continue;                                   // emoji yang gak ada icon-nya dibuang
      if (name.startsWith("svg:")) {
        const tpl = document.createElement("template");
        tpl.innerHTML = SVG[name.slice(4)];
        frag.append(tpl.content);
      } else {
        const im = new Image();
        im.src = icon(name); im.alt = "";
        im.className = "ico" + (MONO.has(name) ? " mono" : "");
        frag.append(im);
      }
    }
    frag.append(s.slice(last));
    t.replaceWith(frag);
  }
  function walk(node) {
    if (node.nodeType === 3) return fixText(node);
    if (node.nodeType !== 1) return;
    const tw = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const list = [];
    while (tw.nextNode()) list.push(tw.currentNode);
    list.forEach(fixText);
  }
  // emoji yang dipakai lewat CSS (watermark di stat card & project card)
  $$("[data-icon]").forEach((el) => {
    const name = EMO_MAP[(el.dataset.icon || "").replace(/\uFE0F/g, "")];
    if (name && !name.startsWith("svg:")) {
      el.style.setProperty("--wm", `url(${icon(name)})`);
      if (MONO.has(name)) el.classList.add("wm-mono");
    }
    el.removeAttribute("data-icon");
  });
  walk(document.body);
  new MutationObserver((muts) => muts.forEach((m) => {   // teks yang diganti script (tema, modal, meow, command palette)
    if (m.type === "characterData") fixText(m.target);
    m.addedNodes.forEach(walk);
  })).observe(document.body, { childList: true, subtree: true, characterData: true });

  /* ---------- 11. Menu atas: link aktif otomatis digeser ke tengah (penting di HP) ---------- */
  const navBar = $(".site-nav-inner");
  if (navBar) {
    let lastNav = null;
    new MutationObserver(() => {
      const a = $(".nav-link.active", navBar);
      if (!a || a === lastNav) return;
      lastNav = a;
      if (navBar.scrollWidth <= navBar.clientWidth + 2) return;      // mode dropdown (HP): gak perlu geser
      const left = a.getBoundingClientRect().left - navBar.getBoundingClientRect().left + navBar.scrollLeft - (navBar.clientWidth - a.offsetWidth) / 2;
      navBar.scrollTo({ left: Math.max(0, left), behavior: smooth });
    }).observe(navBar, { attributes: true, attributeFilter: ["class"], subtree: true });
  }

  /* ---------- 12. Menu: scrollspy untuk "About" + tombol Menu (dropdown di HP) ---------- */
  const setActiveNav = (target) => $$(".nav-link").forEach((l) => {
    const on = l === target;
    l.classList.toggle("active", on);
    if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
  });
  const aboutLink = $('.nav-link[data-target="section-about"]');
  if (aboutLink) new IntersectionObserver((en) => {
    en.forEach((x) => { if (x.isIntersecting) setActiveNav(aboutLink); });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 }).observe(about);

  const siteNav = $("#siteNav"), menuBtn = $("#navMenuBtn");
  if (siteNav && menuBtn && navBar) {
    const setOpen = (o) => { siteNav.classList.toggle("open", o); menuBtn.setAttribute("aria-expanded", String(o)); };
    menuBtn.addEventListener("click", (e) => { e.stopPropagation(); setOpen(!siteNav.classList.contains("open")); });
    navBar.addEventListener("click", (e) => { if (e.target.closest(".nav-link")) setOpen(false); });
    document.addEventListener("click", (e) => { if (!siteNav.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    addEventListener("resize", () => { if (innerWidth > 860) setOpen(false); }, { passive: true });
  }

  /* ---------- 13. Layar lebar (laptop/PC): menu otomatis sembunyi saat scroll turun, muncul lagi saat scroll naik ---------- */
  // (di HP/tablet kecil yang dipakai tombol Menu dropdown, jadi efek ini cuma aktif di CSS >= 861px)
  if (siteNav) {
    let lastY = scrollY, navTick = false;
    addEventListener("scroll", () => {
      if (navTick) return;
      navTick = true;
      requestAnimationFrame(() => {
        navTick = false;
        const y = scrollY, dy = y - lastY;
        if (y < 80) siteNav.classList.remove("nav-hidden");                    // di paling atas: selalu tampil
        else if (dy > 8) siteNav.classList.add("nav-hidden");                  // scroll turun: sembunyi
        else if (dy < -8) siteNav.classList.remove("nav-hidden");              // scroll naik: tampil
        if (Math.abs(dy) > 8) lastY = y;
      });
    }, { passive: true });
  }

  updateCert();
  onScroll();
})();