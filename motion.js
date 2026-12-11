(() => {
  "use strict";

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const supportsObserver = "IntersectionObserver" in window;
  const revealSelector = [
    "[data-reveal]",
    ".observatory-card",
    ".result-alert",
    ".result-card",
    ".official-catalog",
    ".official-card",
    ".result-attention",
    ".no-match",
    ".booking-card"
  ].join(",");

  let revealObserver = null;
  let mutationObserver = null;
  let tiltCleanup = null;
  let revealFailsafe = 0;
  let active = false;

  function collectTargets(node) {
    const targets = [];
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_NODE) return targets;
    if (node.nodeType === Node.ELEMENT_NODE && node.matches(revealSelector)) targets.push(node);
    targets.push(...node.querySelectorAll(revealSelector));
    return targets;
  }

  function prepareTargets(node) {
    if (!revealObserver) return;
    collectTargets(node).forEach((target) => {
      if (!target.classList.contains("motion-reveal")) {
        target.classList.add("motion-reveal");
        const siblings = target.parentElement ? [...target.parentElement.children] : [];
        const position = Math.max(0, siblings.indexOf(target));
        target.style.setProperty("--reveal-delay", `${Math.min(position, 5) * 65}ms`);
      }
      if (!target.classList.contains("is-in-view")) revealObserver.observe(target);
    });
  }

  function addHeroTilt() {
    const stage = document.querySelector(".hero-visual");
    const card = stage?.querySelector(".route-card");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!stage || !card || !finePointer.matches) return null;

    let frame = 0;
    let tiltX = 2;
    let tiltY = -4;

    function paintTilt() {
      frame = 0;
      card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    }

    function onPointerMove(event) {
      const bounds = stage.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      tiltX = 2 + (0.5 - y) * 4;
      tiltY = -4 + (x - 0.5) * 6;
      if (!frame) frame = window.requestAnimationFrame(paintTilt);
    }

    function resetTilt() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    }

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", resetTilt, { passive: true });
    return () => {
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", resetTilt);
      resetTilt();
    };
  }

  function enableMotion() {
    if (active || reducedMotion.matches || !supportsObserver) return;

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in-view");
        revealObserver.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    });

    // Observe before enabling the hidden/reveal state. Without JS or IntersectionObserver,
    // the stylesheet keeps every element visible by default.
    prepareTargets(document);
    root.classList.add("motion-ready");
    mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(prepareTargets));
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    tiltCleanup = addHeroTilt();
    active = true;
    // Fail open if an unusual browser/webview does not deliver intersection callbacks.
    revealFailsafe = window.setTimeout(() => {
      document.querySelectorAll(".motion-reveal:not(.is-in-view)").forEach((target) => {
        target.classList.add("is-in-view");
        revealObserver?.unobserve(target);
      });
    }, 5000);
  }

  function disableMotion() {
    if (!active) return;
    root.classList.remove("motion-ready");
    window.clearTimeout(revealFailsafe);
    revealFailsafe = 0;
    revealObserver?.disconnect();
    mutationObserver?.disconnect();
    tiltCleanup?.();
    revealObserver = null;
    mutationObserver = null;
    tiltCleanup = null;
    active = false;
  }

  function syncMotionPreference() {
    if (reducedMotion.matches) disableMotion();
    else enableMotion();
  }

  syncMotionPreference();
  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", syncMotionPreference);
  } else if (typeof reducedMotion.addListener === "function") {
    reducedMotion.addListener(syncMotionPreference);
  }
})();
