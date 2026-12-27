(() => {
  "use strict";
  const data = window.PORTFOLIO;
  const $ = (selector) => document.querySelector(selector);
  const el = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const addTags = (items) => {
    const wrap = el("div", "tags");
    items.forEach(item => wrap.append(el("span", "tag", item)));
    return wrap;
  };
  const externalLink = (text, href, cls = "button secondary") => {
    const link = el("a", cls, text);
    link.href = href;
    if (href.startsWith("https://")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    return link;
  };
  const themeToggle = $("#theme-toggle");
  function themeLabel() {
    if (!themeToggle) return;
    const dark = document.documentElement.dataset.theme !== "light";
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    $("#theme-icon").textContent = dark ? "☀" : "☾";
    themeToggle.querySelector(".theme-text").textContent = dark ? "Light" : "Dark";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#101419" : "#f4f6f3");
  }
  themeLabel();
  themeToggle?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ms-theme", next); } catch {}
    themeLabel();
  });

  // Dedicated public résumé uses the same content data.
  if ($("#resume-content")) {
    const root = $("#resume-content");
    root.append(el("h1", "", data.person.name), el("p", "", data.person.title), el("p", "", data.person.location));
    const links = el("p", "");
    links.append(externalLink("GitHub", data.person.github, "text-link"), document.createTextNode(" · "), externalLink("LinkedIn", data.person.linkedin, "text-link"));
    if (data.person.email) links.append(document.createTextNode(" · "), externalLink(data.person.email, "mailto:" + data.person.email, "text-link"));
    root.append(links, el("h2", "", "Professional profile"), el("p", "", data.person.summary));
    for (const type of ["Experience", "Education"]) {
      root.append(el("h2", "", type));
      data.timeline.filter(i => i.type === type).forEach(i => {
        const part = el("div", "resume-section");
        part.append(el("h3", "", i.title), el("p", "", i.org + " | " + i.dates + " | " + i.place), el("p", "", i.description));
        if (i.points.length) {
          const ul = el("ul", "");
          i.points.forEach(p => ul.append(el("li", "", p)));
          part.append(ul);
        }
        root.append(part);
      });
    }
    root.append(el("h2", "", "Selected projects"));
    data.projects.filter(p => p.featured).forEach(p => {
      const part = el("div", "resume-section");
      part.append(el("h3", "", p.title), el("p", "", p.summary + " " + p.status + "."));
      root.append(part);
    });
    root.append(el("h2", "", "Skills"));
    data.skills.forEach(s => root.append(el("p", "", s.title + ": " + s.items.join(", "))));
    root.append(el("h2", "", "Training credentials"));
    data.credentials.forEach(c => root.append(el("p", "", c.title + " — " + c.issuer + " (" + c.date + ")")));
    root.append(el("h2", "", "Languages"), el("p", "", data.languages.map(l => l.name + " (" + l.level + ")").join(" · ")));
    $("#print-resume").addEventListener("click", () => window.print());
    return;
  }

  $("#about-summary").textContent = data.person.summary;
  $("#project-total").textContent = data.projects.length;
  $("#credential-total").textContent = data.credentials.length;
  $("#year").textContent = new Date().getFullYear();

  const nav = $("#site-nav");
  const menu = $(".menu-toggle");
  function closeMenu() {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
  }
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menu.focus(); } });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          nav.querySelectorAll("a").forEach(a => {
            const match = a.getAttribute("href") === "#" + entry.target.id;
            a.classList.toggle("active", match);
            if (match) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
          });
        }
      });
    }, {rootMargin:"-20% 0px -65% 0px"});
    document.querySelectorAll("main section[id]").forEach(s => observer.observe(s));
  }

  function renderTimeline(filter = "All") {
    const target = $("#timeline");
    target.replaceChildren();
    data.timeline.filter(i => filter === "All" || i.type === filter).forEach(i => {
      const article = el("article", "timeline-entry");
      const date = el("div", "timeline-date");
      date.append(el("span", "type", i.type), document.createTextNode(i.dates));
      const body = el("div", "timeline-body");
      body.append(el("h3", "", i.title), el("div", "timeline-org", i.org), el("div", "timeline-place", i.place), el("p", "", i.description));
      if (i.points.length) {
        const list = el("ul", "");
        i.points.forEach(p => list.append(el("li", "", p)));
        body.append(list);
      }
      article.append(date, body); target.append(article);
    });
  }
  renderTimeline();
  $("#timeline-filters").addEventListener("click", event => {
    const btn = event.target.closest("button[data-timeline]");
    if (!btn) return;
    $("#timeline-filters").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    renderTimeline(btn.dataset.timeline);
  });

  const art = {"Engineering":"CAD","AI & data":"ƒ(x)","Desktop software":">_","Games & interactive":"[+]"}; 
  const unique = ["All", ...new Set(data.projects.map(p => p.category))];
  const filters = $("#project-filters");
  let activeCategory = "All";
  unique.forEach(c => {
    const button = el("button", "", c);
    button.type = "button"; button.dataset.category = c; button.setAttribute("aria-pressed", String(c === "All"));
    filters.append(button);
  });
  const search = $("#project-search"), featured = $("#featured-only"), grid = $("#project-grid");
  function renderProjects() {
    const query = search.value.trim().toLowerCase();
    const matches = data.projects.filter(p => (activeCategory === "All" || p.category === activeCategory) && (!featured.checked || p.featured) && (!query || [p.title,p.category,p.summary,p.detail,p.tags.join(" ")].join(" ").toLowerCase().includes(query)));
    grid.replaceChildren();
    matches.forEach(p => {
      const card = el("button", "project-card");
      card.type = "button"; card.dataset.project = p.id; card.setAttribute("aria-label", "View case study: " + p.title);
      const visual = el("div", "project-art");
      if (p.images?.length) {
        const image = el("img", ""); image.src = p.images[0].src; image.alt = p.images[0].alt; image.loading = "lazy"; visual.append(image);
      } else {
        const symbol = el("span", "art-symbol", art[p.category] || "{ }");
        symbol.setAttribute("aria-hidden", "true"); visual.append(symbol);
      }
      const content = el("div", "project-card-content");
      content.append(el("span", "project-category", p.category), el("h3", "", p.title), el("p", "", p.summary), addTags(p.tags));
      const bottom = el("span", "card-bottom"); const arrow = el("span", "", "↗"); arrow.setAttribute("aria-hidden", "true");
      bottom.append(el("span", "", p.status), arrow); content.append(bottom);
      card.append(visual, content); grid.append(card);
    });
    $("#project-count").textContent = matches.length + " of " + data.projects.length + " projects";
    $("#empty-projects").hidden = matches.length > 0;
  }
  function selectCategory(c) {
    activeCategory = c;
    filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.category === c)));
    renderProjects();
  }
  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (button) selectCategory(button.dataset.category);
  });
  search.addEventListener("input", renderProjects);
  featured.addEventListener("change", renderProjects);
  $("#reset-filters").addEventListener("click", () => {search.value = ""; featured.checked = false; selectCategory("All"); search.focus();});
  renderProjects();

  const dialog = $("#project-dialog"), close = $("#dialog-close");
  let previousFocus;
  function showProject(id) {
    const p = data.projects.find(project => project.id === id);
    if (!p) return;
    previousFocus = document.activeElement;
    const content = $("#dialog-content");
    content.replaceChildren();
    const h = el("h2", "", p.title); h.id = "dialog-title";
    content.append(el("p", "project-category", p.category + " / " + p.status), h, el("p", "", p.detail), addTags(p.tags), el("h3", "", "Project scope"));
    const ul = el("ul", "");
    p.features.forEach(f => ul.append(el("li", "", f)));
    content.append(ul);
    if (p.images?.length) {
      content.append(el("h3", "", "CAD evidence"));
      p.images.forEach(i => {
        const figure = el("figure", "");
        const img = el("img", ""); img.src = i.src; img.alt = i.alt;
        figure.append(img, el("figcaption", "", i.alt + ". From the academic project report."));
        content.append(figure);
      });
    }
    const note = el("div", "evidence-note"); note.append(el("p", "", p.evidence)); content.append(note);
    if (p.status.includes("repository")) {
      const actions = el("div", "actions"); actions.append(externalLink("Explore GitHub profile ↗", data.person.github)); content.append(actions);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.style.overflow = "hidden";
    close.focus();
  }
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-project]");
    if (button) showProject(button.dataset.project);
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {document.body.style.overflow = ""; previousFocus?.focus();});

  data.skills.forEach(s => {
    const card = el("article", "skill-card");
    card.append(el("h3", "", s.title), el("p", "", s.description), addTags(s.items)); $("#skill-grid").append(card);
  });
  data.languages.forEach(l => {
    const item = el("div", ""); item.append(el("strong", "", l.name), el("span", "", l.level)); $("#languages").append(item);
  });
  data.credentials.forEach(c => {
    const card = el("article", "credential-card");
    card.append(el("div", "credential-type", c.type), el("h3", "", c.title), el("p", "", c.issuer), el("time", "", c.date)); $("#credential-grid").append(card);
  });
  const contact = $("#contact-links");
  contact.append(externalLink("GitHub ↗", data.person.github), externalLink("LinkedIn ↗", data.person.linkedin), externalLink("Public résumé ↗", "resume.html"));
  if (data.person.email) contact.append(externalLink("Email ↗", "mailto:" + data.person.email));
})();
