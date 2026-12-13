(function truncateDescriptions() {
  const MAX_CHARS = 20;
  const selector = ".fi-ta-text-description, .hl-card-desc, .hl-card-desc p";

  function processElements() {
    document.querySelectorAll(selector).forEach((el) => {
      // Prefer the <p> inside .hl-card-desc if present
      const target =
        el.classList.contains("hl-card-desc") && el.querySelector("p")
          ? el.querySelector("p")
          : el;

      // Remember original once
      if (!target.dataset.fullText) {
        target.dataset.fullText = target.textContent.trim();
      }

      const original = target.dataset.fullText;
      if (original.length <= MAX_CHARS) return;

      const truncated = original.slice(0, MAX_CHARS).trim() + "…";

      // Only write when Livewire put the full text back
      if (target.textContent.trim() !== truncated) {
        target.title = original;
        target.textContent = truncated;
      }
    });
  }

  const run = () => requestAnimationFrame(processElements);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }

  // Catch Livewire morph / poll updates
  const observer = new MutationObserver(run);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  document.addEventListener("livewire:init", () => {
    Livewire.hook("morph.updated", run);
  });
  document.addEventListener("livewire:navigated", run);
})();
