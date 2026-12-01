/* main.js — loader, navbar, cursor, particles, typing, counters,
   skill bars, reveal on scroll, testimonials, feedback form */
(function () {
  "use strict";

  /* ---------- Page Loader ---------- */
  var loader = document.getElementById("pageLoader");
  function hideLoader() {
    if (loader) {
      loader.classList.add("done");
      setTimeout(function () { loader.remove(); }, 700);
    }
  }
  window.addEventListener("load", function () { setTimeout(hideLoader, 900); });
  setTimeout(hideLoader, 4000); // safety fallback

  /* ---------- Scroll Progress ---------- */
  var progress = document.getElementById("scrollProgress");
  function updateProgress() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progress) progress.style.width = pct + "%";
  }

  /* ---------- Navbar: scrolled state, hide on scroll down ---------- */
  var navbar = document.getElementById("navbar");
  var lastY = 0;
  function updateNav() {
    var y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle("scrolled", y > 30);
      if (y > 300 && y > lastY && !navOpen) navbar.classList.add("hidden");
      else navbar.classList.remove("hidden");
    }
    lastY = y;
    updateProgress();
    setActiveLink();
  }

  /* ---------- Active nav link ---------- */
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = navAnchors
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function setActiveLink() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var currentId = sections[0] ? sections[0].id : null;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= pos) currentId = sections[i].id;
    }
    navAnchors.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
    });
  }

  /* ---------- Mobile drawer ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  var navOpen = false;

  function setNav(open) {
    navOpen = open;
    if (navLinks) navLinks.classList.toggle("open", open);
    if (navToggle) {
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    }
  }
  if (navToggle) navToggle.addEventListener("click", function () { setNav(!navOpen); });
  navAnchors.forEach(function (a) {
    a.addEventListener("click", function () { setNav(false); });
  });
  document.addEventListener("click", function (e) {
    if (navOpen && navbar && !navbar.contains(e.target)) setNav(false);
  });

  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  /* ---------- Custom cursor (fine pointers only) ---------- */
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var dot = document.getElementById("cursorDot");
  var ring = document.getElementById("cursorRing");

  if (finePointer && dot && ring) {
    document.body.classList.add("has-fine-pointer");
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + mx + "px," + my + "px) translate(-50%,-50%)";
    });
    (function ringLoop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%)";
      requestAnimationFrame(ringLoop);
    })();
    var hoverSel = "a, button, input, textarea, .glass-card, .chip";
    document.addEventListener("mouseover", function (e) {
      if (e.target.closest(hoverSel)) ring.classList.add("hovering");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest(hoverSel)) ring.classList.remove("hovering");
    });
  }

  /* ---------- Background particles ---------- */
  var canvas = document.getElementById("particles");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var parts = [];
    var W = 0, H = 0;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    function isDark() {
      return document.documentElement.getAttribute("data-theme") === "dark";
    }
    function initParticles() {
      parts = [];
      var count = Math.min(70, Math.floor(W / 22));
      for (var i = 0; i < count; i++) {
        parts.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 2 + 0.6,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          o: Math.random() * 0.4 + 0.15
        });
      }
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      var base = isDark() ? [212, 80, 96] : [128, 0, 32];
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + base[0] + "," + base[1] + "," + base[2] + "," + p.o + ")";
        ctx.fill();
        for (var j = i + 1; j < parts.length; j++) {
          var q = parts[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(" + base[0] + "," + base[1] + "," + base[2] + "," + (0.12 * (1 - dist / 110)) + ")";
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }
    window.addEventListener("resize", function () { resize(); initParticles(); });
    resize();
    initParticles();
    tick();
  }

  /* ---------- Typing effect ---------- */
  var typingEl = document.getElementById("typingText");
  var words = [];
  var wordIdx = 0, charIdx = 0, deleting = false;

  function setWords() {
    var d = window.getDict ? window.getDict() : null;
    words = d ? d.typingWords : ["meaningful experiences"];
    wordIdx = 0; charIdx = 0; deleting = false;
  }

  function typeLoop() {
    if (!typingEl || !words.length) return;
    var word = words[wordIdx];
    if (!deleting) {
      charIdx++;
      typingEl.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(typeLoop, 1900);
        return;
      }
    } else {
      charIdx--;
      typingEl.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
      }
    }
    setTimeout(typeLoop, deleting ? 40 : 90);
  }

  setWords();
  typeLoop();
  document.addEventListener("languagechange", function () {
    setWords();
    if (typingEl) typingEl.textContent = "";
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Counter animation ---------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1800;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll(".stat-number");
  if ("IntersectionObserver" in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          countObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { countObs.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- Skill bars ---------- */
  var skills = document.querySelectorAll(".skill");
  function fillSkill(skill) {
    var fill = skill.querySelector(".skill-fill");
    var pct = skill.querySelector(".skill-pct");
    var w = fill ? parseInt(fill.getAttribute("data-width"), 10) || 0 : 0;
    if (fill) fill.style.width = w + "%";
    if (pct) {
      var start = null;
      function stepPct(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1600, 1);
        pct.textContent = Math.round((1 - Math.pow(1 - p, 3)) * w) + "%";
        if (p < 1) requestAnimationFrame(stepPct);
      }
      requestAnimationFrame(stepPct);
    }
  }
  if ("IntersectionObserver" in window) {
    var skillObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          fillSkill(entry.target);
          skillObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    skills.forEach(function (el) { skillObs.observe(el); });
  } else {
    skills.forEach(fillSkill);
  }

  /* ---------- Testimonials (seeded, saved locally) ---------- */
  var LS_KEY = "rk-feedbacks";
  var testimonialsEl = document.getElementById("testimonials");

  var defaultTestimonials = [
    { name: "Mariam Adel", role: "Product Manager", stars: 5, key: "t1" },
    { name: "Omar Hassan", role: "Frontend Developer", stars: 5, key: "t2" },
    { name: "Nour Elsayed", role: "Team Lead — NTI", stars: 4, key: "t3" }
  ];

  var enTexts = {
    t1: "Rodina has a rare eye for detail. She turned our messy requirements into a clean, delightful interface our users genuinely enjoy.",
    t2: "Working with Rodina was seamless. Her handoffs were precise, her prototypes spoke for themselves, and her design system saved us weeks.",
    t3: "One of the most dedicated designers on the team. Curious, disciplined and always advocating for the user."
  };
  var arTexts = {
    t1: "رودينا تملك عينًا نادرة على التفاصيل. حوّلت متطلباتنا المبعثرة إلى واجهة أنيقة يستمتع بها مستخدمونا فعلًا.",
    t2: "العمل مع رودينا كان سلسًا. تسليماتها دقيقة، ونماذجها التفاعلية تتحدث عن نفسها، ونظام التصميم وفّر علينا أسابيع.",
    t3: "من أكثر المصممين التزامًا في الفريق. فضولية ومنضبطة وتدافع دائمًا عن المستخدم."
  };

  function loadSaved() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function starString(n) {
    var s = "";
    for (var i = 0; i < 5; i++) s += i < n ? "★" : "☆";
    return s;
  }

  function initials(name) {
    return name.trim().split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
  }

  function renderTestimonials() {
    if (!testimonialsEl) return;
    var ar = window.getLang && window.getLang() === "ar";
    var seedTexts = ar ? arTexts : enTexts;
    var roleLabel = ar ? "رأي" : "Feedback";
    var savedFeedbacks = loadSaved().filter(function (f) { return f.message; });

    var html = "";
    defaultTestimonials.forEach(function (t) {
      html += '<article class="testimonial glass-card reveal in">' +
        '<div class="testimonial-head">' +
        '<span class="testimonial-avatar">' + initials(t.name) + "</span>" +
        "<div><strong>" + t.name + '</strong><span class="muted">' + t.role + "</span></div>" +
        '</div><div class="stars">' + starString(t.stars) + "</div>" +
        "<p>" + seedTexts[t.key] + "</p></article>";
    });

    savedFeedbacks.forEach(function (f) {
      html += '<article class="testimonial glass-card reveal in">' +
        '<div class="testimonial-head">' +
        '<span class="testimonial-avatar">' + initials(f.name || "?") + "</span>" +
        "<div><strong>" + escapeHtml(f.name) + '</strong><span class="muted">' + (f.role ? escapeHtml(f.role) : roleLabel) + "</span></div>" +
        '</div><div class="stars">' + starString(5) + "</div>" +
        "<p>" + escapeHtml(f.message) + "</p></article>";
    });

    testimonialsEl.innerHTML = html;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  renderTestimonials();
  document.addEventListener("languagechange", renderTestimonials);

  /* ---------- Feedback form ---------- */
  var form = document.getElementById("feedbackForm");
  var status = document.getElementById("formStatus");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var role = form.role.value.trim();
      var message = form.message.value.trim();

      if (!name || !message) {
        if (status) {
          status.textContent = window.getDict ? window.getDict().formErr : "Please fill in your name and message.";
          status.className = "form-status err";
        }
        return;
      }

      var list = loadSaved();
      list.push({ name: name, role: role, message: message, at: Date.now() });
      try { localStorage.setItem(LS_KEY, JSON.stringify(list)); } catch (err) {}

      form.reset();
      renderTestimonials();
      if (status) {
        status.textContent = window.getDict ? window.getDict().formOk : "Thank you!";
        status.className = "form-status ok";
        setTimeout(function () { status.textContent = ""; status.className = "form-status"; }, 6000);
      }
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
