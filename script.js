document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement,
    body = document.body,
    topbar = document.getElementById("topbar"),
    progress = document.getElementById("progress-line"),
    year = document.getElementById("year"),
    consoleTime = document.getElementById("console-time"),
    bootOverlay = document.getElementById("boot-overlay"),
    bootLines = document.getElementById("boot-lines"),
    bootFill = document.getElementById("boot-fill"),
    bootReady = document.getElementById("boot-ready");
  const projects = {
    task: {
      no: "01",
      kicker: "LIVE WEB APP · PEAN STACK",
      title: "Task Manager",
      lead: "A full-stack task management application focused on authentication, task workflows and a responsive Angular interface.",
      cards: [
        ["PROBLEM", "Keep tasks, status, priority and due dates in one place."],
        [
          "BACKEND",
          "Express REST API with JWT authentication and Sequelize ORM.",
        ],
        ["DATABASE", "PostgreSQL schema with structured data access."],
        ["FRONTEND", "Angular UI for creating, updating and tracking tasks."],
      ],
      tags: ["Angular", "Node.js", "Express", "PostgreSQL", "Sequelize", "JWT"],
      live: "https://task-manager-sooty-omega.vercel.app/login",
      repo: "https://github.com/Arshadlii/task-manager",
      note: "The current portfolio can only use your profile URL here because the exact Task Manager repository URL has not been supplied.",
    },
    campus: {
      no: "02",
      kicker: "COLLEGE PROJECT · MERN + LEAFLET",
      title: "Campus Navigation",
      lead: "An interactive navigation system designed to make finding rooms and campus locations easier.",
      cards: [
        [
          "PROBLEM",
          "Students can lose time searching for buildings and rooms.",
        ],
        ["MAP", "Leaflet-powered interactive map experience."],
        ["STACK", "React, Node.js, Express and MongoDB."],
        ["FOCUS", "Practical location discovery and a responsive interface."],
      ],
      tags: ["React", "Node.js", "Express", "MongoDB", "Leaflet"],
      live: "",
      repo: "https://github.com/Arshadlii",
      note: "Replace this profile URL with the exact Campus Navigation repository when you have it.",
    },
    ward: {
      no: "03",
      kicker: "IN PROGRESS · DIGITAL WARD PLATFORM",
      title: "WardConnect",
      lead: "A multi-module digital platform designed to connect residents with services across a local ward.",
      cards: [
        [
          "SCOPE",
          "Community services, commerce, education, health, civic requests and dashboards.",
        ],
        [
          "BACKEND",
          "Node.js / Express REST APIs with PostgreSQL and Sequelize.",
        ],
        ["FRONTEND", "Angular-based service interfaces and dashboards."],
        [
          "STATUS",
          "In progress — continuing module integration and platform development.",
        ],
      ],
      tags: [
        "Angular",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Sequelize",
        "REST APIs",
      ],
      live: "",
      repo: "https://github.com/hariprasadvi/ward-connect.git",
      note: "Keep this repository only if it is the project repository you want recruiters to inspect.",
    },
  };
  const savedTheme = localStorage.getItem("arshad-theme") || "dark";
  html.setAttribute("data-theme", savedTheme);
  function updateThemeIcon() {
    document.querySelector("#theme-toggle i").className =
      html.getAttribute("data-theme") === "light"
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";
  }
  updateThemeIcon();
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("arshad-theme", next);
    updateThemeIcon();
  });
  const bootMessages = [
    ["loading kernel", "OK"],
    ["initializing portfolio", "OK"],
    ["checking projects", "03 FOUND"],
    ["connecting links", "ONLINE"],
    ["starting ARSHAD.OS", "READY"],
  ];
  let bootIndex = 0;
  function bootStep() {
    if (bootIndex >= bootMessages.length) {
      bootReady.classList.add("show");
      setTimeout(() => bootOverlay.classList.add("done"), 550);
      return;
    }
    const [label, state] = bootMessages[bootIndex],
      line = document.createElement("div");
    line.className = "boot-line";
    line.innerHTML = `> ${label} <b>${state}</b>`;
    bootLines.appendChild(line);
    bootIndex++;
    bootFill.style.width = `${(bootIndex / bootMessages.length) * 100}%`;
    setTimeout(bootStep, 170);
  }
  setTimeout(bootStep, 280);
  function tickClock() {
    const d = new Date();
    consoleTime.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
      .map((v) => String(v).padStart(2, "0"))
      .join(":");
  }
  tickClock();
  setInterval(tickClock, 1000);
  year.textContent = new Date().getFullYear();
  function updateScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    topbar.classList.toggle("scrolled", scrollY > 18);
  }
  updateScroll();
  addEventListener("scroll", updateScroll, { passive: true });
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  const navLinks = [...document.querySelectorAll(".topnav a")];
  const navObs = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting)
          navLinks.forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + e.target.id,
            ),
          );
      }),
    { rootMargin: "-45% 0px -45% 0px" },
  );
  document
    .querySelectorAll("main section[id]")
    .forEach((s) => navObs.observe(s));
  const menuBtn = document.getElementById("menu-btn"),
    topnav = document.getElementById("topnav");
  function closeMenu() {
    topnav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    const s = menuBtn.querySelectorAll("span");
    s[0].style.transform = "";
    s[1].style.opacity = "";
    s[2].style.transform = "";
  }
  menuBtn.addEventListener("click", () => {
    const o = topnav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(o));
    const s = menuBtn.querySelectorAll("span");
    s[0].style.transform = o ? "translateY(6px) rotate(45deg)" : "";
    s[1].style.opacity = o ? "0" : "";
    s[2].style.transform = o ? "translateY(-6px) rotate(-45deg)" : "";
  });
  navLinks.forEach((a) => a.addEventListener("click", closeMenu));
  const finePointer = matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (finePointer) {
    const dot = document.querySelector(".cursor-dot"),
      ring = document.querySelector(".cursor-ring"),
      chip = document.getElementById("cursor-chip"),
      light = document.querySelector(".cursor-light");
    let mx = innerWidth / 2,
      my = innerHeight / 2,
      rx = mx,
      ry = my,
      lx = mx,
      ly = my;
    addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
      chip.style.left = mx + "px";
      chip.style.top = my + "px";
    });
    function loop() {
      rx += (mx - rx) * 0.17;
      ry += (my - ry) * 0.17;
      lx += (mx - lx) * 0.07;
      ly += (my - ly) * 0.07;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      light.style.left = lx + "px";
      light.style.top = ly + "px";
      requestAnimationFrame(loop);
    }
    loop();
    document
      .querySelectorAll("a,button,.project-row,.stack-group,.arch-node")
      .forEach((el) => {
        el.addEventListener("mouseenter", () => {
          ring.style.width = "54px";
          ring.style.height = "54px";
          ring.style.background = "rgba(154,252,107,.025)";
        });
        el.addEventListener("mouseleave", () => {
          ring.style.width = "34px";
          ring.style.height = "34px";
          ring.style.background = "transparent";
          chip.style.opacity = "0";
        });
      });
    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        chip.textContent = el.dataset.cursor.toUpperCase();
        chip.style.opacity = "1";
      });
      el.addEventListener("mouseleave", () => (chip.style.opacity = "0"));
    });
    const con = document.getElementById("console");
    con.addEventListener("mousemove", (e) => {
      const r = con.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      con.style.transform = `perspective(1000px) rotateX(${y * -3}deg) rotateY(${x * 4}deg)`;
    });
    con.addEventListener("mouseleave", () => (con.style.transform = ""));
   document.querySelectorAll(".magnetic").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();

    const x = (e.clientX - r.left - r.width / 2) * 0.08;
    const y = (e.clientY - r.top - r.height / 2) * 0.08;

    el.style.transform = `translate(${x}px, ${y}px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "translate(0, 0)";
  });
});
  }
  const palette = document.getElementById("command-palette"),
    paletteBackdrop = document.getElementById("palette-backdrop"),
    input = document.getElementById("command-input"),
    items = [...document.querySelectorAll("#palette-items button")];
  let selected = 0;
  function openPalette() {
    palette.classList.add("open");
    paletteBackdrop.classList.add("open");
    body.classList.add("modal-open");
    input.value = "";
    selected = 0;
    refreshPalette();
    setTimeout(() => input.focus(), 60);
  }
  function closePalette() {
    palette.classList.remove("open");
    paletteBackdrop.classList.remove("open");
    body.classList.remove("modal-open");
  }
  function refreshPalette() {
    const q = input.value.toLowerCase().trim(),
      shown = items.filter((i) => i.textContent.toLowerCase().includes(q));
    items.forEach((i) => {
      i.style.display = i.textContent.toLowerCase().includes(q)
        ? "grid"
        : "none";
      i.classList.remove("selected");
    });
    if (shown.length)
      shown[Math.min(selected, shown.length - 1)].classList.add("selected");
  }
  function runCommand(a) {
    closePalette();
    if (a === "projects")
      document
        .getElementById("projects")
        .scrollIntoView({ behavior: "smooth" });
    if (a === "about")
      document.getElementById("about").scrollIntoView({ behavior: "smooth" });
    if (a === "github")
      open("https://github.com/Arshadlii", "_blank", "noopener");
    if (a === "linkedin")
      open(
        "https://www.linkedin.com/in/arshad-ali-1565b8255/",
        "_blank",
        "noopener",
      );
    if (a === "email") location.href = "mailto:ranuarshad@gmail.com";
    if (a === "theme") document.getElementById("theme-toggle").click();
  }
  document
    .getElementById("command-open")
    .addEventListener("click", openPalette);
  document
    .getElementById("floating-command")
    .addEventListener("click", openPalette);
  paletteBackdrop.addEventListener("click", closePalette);
  input.addEventListener("input", () => {
    selected = 0;
    refreshPalette();
  });
  items.forEach((i) =>
    i.addEventListener("click", () => runCommand(i.dataset.action)),
  );
  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palette.classList.contains("open") ? closePalette() : openPalette();
    }
    if (e.key === "Escape") {
      closePalette();
      closeInspector();
      closeMenu();
    }
    if (palette.classList.contains("open")) {
      const shown = items.filter((i) => i.style.display !== "none");
      if (!shown.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selected = (selected + 1) % shown.length;
        refreshPalette();
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        selected = (selected - 1 + shown.length) % shown.length;
        refreshPalette();
      }
      if (e.key === "Enter") {
        e.preventDefault();
        runCommand(shown[selected]?.dataset.action);
      }
    }
  });
  const inspector = document.getElementById("inspector"),
    inspectorBackdrop = document.getElementById("inspector-backdrop"),
    inspectorBody = document.getElementById("inspector-body"),
    inspectorKicker = document.getElementById("inspector-kicker");
  function openInspector(k) {
    const p = projects[k];
    inspectorKicker.textContent = `${p.no} / ${p.kicker}`;
    inspectorBody.innerHTML = `<div class="inspector-number">PROJECT ${p.no}</div><h3>${p.title}</h3><p class="inspector-lead">${p.lead}</p><div class="inspector-grid">${p.cards.map((c) => `<div class="inspector-card"><span>${c[0]}</span><p>${c[1]}</p></div>`).join("")}</div><div class="inspector-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div><div class="inspector-actions">${p.live ? `<a class="primary" href="${p.live}" target="_blank" rel="noreferrer">LIVE DEMO <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ""}<a href="${p.repo}" target="_blank" rel="noreferrer">GITHUB <i class="fa-brands fa-github"></i></a></div><p class="inspector-note">// ${p.note}</p>`;
    inspector.classList.add("open");
    inspectorBackdrop.classList.add("open");
    inspector.setAttribute("aria-hidden", "false");
    body.classList.add("modal-open");
  }
  function closeInspector() {
    inspector.classList.remove("open");
    inspectorBackdrop.classList.remove("open");
    inspector.setAttribute("aria-hidden", "true");
    body.classList.remove("modal-open");
  }
  document
    .querySelectorAll(".project-open")
    .forEach((b) =>
      b.addEventListener("click", () => openInspector(b.dataset.project)),
    );
  document
    .getElementById("inspector-close")
    .addEventListener("click", closeInspector);
  inspectorBackdrop.addEventListener("click", closeInspector);
});

