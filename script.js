document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const html = document.documentElement;
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scroll-progress");
  const themeToggle = document.getElementById("theme-toggle");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const backTop = document.getElementById("back-to-top");
  const year = document.getElementById("year");

  /* ---------------- Theme ---------------- */
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  html.setAttribute("data-theme", savedTheme);

  function refreshThemeIcon() {
    const icon = themeToggle.querySelector("i");
    icon.className = savedTheme === "light"
      ? "fa-solid fa-sun"
      : "fa-solid fa-moon";
  }
  refreshThemeIcon();

  themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    const icon = themeToggle.querySelector("i");
    icon.classList.add("fa-spin");
    setTimeout(() => {
      icon.className = next === "light"
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";
    }, 180);
    setTimeout(() => icon.classList.remove("fa-spin"), 260);
  });

  /* ---------------- Mobile nav ---------------- */
  function closeMenu() {
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.querySelectorAll("span")[0].style.transform = "";
    hamburger.querySelectorAll("span")[1].style.opacity = "";
    hamburger.querySelectorAll("span")[2].style.transform = "";
  }

  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = open ? "translateY(6px) rotate(45deg)" : "";
    spans[1].style.opacity = open ? "0" : "1";
    spans[2].style.transform = open ? "translateY(-6px) rotate(-45deg)" : "";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  /* ---------------- Scroll state ---------------- */
  const updateScrollUI = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY;
    const total = doc.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (scrollTop / total) * 100 : 0;
    progress.style.width = `${pct}%`;

    navbar.classList.toggle("scrolled", scrollTop > 20);
    backTop.classList.toggle("show", scrollTop > 600);
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Active navigation ---------------- */
  const sections = [...document.querySelectorAll("main section[id]")];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add("active");
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

  sections.forEach(section => sectionObserver.observe(section));

  /* ---------------- Magnetic elements ---------------- */
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canHover) {
    document.querySelectorAll(".magnetic").forEach(el => {
      el.addEventListener("mousemove", e => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ---------------- 3D tilt cards ---------------- */
  if (canHover) {
    document.querySelectorAll(".tilt-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 9;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------------- Premium cursor ---------------- */
  if (canHover) {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    const label = document.querySelector(".cursor-label");
    const glow = document.querySelector(".mouse-glow");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener("mousemove", e => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      label.style.left = `${mouseX}px`;
      label.style.top = `${mouseY}px`;
    });

    const cursorLoop = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      glowX += (mouseX - glowX) * 0.075;
      glowY += (mouseY - glowY) * 0.075;

      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      glow.style.left = `${glowX}px`;
      glow.style.top = `${glowY}px`;

      requestAnimationFrame(cursorLoop);
    };
    cursorLoop();

    document.querySelectorAll("a, button, .project-feature, .skill-row, .tilt-card").forEach(el => {
      el.addEventListener("mouseenter", () => {
        ring.style.width = "56px";
        ring.style.height = "56px";
        ring.style.background = "rgba(100,241,197,.035)";
      });
      el.addEventListener("mouseleave", () => {
        ring.style.width = "36px";
        ring.style.height = "36px";
        ring.style.background = "transparent";
        label.style.opacity = "0";
      });
    });

    document.querySelectorAll("[data-cursor]").forEach(el => {
      el.addEventListener("mouseenter", () => {
        label.textContent = el.dataset.cursor.toUpperCase();
        label.style.opacity = "1";
      });
      el.addEventListener("mouseleave", () => {
        label.style.opacity = "0";
      });
    });
  }

  /* ---------------- Hero pointer parallax ---------------- */
  const heroStage = document.getElementById("hero-stage");
  if (canHover && heroStage) {
    heroStage.addEventListener("mousemove", e => {
      const r = heroStage.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      heroStage.querySelector(".terminal-card").style.transform =
        `rotateX(${y * -3}deg) rotateY(${x * 4}deg)`;
    });
    heroStage.addEventListener("mouseleave", () => {
      heroStage.querySelector(".terminal-card").style.transform = "";
    });
  }

  /* ---------------- Small accessibility helpers ---------------- */
  window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeMenu();
  });

  year.textContent = new Date().getFullYear();
});
