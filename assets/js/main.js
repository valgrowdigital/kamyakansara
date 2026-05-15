// Kamya Kansra — portfolio interactions
// Sticky nav · scroll reveal · per-row scroll progress for the work index ·
// floating hover-preview thumbnail. Honors prefers-reduced-motion.

(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky nav border on scroll ---------- */
  const nav = document.querySelector("[data-nav]");
  if (nav) {
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Scroll reveal (fade-up) ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- Work index: per-row scroll progress (--p) ---------- */
  const rows = document.querySelectorAll(".work-list__item");
  if (rows.length && !prefersReduced) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      rows.forEach((row) => {
        const rect = row.getBoundingClientRect();
        // Map row top from 0.92*vh (just entering) → 0.25*vh (settled) into 0 → 1
        const start = vh * 0.92;
        const end = vh * 0.25;
        const t = (start - rect.top) / (start - end);
        const p = Math.max(0, Math.min(1, t));
        row.style.setProperty("--p", p.toFixed(3));
      });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  } else if (rows.length) {
    rows.forEach((row) => row.style.setProperty("--p", "1"));
  }

  /* ---------- Work index: floating hover preview ---------- */
  const links = document.querySelectorAll(".work-list__link[data-preview]");
  if (links.length && !prefersReduced && window.matchMedia("(hover: hover)").matches) {
    const preview = document.createElement("figure");
    preview.className = "work-preview";
    preview.setAttribute("aria-hidden", "true");
    const img = document.createElement("img");
    img.alt = "";
    img.loading = "eager";
    preview.appendChild(img);
    document.body.appendChild(preview);

    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;
    let rafId = null;
    let halfW = 0, halfH = 0;
    const measure = () => {
      const r = preview.getBoundingClientRect();
      halfW = r.width / 2;
      halfH = r.height / 2;
    };
    measure();
    window.addEventListener("resize", measure);

    const tick = () => {
      // smooth follow — easing keeps it from feeling jittery
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      preview.style.transform = `translate3d(${curX - halfW}px, ${curY - halfH}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      mouseX = e.clientX + 80;            // offset so it floats to the right of the cursor
      mouseY = e.clientY;
      if (!rafId) tick();
    };

    links.forEach((link) => {
      const src = link.getAttribute("data-preview");
      // preload
      const pre = new Image();
      pre.src = src;

      link.addEventListener("mouseenter", () => {
        img.src = src;
        // initialize position to current mouse so it doesn't fly in from 0,0
        curX = mouseX; curY = mouseY;
        preview.classList.add("is-visible");
      });
      link.addEventListener("mouseleave", () => {
        preview.classList.remove("is-visible");
      });
    });

    document.addEventListener("mousemove", onMove, { passive: true });
  }
})();
