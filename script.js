/* =============================================================
   Yashaswi Aryan — Portfolio
   Interactions: hero word stagger, scroll reveals, filter, menu
   ============================================================= */

   (function () {
    "use strict";
  
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  
    /* ---------- Year ---------- */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  
    /* ---------- Hero word stagger ---------- */
    // Apply incremental animation-delay to each .word so they rise in sequence.
    const words = document.querySelectorAll(".hero-title .word");
    words.forEach((w, i) => {
      const delay = prefersReducedMotion ? 0 : 60 + i * 75;
      w.style.animationDelay = delay + "ms";
    });
  
    /* ---------- Mobile menu ---------- */
    const menuBtn = document.querySelector(".menu-btn");
    const nav = document.querySelector(".nav");
  
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        menuBtn.classList.toggle("is-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });
  
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("is-open");
          menuBtn.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
  
      // Close on outside click
      document.addEventListener("click", (e) => {
        if (!nav.classList.contains("is-open")) return;
        if (nav.contains(e.target) || menuBtn.contains(e.target)) return;
        nav.classList.remove("is-open");
        menuBtn.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    }
  
    /* ---------- Project filter ---------- */
    const filterPills = document.querySelectorAll(".filter-pill");
    const cards = document.querySelectorAll(".card[data-domain]");
  
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const filter = pill.dataset.filter;
  
        // Update pill state
        filterPills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-selected", String(active));
        });
  
        // Show/hide cards with a quick fade transition
        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.domain === filter;
          if (match) {
            card.classList.remove("is-hidden");
            card.style.opacity = "0";
            // Force reflow so the transition runs reliably
            // eslint-disable-next-line no-unused-expressions
            card.offsetHeight;
            card.style.transition = "opacity 280ms ease";
            card.style.opacity = "1";
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  
    /* ---------- Scroll-triggered reveal ---------- */
    const reveals = document.querySelectorAll(".reveal");
  
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    }
  
    /* ---------- Smooth scroll for in-page anchors ---------- */
    // (Relies on CSS scroll-behavior: smooth, but we also handle focus shift
    // for accessibility on jump targets.)
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id === "#" || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        // Let CSS handle the scroll; just move focus after a beat.
        window.setTimeout(() => {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }, 600);
      });
    });
  
    /* ---------- Subtle parallax on the ledger (desktop only) ---------- */
    // Tiny lift of the ledger as the user scrolls past the hero, to give the
    // signature element a sense of depth. Disabled on touch and reduced-motion.
    const ledger = document.querySelector(".ledger");
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  
    if (ledger && isFinePointer && !prefersReducedMotion) {
      let rafId = null;
      const onScroll = () => {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
          const rect = ledger.getBoundingClientRect();
          const viewportH = window.innerHeight;
          // Only animate while ledger is roughly in view
          if (rect.bottom < 0 || rect.top > viewportH) {
            rafId = null;
            return;
          }
          const progress = 1 - rect.top / viewportH; // 0 → 1 as it scrolls in
          const lift = Math.max(-6, Math.min(6, (progress - 0.5) * -10));
          ledger.style.transform = `translateY(${lift.toFixed(2)}px)`;
          rafId = null;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  })();