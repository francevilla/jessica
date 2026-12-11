(() => {
  "use strict";

  // Temporary holiday feature: flip this switch to false for an immediate rollback.
  // The end date is exclusive, so the feature is off at local midnight on 1 Jan 2027.
  const HOLIDAY_ENABLED = true;
  const HOLIDAY_START = new Date(2026, 11, 11, 0, 0, 0);
  const HOLIDAY_END = new Date(2027, 0, 1, 0, 0, 0);

  // Local MP3 supplied via the user's connected Drive; the control appears only when configured.
  const JINGLE_URL = "assets/jingle-natalizio.mp3";

  const now = new Date();
  if (!HOLIDAY_ENABLED || now < HOLIDAY_START || now >= HOLIDAY_END) return;

  const controls = document.getElementById("holiday-controls");
  const snowButton = document.getElementById("holiday-snow-toggle");
  const snowLabel = document.getElementById("holiday-snow-label");
  const jingleButton = document.getElementById("holiday-jingle-toggle");
  const jingleLabel = document.getElementById("holiday-jingle-label");
  const status = document.getElementById("holiday-status");
  if (!controls || !snowButton || !snowLabel || !status) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  canvas.className = "holiday-snow-layer";
  canvas.setAttribute("aria-hidden", "true");
  canvas.setAttribute("role", "presentation");
  document.body.append(canvas);

  let context = null;
  try {
    context = canvas.getContext("2d", { alpha: true });
  } catch (_error) {
    context = null;
  }

  let flakes = [];
  let frameId = 0;
  let lastFrameTime = 0;
  let snowRequested = true;
  let audio = null;

  function announce(message) {
    status.textContent = message;
  }

  function seedFlakes() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = Math.min(42, Math.max(16, Math.round(width / 28)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.8,
      speed: Math.random() * 0.45 + 0.32,
      drift: Math.random() * 0.32 + 0.08,
      phase: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.34 + 0.22
    }));
  }

  function resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(window.innerWidth * pixelRatio);
    canvas.height = Math.round(window.innerHeight * pixelRatio);
    if (context) context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    seedFlakes();
  }

  function drawSnow(time) {
    if (!snowRequested || reducedMotion.matches || document.hidden || !context) {
      frameId = 0;
      return;
    }

    frameId = window.requestAnimationFrame(drawSnow);
    if (time - lastFrameTime < 38) return;
    const delta = lastFrameTime ? Math.min((time - lastFrameTime) / 16.67, 2.3) : 1;
    lastFrameTime = time;

    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    flakes.forEach((flake) => {
      flake.y += flake.speed * delta;
      flake.x += Math.sin(time * 0.00035 + flake.phase) * flake.drift * delta;
      if (flake.y > height + flake.radius) {
        flake.y = -flake.radius;
        flake.x = Math.random() * width;
      }
      if (flake.x < -flake.radius) flake.x = width + flake.radius;
      if (flake.x > width + flake.radius) flake.x = -flake.radius;

      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 253, 248, ${flake.opacity})`;
      context.fill();
    });
  }

  function stopSnow() {
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
    lastFrameTime = 0;
    if (context) context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  function syncSnow() {
    const motionAllowed = !reducedMotion.matches;
    const snowOn = snowRequested && motionAllowed && Boolean(context);
    snowButton.disabled = !motionAllowed || !context;
    snowButton.setAttribute("aria-pressed", String(snowOn));

    if (reducedMotion.matches) {
      snowLabel.textContent = "Neve disattivata";
      stopSnow();
      return;
    }
    if (!context) {
      snowLabel.textContent = "Neve non disponibile";
      stopSnow();
      return;
    }

    snowLabel.textContent = snowOn ? "Neve attiva" : "Attiva la neve";
    if (snowOn && !document.hidden && !frameId) {
      frameId = window.requestAnimationFrame(drawSnow);
    } else if (!snowOn) {
      stopSnow();
    }
  }

  snowButton.addEventListener("click", () => {
    if (reducedMotion.matches || !context) return;
    snowRequested = !snowRequested;
    syncSnow();
    announce(snowRequested ? "Neve attivata." : "Neve disattivata.");
  });

  if (JINGLE_URL && jingleButton && jingleLabel) {
    audio = new Audio(JINGLE_URL);
    audio.preload = "none";
    audio.loop = true;
    audio.volume = 0.16;
    jingleButton.hidden = false;

    const syncJingleButton = (playing) => {
      jingleButton.setAttribute("aria-pressed", String(playing));
      jingleLabel.textContent = playing ? "Pausa il jingle" : "Attiva il jingle";
    };

    jingleButton.addEventListener("click", async () => {
      if (!audio) return;
      if (!audio.paused) {
        audio.pause();
        syncJingleButton(false);
        announce("Jingle in pausa.");
        return;
      }
      try {
        await audio.play();
        syncJingleButton(true);
        announce("Jingle attivato.");
      } catch (_error) {
        syncJingleButton(false);
        announce("Non è stato possibile riprodurre il file audio. Verifica il formato e il percorso del jingle.");
      }
    });

    audio.addEventListener("pause", () => syncJingleButton(false));
    audio.addEventListener("error", () => {
      jingleButton.disabled = true;
      syncJingleButton(false);
      announce("Il file del jingle non è disponibile.");
    });
  }

  controls.hidden = false;
  resizeCanvas();
  syncSnow();

  window.addEventListener("resize", resizeCanvas, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopSnow();
      if (audio && !audio.paused) {
        audio.pause();
        announce("Audio messo in pausa perché la pagina non è in primo piano.");
      }
    } else {
      syncSnow();
    }
  });
  window.addEventListener("pagehide", () => {
    stopSnow();
    if (audio) audio.pause();
  }, { once: true });

  const syncMotionPreference = () => {
    syncSnow();
    if (reducedMotion.matches) announce("Neve animata disattivata in base alla preferenza di movimento ridotto.");
  };
  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", syncMotionPreference);
  } else if (typeof reducedMotion.addListener === "function") {
    reducedMotion.addListener(syncMotionPreference);
  }
})();
