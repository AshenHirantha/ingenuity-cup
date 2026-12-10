const ribbons = document.querySelector("#ribbons");

if (ribbons) {
  const context = ribbons.getContext("2d");
  if (context) {
    const drawRibbons = () => {
      const { width, height } = ribbons.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      ribbons.width = Math.round(width * scale);
      ribbons.height = Math.round(height * scale);
      context.scale(scale, scale);
      const glow = context.createLinearGradient(0, height, width, 0);
      glow.addColorStop(0, "rgba(255, 185, 204, 0.04)");
      glow.addColorStop(0.55, "rgba(255, 210, 220, 0.16)");
      glow.addColorStop(1, "rgba(255, 240, 240, 0.41)");
      context.strokeStyle = glow;
      context.lineWidth = 0.75;
      for (let strand = 0; strand < 42; strand += 1) {
        const offset = strand / 41;
        context.beginPath();
        context.moveTo(-0.12 * width, height * (1.01 + offset * 0.43));
        context.bezierCurveTo(
          width * (0.23 + offset * 0.08), height * (0.8 - offset * 0.28),
          width * (0.43 + offset * 0.22), height * (1.04 - offset * 0.16),
          width * (0.63 + offset * 0.18), height * (0.51 + offset * 0.1)
        );
        context.bezierCurveTo(
          width * (0.73 + offset * 0.19), height * (0.11 - offset * 0.24),
          width * (0.9 + offset * 0.12), height * (0.46 - offset * 0.27),
          width * 1.14, height * (0.07 - offset * 0.28)
        );
        context.stroke();
      }
    };
    drawRibbons();
    if ("ResizeObserver" in window) new ResizeObserver(drawRibbons).observe(ribbons);
    else window.addEventListener("resize", drawRibbons);
  }
}
