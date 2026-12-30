(function () {
  "use strict";

  let projects = {
    typing: {
      title: "Typing Speed Test",
      subtitle: "Web Platform · HTML, CSS & JS",
      image: "images/typing-test.png",
      alt: "typing speed test, help you improve your typing",
      summary:
        "It's build with HTML | CSS | JS with Dark/Light Mode and random texts with timer and without timer, and quotes",
      stack: "HTML · CSS · JS",
      link: "https://zubair-shahot-stone.github.io/Typing_Speed_Test/",
    },
    flipClock: {
      title: "Flip Clock",
      subtitle: "Web & Mobile App. HTML, CSS, TS & Vite",
      image: "images/flip-clock.png",
      alt: "flip clock, with many templates",
      summary:
        "Flip Clock, it shows you the time with beautiful and animated background.",
      stack: "HTML · CSS · TS · Vite",
      link: "https://flipclock-sage.vercel.app/",
    },
  };

  /* Sticky header subtle scroll depth */
  let header = document.getElementById("site-header");
  if (header) {
    let onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Segmented platform filter */
  let filterChips = document.querySelectorAll(".filter-chip");
  let cards = document.querySelectorAll(".project-card");

  filterChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      let target = chip.getAttribute("data-filter");

      filterChips.forEach(function (c) {
        let isSelected = c === chip;
        c.setAttribute("aria-pressed", isSelected ? "true" : "false");
        c.classList.toggle("is-active", isSelected);
        c.classList.toggle("liquid-cta", isSelected);
      });

      cards.forEach(function (card) {
        let category = card.getAttribute("data-category");
        if (target === "all" || category === target) {
          card.removeAttribute("hidden");
        } else {
          card.setAttribute("hidden", "");
        }
      });
    });
  });

  /* Helper to close a <dialog> when clicking its backdrop */
  function enableBackdropClose(dialog) {
    dialog.addEventListener("click", function (event) {
      let rect = dialog.getBoundingClientRect();
      let clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (clickedOutside) {
        dialog.close();
      }
    });
  }

  /* Mobile navigation drawer */
  let drawer = document.getElementById("mobile-drawer");
  let menuOpen = document.getElementById("mobile-menu-open");
  let menuClose = document.getElementById("mobile-menu-close");

  if (drawer && menuOpen) {
    menuOpen.addEventListener("click", function () {
      drawer.showModal();
      menuOpen.setAttribute("aria-expanded", "true");
    });

    drawer.addEventListener("close", function () {
      menuOpen.setAttribute("aria-expanded", "false");
      menuOpen.focus();
    });

    if (menuClose) {
      menuClose.addEventListener("click", function () {
        drawer.close();
      });
    }

    drawer.querySelectorAll(".drawer-link").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.close();
      });
    });

    enableBackdropClose(drawer);
  }

  /* Case study modal */
  let modal = document.getElementById("project-modal");
  let modalTitle = document.getElementById("modal-title");
  let modalSubtitle = document.getElementById("modal-subtitle");
  let modalImage = document.getElementById("modal-image");
  let modalSummary = document.getElementById("modal-summary");
  let modalStack = document.getElementById("modal-stack");
  let modalLiveLink = document.getElementById("modal-live-link");
  let lastTrigger = null;

  function openProject(key, triggerEl) {
    let data = projects[key];
    if (!data || !modal) return;

    lastTrigger = triggerEl || null;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalImage.src = data.image;
    modalImage.alt = data.alt;
    modalSummary.textContent = data.summary;
    modalStack.textContent = data.stack;
    modalLiveLink.href = data.link;
    modal.showModal();
  }

  if (modal) {
    modal.addEventListener("close", function () {
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    });
    enableBackdropClose(modal);
  }

  document.querySelectorAll("[data-project-trigger]").forEach(function (el) {
    el.addEventListener("click", function () {
      openProject(el.getAttribute("data-project-trigger"), el);
    });

    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProject(el.getAttribute("data-project-trigger"), el);
        }
      });
    }
  });

  ["modal-close-x", "modal-close-btn", "modal-live-link"].forEach(
    function (id) {
      let btn = document.getElementById(id);
      if (btn && modal) {
        btn.addEventListener("click", function () {
          modal.close();
        });
      }
    },
  );
})();
