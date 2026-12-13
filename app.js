(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");
  const rostikButton = document.querySelector(".rostik-button");
  const rostikSpeech = document.querySelector(".rostik-speech");

  const yearLabel = document.querySelector("#copyright-year");
  if (yearLabel) yearLabel.textContent = String(new Date().getFullYear());

  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Открыть меню");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
      navigation.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (
        menuButton.getAttribute("aria-expanded") === "true" &&
        !navigation.contains(event.target) &&
        !menuButton.contains(event.target)
      ) closeMenu();
    });
  }

  if (rostikButton && rostikSpeech) {
    const messages = [
      "мрр…",
      "сонно…",
      "почеши?",
      "ещё пять минут…",
      "а вкусняшка будет?",
      "ур-р, приятно",
      "не буди меня…",
      "где мой плед?",
      "мне уютно",
      "пора отдыхать"
    ];
    let tapCount = 0;
    let speechTimeout;

    rostikButton.addEventListener("click", () => {
      tapCount += 1;
      rostikSpeech.textContent = messages[(tapCount - 1) % messages.length];
      rostikSpeech.classList.add("visible");
      rostikButton.classList.remove("is-petted");
      void rostikButton.offsetWidth;
      rostikButton.classList.add("is-petted");

      window.clearTimeout(speechTimeout);
      speechTimeout = window.setTimeout(() => {
        rostikSpeech.classList.remove("visible");
      }, 1900);
    });
  }

  const revealTargets = document.querySelectorAll(
    ".section-heading, .feature-card, .battleship-copy, .battleship-visual, .community-copy, .community-card, .rostik-panel, .faq-item, .download-content"
  );

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reveal-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealTargets.forEach((target) => {
      target.classList.add("reveal");
      observer.observe(target);
    });
  }
})();