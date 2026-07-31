/* ==========================================================================
   Roshan Kumar — Portfolio JS
   Kept dependency-free and rAF/IntersectionObserver based for zero jank.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     PROJECT DATA
  ------------------------------------------------------------------ */
  var PROJECTS = [
    {
      id: "stockvest",
      icon: "fa-solid fa-chart-line",
      title: "StockVest",
      tagline: "AI-Powered Market Intelligence Platform",
      period: "2024 – 2025",
      featured: true,
      live: true,
      liveUrl: "https://stockvest.onrender.com",
      liveNote: "Free-tier host — first load can take 30–50s to wake up.",
      githubUrl: "https://github.com/Rk07roar/stockverse",
      desc: "A full-stack Python system unifying NSE + BSE into one AI-scored terminal — dashboards, ML conviction scoring, options chain, screener, backtesting and portfolio risk analytics, all from a single FastAPI process.",
      bullets: [
        "Single FastAPI service exposing 13+ feature-scoped REST routers plus a live WebSocket price feed — orchestrating ML scoring, screening, backtesting, and alerting in one backend.",
        "Hybrid ML scoring engine (GradientBoostingClassifier + technical composite) producing a cached 0–100 conviction score per stock, tuned for accuracy, latency, and cost.",
        "Backtesting & risk-analytics engine (CAGR, Sharpe ratio, max drawdown, win rate) plus FIFO P&L and XIRR portfolio tracking.",
        "JWT-based auth and Redis-backed caching; deployed to production via a one-click Render blueprint."
      ],
      tech: ["Python", "FastAPI", "WebSockets", "scikit-learn", "Redis", "SQLite", "JWT", "Render"]
    },
    {
      id: "cafencurry",
      icon: "fa-solid fa-utensils",
      title: "Cafe N Curry",
      tagline: "Full-Stack Restaurant Ordering Platform",
      period: "2025",
      featured: true,
      live: true,
      liveUrl: "https://cafencurry.vercel.app/",
      liveNote: "Live production deployment on Vercel.",
      githubUrl: "https://github.com/Rk07roar/cafencurry",
      desc: "An end-to-end food-ordering system: Node/Express backend, web + mobile clients, distance-based delivery pricing, GST-compliant billing, and Razorpay payments.",
      bullets: [
        "Full-stack ordering platform — Express/MongoDB backend, web frontend, and a mobile client sharing one API.",
        "Live distance-based delivery-fee engine (free under 3km, ₹15/km beyond) computed from the restaurant's real coordinates.",
        "Razorpay payment integration with GST-inclusive billing and transactional email via the Brevo API.",
        "JWT-secured admin and customer flows; one-command Render Blueprint deployment for the backend."
      ],
      tech: ["Node.js", "Express", "MongoDB", "JWT", "Razorpay", "Render"]
    },
    {
      id: "stockdevil",
      icon: "fa-solid fa-robot",
      title: "StockDevil",
      tagline: "AI Trading Platform with Automation Controls",
      period: "2025",
      featured: false,
      live: false,
      githubUrl: "https://github.com/Rk07roar",
      desc: "An orchestrated multi-model trading pipeline with a dedicated risk engine and confidence-gated automation — including live broker integration.",
      bullets: [
        "End-to-end platform (FastAPI + PostgreSQL + React, Docker-containerized) integrating XGBoost, CatBoost, LightGBM, Prophet, and PyTorch into one decision pipeline.",
        "Dedicated risk engine and confidence-gated automation controls governing when the system could act automatically — paper-trading mode plus live Zerodha Kite Connect integration.",
        "Event-driven real-time alerting via Telegram, triggered when model signals cross confidence thresholds.",
        "HMM-based regime-detection module that adapts strategy behaviour to changing market conditions."
      ],
      tech: ["FastAPI", "PostgreSQL", "React", "Docker", "XGBoost", "PyTorch", "Prophet"]
    },
    {
      id: "nagarsetu",
      icon: "fa-solid fa-city",
      title: "Nagar Setu",
      tagline: "City Management Platform",
      period: "2025",
      featured: false,
      live: false,
      githubUrl: "https://github.com/Rk07roar",
      desc: "A config-driven civic platform for four city roles — admin, resident, and two commercial types — piloted on Jamshedpur but portable to any city.",
      bullets: [
        "Real registration/KYC, geofenced power-cut & disaster alerts, a complaints pipeline, and on-demand garbage-pickup dispatch.",
        "Interactive city zone map (Leaflet.js + OpenStreetMap) with real coordinates for zones, resident/business pins, and encroachment reports.",
        "Job board, local-delivery bidding marketplace, and a restaurant/shop/park ranking system.",
        "PBKDF2-hashed passwords, JWT-authenticated API, and role-based access control enforced server-side."
      ],
      tech: ["FastAPI", "SQLAlchemy", "JWT", "Leaflet.js", "SQLite"]
    },
    {
      id: "linuxlab",
      icon: "fa-brands fa-linux",
      title: "LinuxLab",
      tagline: "Linux Fundamentals Through Cloud & DevOps",
      period: "2025",
      featured: false,
      live: false,
      githubUrl: "https://github.com/Rk07roar",
      desc: "A split-screen simulated Linux terminal — 248 auto-checked lessons across 25 modules, running entirely client-side.",
      bullets: [
        "248 lessons across 25 modules: fundamentals, administration, networking, bash scripting, Docker, Git, cloud/IaC, and OSINT/security tracks.",
        "A full simulated environment — fake filesystem, package manager, process table, LAN, Docker registry, and cloud account — so scripts support real control flow safely, client-side.",
        "Auto-checked challenges with a theory/hints panel and module navigation, zero backend required.",
        "Built with TypeScript + xterm.js — negligible CPU footprint, no server, no accounts."
      ],
      tech: ["TypeScript", "Vite", "xterm.js"]
    },
    {
      id: "carprice",
      icon: "fa-solid fa-car",
      title: "Car Price Prediction",
      tagline: "Regression Model as a REST API",
      period: "2024",
      featured: false,
      live: false,
      githubUrl: "https://github.com/Rk07roar",
      desc: "A benchmarked regression pipeline for used-car price prediction, shipped as a REST API.",
      bullets: [
        "Trained and benchmarked Linear Regression, Random Forest, and XGBoost models.",
        "Deployed the best-performing model as a REST API (FastAPI/Flask).",
        "Hyperparameter tuning across model families to balance accuracy and latency."
      ],
      tech: ["Python", "scikit-learn", "XGBoost", "FastAPI"]
    }
  ];

  /* ------------------------------------------------------------------
     PRELOADER
  ------------------------------------------------------------------ */
  window.addEventListener("load", function () {
    var pre = document.getElementById("preloader");
    setTimeout(function () {
      pre.classList.add("hide");
    }, 350);
  });

  /* ------------------------------------------------------------------
     RENDER PROJECT CARDS
  ------------------------------------------------------------------ */
  function renderProjects() {
    var grid = document.getElementById("projectsGrid");
    var html = PROJECTS.map(function (p, i) {
      var badges = "";
      if (p.live) {
        badges += '<span class="live-badge"><span class="dot"></span>Live</span>';
      } else if (p.id === "cafencurry") {
        badges += '<span class="soon-badge">Deploying soon</span>';
      }

      var bullets = p.bullets.map(function (b) {
        return '<li><i class="fa-solid fa-circle"></i><span>' + b + "</span></li>";
      }).join("");

      var tech = p.tech.map(function (t) {
        return '<span class="tech-tag">' + t + "</span>";
      }).join("");

      var liveBtn = p.live
        ? '<button class="btn btn-primary btn-sm live-preview-btn" data-url="' + p.liveUrl + '" data-title="' + p.title + '"><i class="fa-solid fa-play"></i> Live Preview</button>'
        : (p.id === "cafencurry"
            ? '<button class="btn btn-ghost btn-sm" disabled style="opacity:.55;cursor:not-allowed;"><i class="fa-solid fa-clock"></i> Live link coming soon</button>'
            : "");

      var visual = p.live
        ? '<div class="project-visual"><div class="visual-browser"><div class="vb-bar"><span class="vb-dot"></span><span class="vb-dot"></span><span class="vb-dot"></span></div><div class="vb-screen"><i class="' + p.icon + '"></i><span>Click "Live Preview" to load ' + p.title + ' from its real server</span></div></div></div>'
        : '<div class="project-visual"><div class="visual-browser"><div class="vb-bar"><span class="vb-dot"></span><span class="vb-dot"></span><span class="vb-dot"></span></div><div class="vb-screen"><i class="' + p.icon + '"></i><span>' + p.tagline + '</span></div></div></div>';

      return (
        '<article class="project-card' + (p.featured ? " featured" : "") + ' reveal-up" style="--d:' + (i * 0.05) + 's">' +
          (p.featured ? visual : "") +
          '<div class="project-body">' +
            '<div class="project-top">' +
              '<div class="project-icon"><i class="' + p.icon + '"></i></div>' +
              '<div class="project-badges">' + badges + "</div>" +
            "</div>" +
            '<div>' +
              '<h3 class="project-title">' + p.title + "</h3>" +
              '<p class="project-tagline">' + p.tagline + " · " + p.period + "</p>" +
            "</div>" +
            '<p class="project-desc">' + p.desc + "</p>" +
            '<ul class="project-bullets">' + bullets + "</ul>" +
            '<div class="tech-tags">' + tech + "</div>" +
            '<div class="project-actions">' +
              liveBtn +
              '<a class="btn btn-ghost btn-sm" href="' + p.githubUrl + '" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> View Code</a>' +
            "</div>" +
          "</div>" +
          (!p.featured ? "" : "") +
        "</article>"
      );
    }).join("");
    grid.innerHTML = html;
  }
  renderProjects();

  /* ------------------------------------------------------------------
     SCROLL PROGRESS + NAV STATE + ACTIVE LINK (rAF batched)
  ------------------------------------------------------------------ */
  var nav = document.getElementById("siteNav");
  var progress = document.getElementById("scrollProgress");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = navLinks.map(function (l) {
    return document.getElementById(l.dataset.section);
  });

  var ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }
  function updateScrollState() {
    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop;
    var height = doc.scrollHeight - doc.clientHeight;
    var pct = height > 0 ? (scrollTop / height) * 100 : 0;
    progress.style.width = pct + "%";

    nav.classList.toggle("scrolled", scrollTop > 40);

    var mid = scrollTop + window.innerHeight * 0.35;
    var activeIdx = 0;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].offsetTop <= mid) activeIdx = i;
    }
    navLinks.forEach(function (l, i) { l.classList.toggle("active", i === activeIdx); });

    ticking = false;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollState();

  /* ------------------------------------------------------------------
     MOBILE MENU
  ------------------------------------------------------------------ */
  var burger = document.getElementById("navBurger");
  var mobileMenu = document.getElementById("mobileMenu");
  burger.addEventListener("click", function () {
    var open = mobileMenu.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  });
  document.querySelectorAll(".mobile-link, .mobile-resume").forEach(function (a) {
    a.addEventListener("click", function () {
      mobileMenu.classList.remove("open");
      burger.classList.remove("open");
      document.body.style.overflow = "";
    });
  });

  /* ------------------------------------------------------------------
     TYPEWRITER
  ------------------------------------------------------------------ */
  var roles = [
    "Software Engineer",
    "AI / ML Engineer",
    "Full-Stack Builder",
    "LLM Integration Specialist"
  ];
  var twEl = document.getElementById("typewriter");
  if (twEl) {
    if (reduceMotion) {
      twEl.textContent = roles[0];
    } else {
      var roleIdx = 0, charIdx = 0, deleting = false;
      function tick() {
        var current = roles[roleIdx];
        if (!deleting) {
          charIdx++;
          twEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tick, 1600);
            return;
          }
        } else {
          charIdx--;
          twEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
          }
        }
        setTimeout(tick, deleting ? 35 : 65);
      }
      tick();
    }
  }

  /* ------------------------------------------------------------------
     REVEAL ON SCROLL (IntersectionObserver)
  ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll(".reveal-up");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ------------------------------------------------------------------
     COUNT-UP STATS
  ------------------------------------------------------------------ */
  var counted = false;
  var statEls = document.querySelectorAll(".stat-num");
  function runCountUp() {
    if (counted) return;
    counted = true;
    statEls.forEach(function (el) {
      var target = parseFloat(el.dataset.count);
      var suffix = el.dataset.suffix || "";
      var duration = 1400;
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var progressPct = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progressPct, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progressPct < 1) requestAnimationFrame(step);
      }
      if (reduceMotion) {
        el.textContent = target + suffix;
      } else {
        requestAnimationFrame(step);
      }
    });
  }
  var heroStats = document.querySelector(".hero-stats");
  if (heroStats) {
    var statObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) runCountUp(); });
    }, { threshold: 0.4 });
    statObserver.observe(heroStats);
  }

  /* ------------------------------------------------------------------
     CURSOR GLOW (desktop, throttled via rAF)
  ------------------------------------------------------------------ */
  var glow = document.getElementById("cursorGlow");
  if (glow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var mx = -500, my = -500, gx = -500, gy = -500;
    window.addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    function animateGlow() {
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      glow.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
      requestAnimationFrame(animateGlow);
    }
    animateGlow();

    /* magnetic buttons */
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var relX = e.clientX - r.left - r.width / 2;
        var relY = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + relX * 0.18 + "px," + relY * 0.28 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "translate(0,0)";
      });
    });

    /* premium 3D tilt on cards */
    function attachTilt(el, strength) {
      var rafId = null, targetRX = 0, targetRY = 0, curRX = 0, curRY = 0;
      function loop() {
        curRX += (targetRX - curRX) * 0.15;
        curRY += (targetRY - curRY) * 0.15;
        el.style.transform = "perspective(900px) rotateX(" + curRX + "deg) rotateY(" + curRY + "deg) translateY(-8px)";
        if (Math.abs(targetRX - curRX) > 0.02 || Math.abs(targetRY - curRY) > 0.02) {
          rafId = requestAnimationFrame(loop);
        } else {
          rafId = null;
        }
      }
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        targetRX = -py * strength;
        targetRY = px * strength;
        if (!rafId) rafId = requestAnimationFrame(loop);
      });
      el.addEventListener("mouseleave", function () {
        targetRX = 0; targetRY = 0;
        if (!rafId) rafId = requestAnimationFrame(loop);
      });
    }
    document.querySelectorAll(".project-card").forEach(function (c) { attachTilt(c, 5); });
    document.querySelectorAll(".skill-card").forEach(function (c) { attachTilt(c, 7); });
  }

  /* ------------------------------------------------------------------
     HERO CANVAS — lightweight particle network
  ------------------------------------------------------------------ */
  (function initCanvas() {
    var canvas = document.getElementById("heroCanvas");
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext("2d");
    var particles = [];
    var w, h, dpr;
    var mouse = { x: null, y: null };
    var PCOUNT_BASE = 60;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      w = canvas.parentElement.offsetWidth;
      h = canvas.parentElement.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(PCOUNT_BASE * Math.min(w / 1400, 1));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.6
        });
      }
    }

    var colors = ["124,92,255", "34,211,238", "255,92,168"];

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + colors[i % colors.length] + ",0.55)";
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(124,92,255," + (0.12 * (1 - dist / 120)) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });

    resize();
    requestAnimationFrame(draw);
  })();

  /* ------------------------------------------------------------------
     LIVE PREVIEW MODAL
  ------------------------------------------------------------------ */
  var modal = document.getElementById("liveModal");
  var iframe = document.getElementById("liveModalIframe");
  var urlLabel = document.getElementById("liveModalUrl");
  var openNewTab = document.getElementById("liveModalOpenNewTab");
  var loading = document.getElementById("browserLoading");
  var loadingSub = document.getElementById("loadingSub");
  var closeBtn = document.getElementById("liveModalClose");
  var backdrop = document.getElementById("liveModalBackdrop");

  function openLiveModal(url, title) {
    urlLabel.textContent = url;
    openNewTab.href = url;
    loading.classList.remove("hide");
    loadingSub.textContent = "";
    iframe.src = "about:blank";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    var coldStartMsg = setTimeout(function () {
      loadingSub.textContent = "Free-tier server waking up from sleep — this can take up to a minute on the first visit.";
    }, 3000);

    var fallbackTimer = setTimeout(function () {
      loading.classList.add("hide");
    }, 15000);

    iframe.onload = function () {
      clearTimeout(coldStartMsg);
      clearTimeout(fallbackTimer);
      if (iframe.src !== "about:blank") {
        loading.classList.add("hide");
      }
    };

    setTimeout(function () { iframe.src = url; }, 150);
  }

  function closeLiveModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(function () { iframe.src = "about:blank"; }, 400);
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".live-preview-btn");
    if (btn) {
      openLiveModal(btn.dataset.url, btn.dataset.title);
    }
  });
  closeBtn.addEventListener("click", closeLiveModal);
  backdrop.addEventListener("click", closeLiveModal);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeLiveModal();
  });

  /* ------------------------------------------------------------------
     FOOTER YEAR
  ------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     SMOOTH ANCHOR SCROLL WITH NAV OFFSET
  ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var navH = document.getElementById("siteNav").offsetHeight;
      var top = target.getBoundingClientRect().top + window.pageYOffset - navH + 1;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

})();
