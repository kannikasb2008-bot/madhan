(() => {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error("Could not find #gameCanvas element.");
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D rendering context.");
  }

  const LOGICAL_WIDTH = 960;
  const LOGICAL_HEIGHT = 600;

  /**
   * Resize the backing store for crisp rendering on high-DPI displays
   * while keeping a consistent logical coordinate space.
   */
  function configureCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_WIDTH * dpr;
    canvas.height = LOGICAL_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const state = {
    elapsed: 0,
  };

  /**
   * Update game state.
   * @param {number} dt - Delta time in seconds.
   */
  function update(dt) {
    state.elapsed += dt;
  }

  /**
   * Render the current frame.
   */
  function render() {
    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    sky.addColorStop(0, "#10202b");
    sky.addColorStop(0.65, "#1f3b4d");
    sky.addColorStop(1, "#2c4c57");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Subtle sun / heliostat light source
    const sunX = LOGICAL_WIDTH * 0.78;
    const sunY = LOGICAL_HEIGHT * 0.24;
    const pulse = 1 + Math.sin(state.elapsed * 2) * 0.04;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 90 * pulse);
    sunGlow.addColorStop(0, "rgba(255, 236, 179, 0.95)");
    sunGlow.addColorStop(0.35, "rgba(255, 200, 100, 0.35)");
    sunGlow.addColorStop(1, "rgba(255, 200, 100, 0)");
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 90 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Ground plane
    ctx.fillStyle = "#16242b";
    ctx.fillRect(0, LOGICAL_HEIGHT - 84, LOGICAL_WIDTH, 84);

    // Title text
    ctx.fillStyle = "#eef4f7";
    ctx.font = "600 28px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Bonsai Heliostat", 32, 48);

    ctx.fillStyle = "rgba(238, 244, 247, 0.7)";
    ctx.font = "400 14px system-ui, -apple-system, sans-serif";
    ctx.fillText("Canvas ready — Phase 1 setup complete", 32, 72);
  }

  let lastTime = performance.now();

  function loop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    update(dt);
    render();

    requestAnimationFrame(loop);
  }

  configureCanvas();
  window.addEventListener("resize", configureCanvas);
  requestAnimationFrame(loop);
})();
