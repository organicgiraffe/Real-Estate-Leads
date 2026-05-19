const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  const motion = await import("https://cdn.jsdelivr.net/npm/motion@12/+esm").catch(() => null);

  if (motion) {
    const { animate, stagger, hover, press } = motion;
    const spring = { type: "spring", stiffness: 420, damping: 34, mass: 0.9 };

    const animateIfPresent = (selector, keyframes, options) => {
      if (document.querySelector(selector)) animate(selector, keyframes, options);
    };

    const revealPanel = (selector, delay = 0) => {
      animateIfPresent(
        selector,
        { opacity: [0, 1], y: [22, 0], scale: [0.985, 1], filter: ["blur(8px)", "blur(0px)"] },
        { duration: 0.55, delay, easing: [0.22, 1, 0.36, 1] },
      );
    };

    const revealRows = () => {
      if (!document.querySelector("#results-body tr")) return;
      animate(
        "#results-body tr",
        { opacity: [0, 1], x: [18, 0], scale: [0.992, 1] },
        { duration: 0.36, delay: stagger(0.018, { startDelay: 0.04 }), easing: [0.22, 1, 0.36, 1] },
      );
    };

    const revealSummary = () => {
      animateIfPresent(
        ".summary-grid article",
        { opacity: [0.35, 1], y: [8, 0] },
        { duration: 0.3, delay: stagger(0.04), easing: [0.22, 1, 0.36, 1] },
      );
    };

    const revealEmptyState = () => {
      animateIfPresent(
        ".empty-state",
        { opacity: [0, 1], y: [14, 0], filter: ["blur(6px)", "blur(0px)"] },
        { duration: 0.38, easing: [0.22, 1, 0.36, 1] },
      );
    };

    revealPanel(".search-panel", 0.04);
    revealPanel(".results-panel", 0.12);
    animateIfPresent(
      ".brand-mark span",
      { scaleY: [0.18, 1], opacity: [0, 1] },
      { duration: 0.45, delay: stagger(0.07, { startDelay: 0.22 }), easing: [0.22, 1, 0.36, 1] },
    );

    hover("button:not(:disabled), .check-card", (element) => {
      animate(element, { scale: 1.018 }, { duration: 0.16, easing: "ease-out" });
      return () => animate(element, { scale: 1 }, { duration: 0.2, easing: "ease-out" });
    });

    press("button:not(:disabled)", (element) => {
      animate(element, { scale: 0.985 }, { duration: 0.08 });
      return () => animate(element, { scale: 1 }, spring);
    });

    window.addEventListener("lead-ui:step-change", () => {
      animateIfPresent(".step.active", { opacity: [0, 1], y: [12, 0] }, { duration: 0.28, easing: [0.22, 1, 0.36, 1] });
    });

    window.addEventListener("lead-ui:tab-change", () => {
      animateIfPresent(".tab-pane.active", { opacity: [0, 1], y: [16, 0] }, { duration: 0.32, easing: [0.22, 1, 0.36, 1] });
      animateIfPresent(".source-box:not([hidden])", { opacity: [0, 1], y: [10, 0] }, { duration: 0.34, easing: [0.22, 1, 0.36, 1] });
    });

    window.addEventListener("lead-ui:empty-state", revealEmptyState);

    window.addEventListener("lead-ui:loading", () => {
      animateIfPresent(
        ".loading-state",
        { opacity: [0, 1], y: [12, 0], scale: [0.99, 1] },
        { duration: 0.3, easing: [0.22, 1, 0.36, 1] },
      );
    });

    window.addEventListener("lead-ui:rows", () => {
      requestAnimationFrame(revealRows);
    });

    window.addEventListener("lead-ui:results", () => {
      revealSummary();
      requestAnimationFrame(revealRows);
    });

    window.addEventListener("lead-ui:sort", () => {
      requestAnimationFrame(() => {
        animateIfPresent(
          "#results-body tr",
          { opacity: [0.72, 1], y: [6, 0] },
          { duration: 0.22, delay: stagger(0.008), easing: "ease-out" },
        );
      });
    });
  }
}
