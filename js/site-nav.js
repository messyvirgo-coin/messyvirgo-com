(function () {
  var header = document.querySelector(".site-header");
  var menuButton = document.querySelector(".site-menu-btn");
  var mobileNav = document.getElementById("site-mobile-nav");
  if (!header || !menuButton || !mobileNav) return;

  function setMenu(open) {
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.hidden = !open;
    mobileNav.classList.toggle("is-open", open);
  }

  function closeDrops(except) {
    header.querySelectorAll(".site-drop").forEach(function (drop) {
      if (drop === except) return;
      drop.classList.remove("is-open");
      var btn = drop.querySelector(".site-drop-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  menuButton.addEventListener("click", function () {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });

  header.querySelectorAll(".site-drop-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      var drop = button.closest(".site-drop");
      var open = !drop.classList.contains("is-open");
      closeDrops(drop);
      drop.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenu(false);
      closeDrops();
    }
  });

  document.addEventListener("click", function (event) {
    if (!header.contains(event.target)) closeDrops();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1100) setMenu(false);
  });
})();
