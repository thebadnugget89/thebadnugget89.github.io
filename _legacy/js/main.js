(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js-ready");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  var prefersSmall = window.matchMedia("(max-width: 700px)").matches;

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----------------------------------------------------------
     Preloader
  ---------------------------------------------------------- */
  var preloader = document.getElementById("preloader");
  window.addEventListener("load", function () {
    setTimeout(function () {
      if (preloader) {
        preloader.style.transition = "opacity .5s ease, visibility .5s ease";
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        setTimeout(function () { preloader.remove(); playHeroIntro(); }, 550);
      } else {
        playHeroIntro();
      }
    }, reduceMotion ? 0 : 350);
  });

  /* ----------------------------------------------------------
     GSAP + ScrollTrigger + Lenis smooth scroll
  ---------------------------------------------------------- */
  var hasGSAP = window.gsap && window.ScrollTrigger;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  var lenis = null;
  if (!reduceMotion && window.Lenis) {
    lenis = new Lenis({
      duration: 1.1,
      easing: function (t) { return 1 - Math.pow(1 - t, 3); },
      smoothWheel: true,
      touchMultiplier: 1.1
    });
    lenis.on("scroll", hasGSAP ? ScrollTrigger.update : function () {});
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    if (hasGSAP) {
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }

  function scrollToEl(el) {
    if (!el) return;
    if (lenis) { lenis.scrollTo(el, { offset: -80 }); }
    else { el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); }
  }

  /* Anchor link handling (nav, buttons, footer) */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        closeMobileMenu();
        scrollToEl(target);
        history.pushState(null, "", id);
      }
    });
  });

  document.getElementById("scrollCue") && document.getElementById("scrollCue").addEventListener("click", function () {
    scrollToEl(document.getElementById("problem") || document.querySelectorAll("section")[1]);
  });

  /* ----------------------------------------------------------
     Nav: scrolled state + active link + progress + back-to-top
  ---------------------------------------------------------- */
  var nav = document.getElementById("siteNav");
  var progressBar = document.getElementById("scrollProgressBar");
  var backToTop = document.getElementById("backToTop");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sections = navLinks.map(function (l) {
    return document.querySelector(l.getAttribute("href"));
  }).filter(Boolean);

  function onScrollUpdate() {
    var y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle("is-scrolled", y > 40);
    backToTop.classList.toggle("is-visible", y > 700);

    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? (y / max) * 100 : 0;
    progressBar.style.width = pct + "%";

    var current = null;
    sections.forEach(function (sec) {
      var rect = sec.getBoundingClientRect();
      if (rect.top <= 140 && rect.bottom > 140) current = sec.id;
    });
    navLinks.forEach(function (l) {
      l.classList.toggle("is-active", current && l.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  window.addEventListener("resize", onScrollUpdate);
  onScrollUpdate();

  backToTop.addEventListener("click", function () { scrollToEl(document.getElementById("top")); });

  /* ----------------------------------------------------------
     Mobile menu
  ---------------------------------------------------------- */
  var burger = document.getElementById("navBurger");
  var mobileMenu = document.getElementById("mobileMenu");
  function closeMobileMenu() {
    mobileMenu.dataset.state = "closed";
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  burger.addEventListener("click", function () {
    var open = mobileMenu.dataset.state === "open";
    mobileMenu.dataset.state = open ? "closed" : "open";
    burger.setAttribute("aria-expanded", String(!open));
    document.body.style.overflow = open ? "" : "hidden";
  });

  /* ----------------------------------------------------------
     Custom cursor
  ---------------------------------------------------------- */
  if (!isTouch) {
    var dot = document.getElementById("cursorDot");
    var ring = document.getElementById("cursorRing");
    var mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + mx + "px," + my + "px) translate(-50%,-50%)";
    });
    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll("a, button, .tilt").forEach(function (el) {
      el.addEventListener("mouseenter", function () { ring.classList.add("is-active"); });
      el.addEventListener("mouseleave", function () { ring.classList.remove("is-active"); });
    });
  }

  /* ----------------------------------------------------------
     Magnetic buttons
  ---------------------------------------------------------- */
  if (!isTouch && !reduceMotion) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * 0.18 + "px," + y * 0.35 + "px)";
      });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }

  /* ----------------------------------------------------------
     3D tilt cards
  ---------------------------------------------------------- */
  if (!isTouch && !reduceMotion) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        var scale = card.classList.contains("price-card--featured") ? 1.04 : 1;
        card.style.transform =
          "perspective(900px) rotateX(" + (py * -7) + "deg) rotateY(" + (px * 9) + "deg) scale(" + scale + ")";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = card.classList.contains("price-card--featured")
          ? "perspective(900px) scale(1.04)"
          : "";
      });
    });
  }

  /* ----------------------------------------------------------
     Reveal animations (IntersectionObserver — lighter, robust)
  ---------------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal-up");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = (i % 4) * 60;
          setTimeout(function () { el.classList.add("is-visible"); }, reduceMotion ? 0 : delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ----------------------------------------------------------
     Hero title intro
  ---------------------------------------------------------- */
  function playHeroIntro() {
    var lines = document.querySelectorAll(".reveal-line span");
    if (reduceMotion || !hasGSAP) {
      lines.forEach(function (l) { l.style.transform = "none"; });
      document.querySelectorAll(".hero .reveal-up").forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(lines, { y: "0%", duration: 0.9, stagger: 0.12 })
      .add(function () {
        document.querySelectorAll(".hero .reveal-up").forEach(function (el, i) {
          setTimeout(function () { el.classList.add("is-visible"); }, i * 90);
        });
      }, "-=0.4");
  }

  /* ----------------------------------------------------------
     Animated counters
  ---------------------------------------------------------- */
  var counters = document.querySelectorAll("[data-count-to]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var to = parseFloat(el.getAttribute("data-count-to"));
        var prefix = el.getAttribute("data-count-prefix") || "";
        var suffix = el.getAttribute("data-count-suffix") || "";
        var dur = reduceMotion ? 0 : 1100;
        var start = performance.now();
        function tick(now) {
          var p = dur === 0 ? 1 : Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + Math.round(eased * to) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ----------------------------------------------------------
     FAQ accordion
  ---------------------------------------------------------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-item__q");
    var panel = item.querySelector(".faq-item__a");
    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          openItem.querySelector(".faq-item__q").setAttribute("aria-expanded", "false");
          openItem.querySelector(".faq-item__a").style.maxHeight = null;
        }
      });
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + "px";
      if (hasGSAP) setTimeout(function () { ScrollTrigger.refresh(); }, 400);
    });
  });

  /* ----------------------------------------------------------
     Pricing billing toggle
  ---------------------------------------------------------- */
  var billingSwitch = document.getElementById("billingSwitch");
  billingSwitch.addEventListener("click", function () {
    var annual = billingSwitch.getAttribute("aria-checked") !== "true";
    billingSwitch.setAttribute("aria-checked", String(annual));
    document.querySelectorAll(".price-card__amount strong[data-monthly]").forEach(function (amt) {
      amt.style.opacity = "0";
      setTimeout(function () {
        amt.textContent = annual ? amt.getAttribute("data-annual") : amt.getAttribute("data-monthly");
        amt.style.opacity = "1";
      }, 120);
    });
  });

  /* ----------------------------------------------------------
     Pillars carousel
  ---------------------------------------------------------- */
  var track = document.getElementById("pillarsTrack");
  var slides = track ? Array.prototype.slice.call(track.children) : [];
  var pillarIndex = 0;
  var pillarCountEl = document.getElementById("pillarCount");

  function padNum(n) { return n < 10 ? "0" + n : "" + n; }
  function updatePillars() {
    track.style.transition = reduceMotion ? "none" : "transform .55s cubic-bezier(.65,0,.35,1)";
    track.style.transform = "translateX(-" + (pillarIndex * 100) + "%)";
    pillarCountEl.textContent = padNum(pillarIndex + 1) + " / " + padNum(slides.length);
  }
  if (track && slides.length) {
    document.getElementById("pillarPrev").addEventListener("click", function () {
      pillarIndex = (pillarIndex - 1 + slides.length) % slides.length;
      updatePillars();
    });
    document.getElementById("pillarNext").addEventListener("click", function () {
      pillarIndex = (pillarIndex + 1) % slides.length;
      updatePillars();
    });
    updatePillars();

    var pillarAuto = null;
    function startAuto() {
      if (reduceMotion) return;
      stopAuto();
      pillarAuto = setInterval(function () {
        pillarIndex = (pillarIndex + 1) % slides.length;
        updatePillars();
      }, 5200);
    }
    function stopAuto() { if (pillarAuto) clearInterval(pillarAuto); }
    startAuto();
    track.closest(".pillars__carousel").addEventListener("mouseenter", stopAuto);
    track.closest(".pillars__carousel").addEventListener("mouseleave", startAuto);
  }

  /* ----------------------------------------------------------
     WhatsApp bubble sequential reveal
  ---------------------------------------------------------- */
  var waBubbles = document.querySelectorAll("[data-wa]");
  if (waBubbles.length && "IntersectionObserver" in window) {
    var waIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        waBubbles.forEach(function (bubble, i) {
          setTimeout(function () {
            bubble.style.transition = "opacity .5s ease, transform .5s cubic-bezier(.16,1,.3,1)";
            bubble.style.opacity = "1";
            bubble.style.transform = "translateY(0) scale(1)";
          }, reduceMotion ? 0 : i * 450);
        });
        waIO.disconnect();
      });
    }, { threshold: 0.4 });
    waIO.observe(document.querySelector(".phone"));
  } else {
    waBubbles.forEach(function (b) { b.style.opacity = "1"; b.style.transform = "none"; });
  }

  /* ----------------------------------------------------------
     Report chart (Chart.js)
  ---------------------------------------------------------- */
  var chartCanvas = document.getElementById("reportChart");
  if (chartCanvas && window.Chart) {
    var chartIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        renderChart();
        chartIO.disconnect();
      });
    }, { threshold: 0.3 });
    chartIO.observe(chartCanvas);
  }
  function renderChart() {
    var ctx = chartCanvas.getContext("2d");
    var grad = ctx.createLinearGradient(0, 0, 0, 140);
    grad.addColorStop(0, "rgba(215,255,61,.35)");
    grad.addColorStop(1, "rgba(215,255,61,0)");
    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
        datasets: [{
          data: [89, 89, 89, 89, 89, 89, 74, 74],
          borderColor: "#D7FF3D",
          backgroundColor: grad,
          borderWidth: 2.5,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointBackgroundColor: "#D7FF3D",
          tension: 0.35,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: reduceMotion ? false : { duration: 900, easing: "easeOutCubic" },
        plugins: { legend: { display: false }, tooltip: {
          backgroundColor: "#0F1210", borderColor: "#D7FF3D", borderWidth: 1,
          callbacks: { label: function (c) { return "£" + c.parsed.y + "/mo"; } }
        } },
        scales: {
          x: { grid: { display: false }, ticks: { color: "#9A9C93", font: { size: 10 } } },
          y: { display: false, min: 60, max: 100 }
        }
      }
    });
  }

  /* ----------------------------------------------------------
     Signup form (client-side only — no backend yet)
  ---------------------------------------------------------- */
  var form = document.getElementById("signupForm");
  var note = document.getElementById("signupNote");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("signupEmail");
    if (!email.checkValidity()) {
      note.textContent = "Please enter a valid email address.";
      note.classList.remove("is-success");
      email.focus();
      return;
    }
    note.textContent = "You're on the list — we'll email you the moment we launch.";
    note.classList.add("is-success");
    form.reset();
  });

  /* ----------------------------------------------------------
     GSAP scroll-linked line draw for "How it works"
  ---------------------------------------------------------- */
  if (hasGSAP && !reduceMotion) {
    var howLine = document.querySelector(".how__line line");
    if (howLine) {
      var len = 1000;
      howLine.style.strokeDasharray = len;
      howLine.style.strokeDashoffset = len;
      gsap.to(howLine, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".how__timeline",
          start: "top 75%",
          end: "bottom 60%",
          scrub: 0.6
        }
      });
    }
  }

  /* ============================================================
     THREE.JS — Hero interactive competitor-radar scene
  ============================================================ */
  (function initHeroScene() {
    var canvas = document.getElementById("heroCanvas");
    if (!canvas || !window.THREE) return;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (err) {
      canvas.style.display = "none";
      return;
    }
    if (!renderer) { canvas.style.display = "none"; return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, prefersSmall ? 9 : 7.4);

    var group = new THREE.Group();
    scene.add(group);

    var accent = new THREE.Color(0xD7FF3D);
    var accentDim = new THREE.Color(0x5b6b1c);

    /* Wireframe icosahedron "radar shell" */
    var icoGeo = new THREE.IcosahedronGeometry(2.35, 1);
    var edges = new THREE.EdgesGeometry(icoGeo);
    var lineMat = new THREE.LineBasicMaterial({ color: accentDim, transparent: true, opacity: 0.55 });
    var wireframe = new THREE.LineSegments(edges, lineMat);
    group.add(wireframe);

    /* Glow-dot texture for points */
    function makeDotTexture() {
      var size = 128;
      var c = document.createElement("canvas");
      c.width = c.height = size;
      var ctx = c.getContext("2d");
      var g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      g.addColorStop(0, "rgba(215,255,61,1)");
      g.addColorStop(0.35, "rgba(215,255,61,.7)");
      g.addColorStop(1, "rgba(215,255,61,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      return new THREE.CanvasTexture(c);
    }
    var dotTex = makeDotTexture();

    /* Vertex nodes on the icosahedron (tracked "signals") */
    var nodePositions = icoGeo.attributes.position.array;
    var nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    var nodeMat = new THREE.PointsMaterial({
      size: 0.22, map: dotTex, transparent: true, depthWrite: false,
      color: accent, blending: THREE.AdditiveBlending
    });
    var nodes = new THREE.Points(nodeGeo, nodeMat);
    group.add(nodes);

    /* Orbiting outer particles ("competitor network") */
    var outerCount = prefersSmall ? 26 : 46;
    var outerPos = new Float32Array(outerCount * 3);
    var radii = [];
    for (var i = 0; i < outerCount; i++) {
      var r = 3.4 + Math.random() * 2.1;
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos((Math.random() * 2) - 1);
      outerPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      outerPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      outerPos[i * 3 + 2] = r * Math.cos(phi);
      radii.push(r);
    }
    var outerGeo = new THREE.BufferGeometry();
    outerGeo.setAttribute("position", new THREE.BufferAttribute(outerPos, 3));
    var outerMat = new THREE.PointsMaterial({
      size: 0.1, map: dotTex, transparent: true, depthWrite: false,
      color: 0xF7F6F1, opacity: 0.65, blending: THREE.AdditiveBlending
    });
    var outerPoints = new THREE.Points(outerGeo, outerMat);
    group.add(outerPoints);

    /* Thin connective lines from a few outer particles back to the core */
    var connectGeo = new THREE.BufferGeometry();
    var connectVerts = [];
    for (var j = 0; j < outerCount; j += 4) {
      connectVerts.push(0, 0, 0, outerPos[j * 3], outerPos[j * 3 + 1], outerPos[j * 3 + 2]);
    }
    connectGeo.setAttribute("position", new THREE.Float32BufferAttribute(connectVerts, 3));
    var connectMat = new THREE.LineBasicMaterial({ color: accentDim, transparent: true, opacity: 0.18 });
    var connectLines = new THREE.LineSegments(connectGeo, connectMat);
    group.add(connectLines);

    /* Radar sweep plane */
    var sweepGeo = new THREE.CircleGeometry(2.9, 48, 0, Math.PI / 4);
    var sweepMat = new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.06, side: THREE.DoubleSide });
    var sweep = new THREE.Mesh(sweepGeo, sweepMat);
    sweep.rotation.x = Math.PI / 2;
    group.add(sweep);

    function resize() {
      var w = canvas.parentElement.clientWidth;
      var h = canvas.parentElement.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var targetRotX = 0, targetRotY = 0;
    window.addEventListener("mousemove", function (e) {
      targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.4;
    });

    var visible = true;
    document.addEventListener("visibilitychange", function () { visible = !document.hidden; });

    var clock = new THREE.Clock();
    var staticRender = reduceMotion;

    function animate() {
      requestAnimationFrame(animate);
      if (!visible) return;
      var t = clock.getElapsedTime();

      if (!staticRender) {
        group.rotation.y += 0.0022;
        group.rotation.y += (targetRotY - group.rotation.y) * 0.02;
        group.rotation.x += (targetRotX - group.rotation.x) * 0.02;
        sweep.rotation.z = t * 0.6;
        nodeMat.size = 0.22 + Math.sin(t * 1.6) * 0.03;
        group.position.y = Math.sin(t * 0.5) * 0.12;
      }

      try { renderer.render(scene, camera); } catch (err) { visible = false; canvas.style.display = "none"; }
      if (staticRender) staticRender = false; /* render once more then stop calling render each frame is fine perf-wise since scene is cheap */
    }
    animate();
  })();

})();
