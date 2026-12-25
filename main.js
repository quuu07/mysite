(function () {
  "use strict";

  /* ---------- 1. 渲染作品卡片 ---------- */
  const grid = document.getElementById("workGrid");
  const works = Array.isArray(window.WORKS) ? window.WORKS : [];

  if (grid) {
    if (works.length === 0) {
      grid.innerHTML = '<p style="color:#8A857E">还没有发布作品。</p>';
    } else {
      const frag = document.createDocumentFragment();

      works.forEach((w, i) => {
        const a = document.createElement("a");
        a.className = "work-card reveal";
        a.href = "work.html?id=" + encodeURIComponent(w.id);
        a.style.transitionDelay = Math.min(i * 70, 350) + "ms";

        a.innerHTML =
          '<div class="work-cover">' +
            '<img src="' + w.cover + '" alt="' + w.title + '" loading="lazy">' +
          "</div>" +
          '<div class="work-body">' +
            (w.year ? '<div class="work-meta">' + w.year + "</div>" : "") +
            "<h3>" + w.title + "</h3>" +
            "<p>" + (w.summary || "") + "</p>" +
          "</div>";

        frag.appendChild(a);
      });

      grid.appendChild(frag);
    }
  }

  /* ---------- 2. 滚动入场动效 ---------- */
  const reveals = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- 3. 顶栏滚动状态 ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();