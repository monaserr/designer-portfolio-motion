// Mohamed Nasser — portfolio interactions
(function () {
  "use strict";

  /* Theme toggle (persisted) */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("mn-theme"); } catch (e) {}
  if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
  document.getElementById("themeBtn").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    this.textContent = next === "dark" ? "☀" : "☾";
    try { localStorage.setItem("mn-theme", next); } catch (e) {}
  });

  /* Mobile menu */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open"); burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  /* Scroll progress */
  var progress = document.getElementById("progress");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    /* Scroll-linked big-type drift: the two name lines slide apart as you scroll */
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var heroEl = document.querySelector(".hero");
      if (heroEl) heroEl.style.setProperty("--shift", Math.min(h.scrollTop, 700) * 0.09 + "px");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Scroll reveal with stagger for siblings */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target);
        setTimeout(function () { e.target.style.transitionDelay = "0ms"; }, 1200); }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(el);
  });

  /* Counters */
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      var target = +e.target.getAttribute("data-count"), start = null;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1300, 1);
        e.target.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach(function (c) { cio.observe(c); });

  /* Work list / grid toggle */
  var works = document.getElementById("works");
  document.querySelectorAll(".toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".toggle").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      works.className = "works " + btn.getAttribute("data-view") + "-view";
      works.querySelectorAll(".work").forEach(function (w) { w.classList.add("in"); });
    });
  });

  /* Custom cursor label over work items (fine pointers only) */
  var cursor = document.getElementById("cursor");
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener("mousemove", function (e) { x = e.clientX; y = e.clientY; });
    (function loop() {
      cx += (x - cx) * 0.16; cy += (y - cy) * 0.16;
      cursor.style.left = cx + "px"; cursor.style.top = cy + "px";
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll(".work").forEach(function (w) {
      w.addEventListener("mouseenter", function () { cursor.classList.add("on"); });
      w.addEventListener("mouseleave", function () { cursor.classList.remove("on"); });
    });
  }

  /* Accordion (one open at a time) */
  var items = document.querySelectorAll(".acc-item");
  function setItem(item, open) {
    var head = item.querySelector(".acc-head");
    var body = item.querySelector(".acc-body");
    var icon = item.querySelector(".acc-icon");
    head.setAttribute("aria-expanded", String(open));
    icon.textContent = open ? "−" : "+";
    body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
  }
  items.forEach(function (item, idx) {
    setItem(item, idx === 0);
    item.querySelector(".acc-head").addEventListener("click", function () {
      var isOpen = item.querySelector(".acc-head").getAttribute("aria-expanded") === "true";
      items.forEach(function (other) { setItem(other, false); });
      if (!isOpen) setItem(item, true);
    });
  });
  window.addEventListener("resize", function () {
    items.forEach(function (item) {
      if (item.querySelector(".acc-head").getAttribute("aria-expanded") === "true") setItem(item, true);
    });
  });

  /* Cairo local time */
  function updateTime() {
    var now = new Date();
    var short = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" }).format(now);
    var full = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Africa/Cairo" }).format(now);
    document.getElementById("localTime").textContent = short;
    document.getElementById("footerTime").textContent = full;
  }
  updateTime();
  setInterval(updateTime, 1000);

  /* Back to top */
  document.getElementById("toTop").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
