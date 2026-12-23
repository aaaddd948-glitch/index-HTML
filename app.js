(function () {
  const pages = {
    home: document.getElementById("page-home"),
    feed: document.getElementById("page-feed"),
    jobs: document.getElementById("page-jobs"),
    pnea: document.getElementById("page-pnea"),
    "south-korea": document.getElementById("page-south-korea"),
    "group-library": document.getElementById("page-group-library"),
    "code-of-conduct": document.getElementById("page-code-of-conduct"),
    "global-webcast": document.getElementById("page-global-webcast"),
  };

  const navLinks = document.querySelectorAll("[data-page]");
  const navTriggers = document.querySelectorAll("[data-nav]");
  const pageTitle = document.getElementById("pageTitle");
  const backdrop = document.getElementById("sidebarBackdrop");
  const menuToggle = document.getElementById("menuToggle");
  const sidebarClose = document.getElementById("sidebarClose");

  function closeSidebar() {
    document.body.classList.remove("sidebar-open");
    if (backdrop) backdrop.hidden = true;
  }

  function openSidebar() {
    document.body.classList.add("sidebar-open");
    if (backdrop) backdrop.hidden = false;
  }

  function showPage(pageId) {
    const page = pages[pageId];
    if (!page) return;

    Object.values(pages).forEach(function (section) {
      if (!section) return;
      section.hidden = true;
      section.classList.remove("is-visible");
    });

    page.hidden = false;
    page.classList.add("is-visible");

    if (pageTitle) {
      pageTitle.textContent = page.dataset.title || pageId;
    }

    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.dataset.page === pageId);
    });

    history.replaceState(null, "", "#" + pageId);
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      showPage(link.dataset.page);
    });
  });

  navTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      showPage(trigger.dataset.nav);
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", openSidebar);
  }

  if (sidebarClose) {
    sidebarClose.addEventListener("click", closeSidebar);
  }

  if (backdrop) {
    backdrop.addEventListener("click", closeSidebar);
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeSidebar();
  });

  const initialHash = (location.hash || "#home").replace("#", "");
  const externalPages = ["feed", "jobs", "pnea"];
  const startPage =
    pages[initialHash] && !externalPages.includes(initialHash)
      ? initialHash
      : "home";
  showPage(startPage);
})();
