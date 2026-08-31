(function () {
  "use strict";

  const root = document.documentElement;

  // Force dark mode
  root.dataset.theme = "dark";
  root.style.colorScheme = "dark";

  function openAssistant() {
    if (window.nexaAI && typeof window.nexaAI.open === "function") {
      window.nexaAI.open();
      return;
    }

    window.dispatchEvent(new CustomEvent("nexa-ai:open"));
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-open-nexa-ai]")) {
      openAssistant();
    }
  });

  window.PortfolioUI = {
    openAssistant
  };
})();
