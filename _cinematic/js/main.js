/* ==========================================================================
   RIVAL / ANALYTICS — scroll engine
   Lenis smooth scroll + GSAP ScrollTrigger + canvas frame-sequence scrub
   ========================================================================== */

(function () {
  "use strict";

  gsap.registerPlugin(ScrollTrigger);

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Frame sequence — lazy-loading canvas scrubber
  ------------------------------------------------------------------ */

  function FrameSequence(canvas, spec) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.spec = spec;
    this.images = new Array(spec.count);
    this.loaded = new Array(spec.count);
    this.current = 0;
    this.lastDrawn = -1;
    this.onprogress = null;
    this._resize = this.resize.bind(this);
    window.addEventListener("resize", this._resize);
    this.resize();
  }

  FrameSequence.prototype.src = function (i) {
    var n = String(i + 1);
    while (n.length < this.spec.pad) n = "0" + n;
    return this.spec.dir + "/frame_" + n + "." + this.spec.ext;
  };

  FrameSequence.prototype.load = function (from, to, done) {
    var self = this;
    var pending = 0, finished = 0, total = 0;
    from = Math.max(0, from);
    to = Math.min(this.spec.count - 1, to);
    for (var i = from; i <= to; i++) if (!this.images[i]) total++;
    if (total === 0) { if (done) done(); return; }

    function tick() {
      finished++;
      if (self.onprogress) self.onprogress(finished / total);
      if (finished === total && done) done();
    }

    for (var j = from; j <= to; j++) {
      (function (idx) {
        if (self.images[idx]) return;
        var img = new Image();
        self.images[idx] = img;
        img.onload = function () {
          self.loaded[idx] = true;
          if (idx === self.current) self.draw(idx, true);
          tick();
        };
        img.onerror = tick;
        img.src = self.src(idx);
        pending++;
      })(j);
    }
  };

  FrameSequence.prototype.nearestLoaded = function (i) {
    if (this.loaded[i]) return i;
    for (var d = 1; d < this.spec.count; d++) {
      if (this.loaded[i - d]) return i - d;
      if (this.loaded[i + d]) return i + d;
    }
    return -1;
  };

  FrameSequence.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    // canvas resize resets context state, so re-apply scaling quality
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = "high";
    this.lastDrawn = -1;
    this.draw(this.current, true);
  };

  FrameSequence.prototype.draw = function (i, force) {
    // self-heal if the canvas was laid out after init (e.g. background tab)
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var want = Math.round(this.canvas.clientWidth * dpr);
    if (want && this.canvas.width !== want) { this.resize(); return; }
    var idx = this.nearestLoaded(i);
    if (idx < 0) return;
    if (!force && idx === this.lastDrawn) return;
    var img = this.images[idx];
    var cw = this.canvas.width, ch = this.canvas.height;
    var iw = img.naturalWidth, ih = img.naturalHeight;
    if (!iw || !ih || !cw || !ch) return;
    // cover-fit on landscape; contain-fit on narrow viewports so the slab
    // stays a floating object instead of a wall of cropped UI (void is black,
    // so the letterbox is invisible)
    var scale = (cw / ch < 1.25)
      ? Math.min(cw / iw, ch / ih) * 1.08
      : Math.max(cw / iw, ch / ih);
    var dw = iw * scale, dh = ih * scale;
    var dx = (cw - dw) / 2, dy = (ch - dh) / 2;
    this.ctx.fillStyle = "#070605";
    this.ctx.fillRect(0, 0, cw, ch);
    this.ctx.drawImage(img, dx, dy, dw, dh);
    this.lastDrawn = idx;
  };

  FrameSequence.prototype.seek = function (progress) {
    var i = Math.round(progress * (this.spec.count - 1));
    i = Math.max(0, Math.min(this.spec.count - 1, i));
    this.current = i;
    this.draw(i);
  };

  /* ------------------------------------------------------------------
     Setup sequences from the manifest
  ------------------------------------------------------------------ */

  var M = window.FRAME_MANIFEST || {};
  var seqs = {};

  function makeSeq(key, canvasId) {
    var spec = M[key];
    var canvas = document.getElementById(canvasId);
    if (!spec || !spec.count || !canvas) return null;
    return new FrameSequence(canvas, spec);
  }

  seqs.hero = makeSeq("hero", "canvasHero");
  seqs.macro = makeSeq("macro", "canvasMacro");
  seqs.exploded = makeSeq("exploded", "canvasEngine");

  /* ------------------------------------------------------------------
     Preloader — loads the full hero sequence before reveal
  ------------------------------------------------------------------ */

  var preloader = document.getElementById("preloader");
  var fill = document.getElementById("preloaderFill");
  var pct = document.getElementById("preloaderPct");

  function setProgress(p) {
    var v = Math.round(p * 100);
    fill.style.width = v + "%";
    pct.textContent = v;
  }

  function finishPreload() {
    setProgress(1);
    setTimeout(function () {
      preloader.classList.add("is-done");
      document.getElementById("nav").classList.add("is-in");
      introTimeline();
      // Background-load the other two sequences after the hero is up.
      if (seqs.macro) seqs.macro.load(0, seqs.macro.spec.count - 1);
      if (seqs.exploded) seqs.exploded.load(0, seqs.exploded.spec.count - 1);
    }, 350);
  }

  if (seqs.hero) {
    seqs.hero.onprogress = setProgress;
    seqs.hero.load(0, seqs.hero.spec.count - 1, finishPreload);
  } else {
    // No frames yet — degrade gracefully.
    setProgress(1);
    finishPreload();
  }

  /* ------------------------------------------------------------------
     Lenis smooth scroll wired into GSAP's ticker
  ------------------------------------------------------------------ */

  // Lenis runs for everyone: scrub motion is 1:1 user-driven, so it does not
  // fall under reduced-motion's autonomous-animation concerns. The media query
  // still disables looping effects (grain, pulses) in CSS.
  var lenis = new Lenis({
    duration: 1.25,
    easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    smoothWheel: true
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);

  // Anchor links route through Lenis (or jump natively under reduced motion)
  document.querySelectorAll("[data-nav]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var href = a.getAttribute("href");
      if (href && href.charAt(0) === "#") {
        e.preventDefault();
        lenis.scrollTo(href, { offset: 0, duration: 1.6 });
      }
    });
  });

  // Debug / verification handle
  window.__rival = { lenis: lenis, seqs: seqs, reduced: REDUCED };

  // Nav backdrop after leaving hero
  var nav = document.getElementById("nav");
  ScrollTrigger.create({
    start: "top -60",
    onUpdate: function (self) {
      nav.classList.toggle("is-scrolled", self.scroll() > 60);
    }
  });

  /* ------------------------------------------------------------------
     Intro — "RIVAL ANALYTICS" tracking in
  ------------------------------------------------------------------ */

  function introTimeline() {
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to("#heroEyebrow", { opacity: 1, duration: 1.2 }, 0.1)
      .to("[data-track]", {
        opacity: 1,
        letterSpacing: "0.06em",
        duration: 2.0,
        ease: "power4.out",
        stagger: 0.18
      }, 0.25)
      .to("#heroSub", { opacity: 1, duration: 1.4 }, "-=1.0")
      .to("#scrollCue", { opacity: 1, duration: 1.2 }, "-=0.8");
  }

  /* ------------------------------------------------------------------
     01 · HERO — scrub the 360° orbit, title parallax out
  ------------------------------------------------------------------ */

  // The orbit loops seamlessly, so phase-shift it: at rest the slab sits at a
  // dramatic 3/4 angle instead of face-on fighting the headline for contrast.
  var HERO_PHASE = 0.15;

  var heroST = ScrollTrigger.create({
    trigger: "#hero",
    start: "top top",
    end: "+=280%",
    pin: ".hero__pin",
    scrub: 0.8,
    onUpdate: function (self) {
      if (seqs.hero) seqs.hero.seek((self.progress + HERO_PHASE) % 1);
    }
  });
  if (seqs.hero) seqs.hero.seek(HERO_PHASE);

  gsap.to(".hero__content", {
    opacity: 0,
    y: -90,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "+=120%",
      scrub: 0.6
    }
  });

  gsap.to("#scrollCue", {
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "+=30%",
      scrub: true
    }
  });

  /* ------------------------------------------------------------------
     02 · STORY — line masks + reveals
  ------------------------------------------------------------------ */

  gsap.utils.toArray(".story__ln").forEach(function (ln, i) {
    gsap.from(ln, {
      yPercent: 110,
      duration: 1.1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ln,
        start: "top 88%",
        toggleActions: "play none none reverse"
      },
      delay: i * 0.08
    });
  });

  gsap.utils.toArray(".reveal").forEach(function (el) {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none reverse"
      }
    });
  });

  /* ------------------------------------------------------------------
     03 · MACRO — scrub fly-through, captions step through thirds
  ------------------------------------------------------------------ */

  var macroCaptions = gsap.utils.toArray(".macro__caption");
  var macroDots = gsap.utils.toArray(".macro__progress span");
  var macroStep = -1;

  function setMacroStep(step) {
    if (step === macroStep) return;
    macroStep = step;
    macroCaptions.forEach(function (c, i) {
      gsap.to(c, {
        autoAlpha: i === step ? 1 : 0,
        y: i === step ? 0 : (i < step ? -34 : 34),
        duration: 0.55,
        ease: "power2.out",
        overwrite: "auto"
      });
    });
    macroDots.forEach(function (d, i) {
      d.classList.toggle("is-active", i === step);
    });
  }

  ScrollTrigger.create({
    trigger: "#macro",
    start: "top top",
    end: "+=300%",
    pin: ".macro__pin",
    scrub: 0.8,
    onUpdate: function (self) {
      if (seqs.macro) seqs.macro.seek(self.progress);
      var step = Math.min(2, Math.floor(self.progress * 3));
      setMacroStep(step);
    },
    onEnter: function () { setMacroStep(0); },
    onLeaveBack: function () { setMacroStep(-1); }
  });

  /* ------------------------------------------------------------------
     04 · ENGINE — scrub exploded assembly, five spec callouts
  ------------------------------------------------------------------ */

  var specEls = gsap.utils.toArray(".engine__spec");
  var specStep = -1;

  function setSpecStep(step) {
    if (step === specStep) return;
    specStep = step;
    specEls.forEach(function (s, i) {
      gsap.to(s, {
        autoAlpha: i === step ? 1 : 0,
        x: i === step ? 0 : (i < step ? -26 : 26),
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto"
      });
    });
  }

  ScrollTrigger.create({
    trigger: "#engine",
    start: "top top",
    end: "+=380%",
    pin: ".engine__pin",
    scrub: 0.8,
    onUpdate: function (self) {
      if (seqs.exploded) seqs.exploded.seek(self.progress);
      var step = Math.min(4, Math.floor(self.progress * 5));
      setSpecStep(step);
    },
    onEnter: function () { setSpecStep(0); },
    onLeaveBack: function () { setSpecStep(-1); }
  });

  gsap.from(".engine__head", {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#engine",
      start: "top 60%",
      toggleActions: "play none none reverse"
    }
  });

  /* ------------------------------------------------------------------
     06 · Waitlist form
  ------------------------------------------------------------------ */

  var form = document.getElementById("waitlistForm");
  var email = document.getElementById("waitlistEmail");
  var done = document.getElementById("waitlistDone");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = (email.value || "").trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!ok) {
      gsap.fromTo(form, { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      email.focus();
      return;
    }
    done.classList.add("is-shown");
    gsap.killTweensOf(form);
    gsap.set(form, { opacity: 0.35 });
    form.style.pointerEvents = "none";
  });

  // Refresh triggers once fonts/layout settle
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
