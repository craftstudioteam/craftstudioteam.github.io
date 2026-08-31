/* ============================================================
   CS LAUNCHER — UI engine (vanilla JS, zero deps)
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ---------- Animated background ---------- */
  function buildBackground() {
    var fx = document.createElement("div");
    fx.className = "bg-fx";
    fx.innerHTML =
      '<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>';
    document.body.prepend(fx);
    document.body.insertAdjacentHTML("afterbegin", '<div class="bg-grid"></div>');

    if (reduceMotion || isTouch) return; // skip sparks on mobile (less work)
    var sparkCount = 14;
    var html = "";
    for (var i = 0; i < sparkCount; i++) {
      var size = 6 + Math.random() * 9;
      html +=
        '<span class="spark" style="left:' +
        (Math.random() * 100) +
        "vw;width:" +
        size +
        "px;height:" +
        size +
        "px;animation-duration:" +
        (14 + Math.random() * 18) +
        "s;animation-delay:" +
        -Math.random() * 20 +
        's;border-radius:' +
        (Math.random() > 0.5 ? "2px" : "50%") +
        '"></span>';
    }
    document.body.insertAdjacentHTML("beforeend", html);
  }

  /* ---------- Shared chrome: navbar + mobile dock + footer ---------- */
  var PAGES = [
    { id: "home", label: "Home", href: "/", icon: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H10v7H6a2 2 0 0 1-2-2z"/>' },
    { id: "download", label: "Download", href: "/download/", icon: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>' },
    { id: "features", label: "Features", href: "/features/", icon: '<path d="m12 3 2.4 5.4L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.6-.6z"/>' },
    { id: "videos", label: "Videos", href: "/videos/", icon: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>' },
    { id: "team", label: "Team", href: "/team/", icon: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.2a3.2 3.2 0 0 1 0 5.8M17.5 20a5.5 5.5 0 0 0-2.6-4.7"/>' },
    { id: "notice", label: "Legal", href: "/notice/", icon: '<path d="M12 3 2 20h20z"/><path d="M12 10v4m0 3.5v.01"/>' },
    { id: "help", label: "Help", href: "/help/", icon: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.7-2 2-2 3.5"/><circle cx="12" cy="17.4" r=".4"/>' }
  ];

  var LOGO = "https://i.ibb.co/ccSzBW5P/file-00000000e1cc821195ed9a7324d2b765.png";

  function currentPage() {
    var p = (document.body.getAttribute("data-page") || "").trim();
    return p;
  }

  function iconSvg(path) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
      path +
      "</svg>"
    );
  }

  function buildChrome() {
    var active = currentPage();

    // top navbar
    var links = PAGES.map(function (p) {
      return (
        '<a href="' + p.href + '"' +
        (p.id === active ? ' class="active" aria-current="page"' : "") +
        ">" + p.label + "</a>"
      );
    }).join("");
    var nav =
      '<nav class="nav-top">' +
      '<a class="nav-brand" href="/"><img src="' + LOGO + '" alt="CS Launcher logo" loading="eager"/>' +
      '<span class="pix">CS LAUNCHER</span></a>' +
      '<div class="nav-links">' + links + "</div>" +
      '<a class="nav-cta" href="/download/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>Download</a>' +
      "</nav>";
    document.body.insertAdjacentHTML("afterbegin", nav);

    // mobile glass dock
    var dockItems = PAGES.map(function (p) {
      return (
        '<a href="' + p.href + '"' +
        (p.id === active ? ' class="active" aria-current="page"' : "") +
        ">" + iconSvg(p.icon) + "<span>" + p.label + "</span></a>"
      );
    }).join("");
    document.body.insertAdjacentHTML(
      "beforeend",
      '<nav class="dock" aria-label="Mobile navigation">' + dockItems + "</nav>"
    );

    // footer
    var footLinks = PAGES.map(function (p) {
      return '<a href="' + p.href + '">' + p.label + "</a>";
    }).join("");
    var footer =
      '<footer class="footer">' +
      '<div class="footer-brand"><img src="' + LOGO + '" alt="CS Launcher"/><span class="pix grad-text" style="font-size:1rem">CS LAUNCHER</span></div>' +
      '<div class="footer-links">' + footLinks +
      '<a href="https://discord.gg/bpgYQMA59D" target="_blank" rel="noopener">Discord</a>' +
      '<a href="https://www.youtube.com/@Craft-Studio-Official" target="_blank" rel="noopener">YouTube</a>' +
      '<a href="https://github.com/craftstudioteam" target="_blank" rel="noopener">GitHub</a></div>' +
      '<small>© 2026 Craft Studio Development Group. All Rights Reserved. CS Launcher is free & open-source under GNU GPLv3.</small>' +
      '<p class="disclaimer">NOT AN OFFICIAL MINECRAFT PRODUCT.<br/>NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.</p>' +
      "</footer>";
    document.body.insertAdjacentHTML("beforeend", footer);
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero word stagger ---------- */
  function initHeroWords() {
    document.querySelectorAll("[data-words]").forEach(function (el) {
      var words = (el.getAttribute("data-words") || el.textContent.trim()).split(" ");
      el.innerHTML = words
        .map(function (w, i) {
          return (
            '<span class="word" style="animation-delay:' + (0.15 + i * 0.09) + 's">' +
            w +
            "</span>"
          );
        })
        .join("&nbsp;");
    });
  }

  /* ---------- Spotlight cards (pointer follow, desktop only) ---------- */
  function initSpotlight() {
    if (isTouch) return;
    document.querySelectorAll(".spot").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  /* ---------- Count-up stats ---------- */
  function initCounters() {
    var nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length) return;
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var dec = (el.getAttribute("data-count").split(".")[1] || "").length;
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduceMotion) { el.textContent = target + suffix; return; }
      var start = null, dur = 1600;
      function step(ts) {
        if (!start) start = ts;
        var t = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(dec) + suffix;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { nodes.forEach(run); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Copy to clipboard ---------- */
  function initCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy");
        var done = function () { toast("✅ Link copied to clipboard!"); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
        } else { fallback(text); done(); }
      });
    });
    function fallback(text) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  var toastTimer = null;
  function toast(msg) {
    var t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }
  window.csToast = toast;

  /* ---------- GitHub download counts ---------- */
  function initDownloadCounts() {
    var els = document.querySelectorAll("[data-gh-count]");
    if (!els.length) return;
    var FALLBACK = { "v3.1": 4820, "v3": 9640, "v2": 12480, "v1": 13970 };
    els.forEach(function (el) {
      var tag = el.getAttribute("data-gh-count");
      var set = function (n) {
        el.textContent = n.toLocaleString("en-IN");
      };
      set(FALLBACK[tag] || 0);
      fetch("https://api.github.com/repos/craftstudioteam/CS-LAUNCHER-v3/releases")
        .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
        .then(function (rels) {
          var total = 0;
          rels.forEach(function (rel) {
            (rel.assets || []).forEach(function (a) { total += a.download_count || 0; });
          });
          if (total > 0) {
            var localExtra = 0;
            try { localExtra = parseInt(localStorage.getItem("cs_v3_extra_downloads") || "0", 10) || 0; } catch (e) {}
            set(total + localExtra);
          }
        })
        .catch(function () {});
    });
  }

  /* ---------- Video modal (lazy iframe on click) ---------- */
  function initVideos() {
    document.querySelectorAll("[data-video]").forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-video");
        var overlay = document.createElement("div");
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-label", "Video player");
        overlay.style.cssText =
          "position:fixed;inset:0;z-index:200;background:rgba(5,3,15,.82);backdrop-filter:blur(10px);" +
          "display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .3s;cursor:zoom-out;";
        overlay.innerHTML =
          '<div style="width:min(960px,100%);border-radius:18px;overflow:hidden;box-shadow:0 40px 100px -20px rgba(0,0,0,.9),0 0 60px -20px rgba(124,58,237,.7);border:1px solid rgba(255,255,255,.15);cursor:default">' +
          '<iframe class="video-frame" src="https://www.youtube-nocookie.com/embed/' + id +
          '?autoplay=1&modestbranding=1&rel=0" allow="autoplay;encrypted-media;fullscreen" allowfullscreen title="CS Launcher video"></iframe></div>';
        document.body.appendChild(overlay);
        requestAnimationFrame(function () { overlay.style.opacity = "1"; });
        var close = function () {
          overlay.style.opacity = "0";
          setTimeout(function () { overlay.remove(); }, 300);
        };
        overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
        document.addEventListener("keydown", function esc(e) {
          if (e.key === "Escape") { close(); document.removeEventListener("keydown", esc); }
        });
      });
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildBackground();
    buildChrome();
    initHeroWords();
    initReveal();
    initSpotlight();
    initCounters();
    initCopy();
    initDownloadCounts();
    initVideos();
  });
})();
