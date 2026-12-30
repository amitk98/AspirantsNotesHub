(function () {
  const VALID_CATEGORIES = ["home", "west-bengal", "central", "banking", "psu"];
  const nav = document.getElementById("site-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const views = document.querySelectorAll(".view");
  const categoryControls = document.querySelectorAll("[data-category]");

  function currentCategory() {
    const hash = (window.location.hash || "#home").replace("#", "");
    return VALID_CATEGORIES.includes(hash) ? hash : "home";
  }

  function setActiveControls(category) {
    document.querySelectorAll(".category-tab, .site-nav a").forEach(function (el) {
      const isActive = el.getAttribute("data-category") === category;
      el.classList.toggle("is-active", isActive);
      if (el.classList.contains("category-tab")) {
        el.setAttribute("aria-selected", isActive ? "true" : "false");
      }
    });
  }

  function showView(category) {
    views.forEach(function (view) {
      const match = view.getAttribute("data-view") === category;
      view.hidden = !match;
      view.classList.toggle("is-visible", match);
    });
    setActiveControls(category);
    closeMenu();
    if (category !== "home") {
      renderNotes(category, "");
      const search = document.querySelector('[data-search="' + category + '"]');
      if (search) search.value = "";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeMenu() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function noteCard(note) {
    const subjects = note.subjects
      .map(function (subject) {
        return "<li>" + subject + "</li>";
      })
      .join("");

    return (
      '<article class="note-card">' +
      '<p class="note-tag">PDF notes</p>' +
      "<h2>" + note.title + "</h2>" +
      "<p>" + note.summary + "</p>" +
      '<ul class="subject-list">' + subjects + "</ul>" +
      '<a class="btn download-btn" href="' + note.file + '" download>' +
      "Download PDF" +
      "</a>" +
      "</article>"
    );
  }

  function renderNotes(category, query) {
    const grid = document.querySelector('[data-notes="' + category + '"]');
    const count = document.querySelector('[data-count="' + category + '"]');
    if (!grid) return;

    const notes = (window.NOTES_LIBRARY[category] || []).filter(function (note) {
      const haystack = (note.title + " " + note.summary + " " + note.subjects.join(" ")).toLowerCase();
      return haystack.indexOf(query.trim().toLowerCase()) !== -1;
    });

    if (!notes.length) {
      grid.innerHTML = '<p class="empty-state">No notes match that search. Try another exam or subject.</p>';
    } else {
      grid.innerHTML = notes.map(noteCard).join("");
    }

    if (count) {
      count.textContent = notes.length + (notes.length === 1 ? " note pack" : " note packs");
    }
  }

  categoryControls.forEach(function (control) {
    control.addEventListener("click", function (event) {
      const category = control.getAttribute("data-category");
      if (!category) return;
      event.preventDefault();
      if (window.location.hash !== "#" + category) {
        window.location.hash = category;
      } else {
        showView(category);
      }
    });
  });

  document.querySelectorAll("[data-search]").forEach(function (input) {
    input.addEventListener("input", function () {
      renderNotes(input.getAttribute("data-search"), input.value);
    });
  });

  navToggle.addEventListener("click", function () {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  window.addEventListener("hashchange", function () {
    showView(currentCategory());
  });

  showView(currentCategory());
})();
