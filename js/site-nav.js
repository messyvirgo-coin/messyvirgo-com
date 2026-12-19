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

  function dropButton(drop) {
    return drop.querySelector(".site-drop-btn");
  }

  function setDrop(drop, open) {
    drop.classList.toggle("is-open", open);
    var button = dropButton(drop);
    if (button) button.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function closeDrop(drop, dismissed) {
    setDrop(drop, false);
    drop.classList.toggle("is-dismissed", !!dismissed);
  }

  function closeDrops(except, dismissed) {
    header.querySelectorAll(".site-drop").forEach(function (drop) {
      if (drop === except) return;
      closeDrop(drop, dismissed && drop.matches(":hover"));
    });
  }

  menuButton.addEventListener("click", function () {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });

  header.querySelectorAll(".site-drop").forEach(function (drop) {
    var button = dropButton(drop);
    if (!button) return;

    button.addEventListener("click", function () {
      var explicitOpen = drop.classList.contains("is-open");
      closeDrops(drop, true);
      if (explicitOpen) {
        closeDrop(drop, true);
      } else {
        drop.classList.remove("is-dismissed");
        setDrop(drop, true);
      }
    });

    drop.addEventListener("mouseenter", function () {
      if (drop.classList.contains("is-dismissed")) return;
      closeDrops(drop, false);
      button.setAttribute("aria-expanded", "true");
    });

    drop.addEventListener("mouseleave", function () {
      drop.classList.remove("is-dismissed");
      if (!drop.classList.contains("is-open")) {
        button.setAttribute("aria-expanded", "false");
      }
    });

    drop.addEventListener("focusout", function (event) {
      if (drop.contains(event.relatedTarget)) return;
      if (drop.matches(":hover") && !drop.classList.contains("is-dismissed")) return;
      closeDrop(drop, false);
    });
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    setMenu(false);
    header.querySelectorAll(".site-drop").forEach(function (drop) {
      var button = dropButton(drop);
      var shouldDismiss = drop.matches(":hover") || (button && button === document.activeElement) || drop.contains(document.activeElement);
      closeDrop(drop, shouldDismiss);
      if (shouldDismiss && button && drop.contains(document.activeElement) && document.activeElement !== button) {
        button.focus();
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (!header.contains(event.target)) closeDrops(null, false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1100) setMenu(false);
  });
})();
