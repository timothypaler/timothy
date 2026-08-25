(() => {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const layers = [...document.querySelectorAll("[data-parallax]")];
  let frame = 0;

  const render = () => {
    frame = 0;
    if (mediaQuery.matches || window.innerWidth < 700) {
      layers.forEach((layer) => layer.style.removeProperty("transform"));
      return;
    }

    const viewportCenter = window.innerHeight / 2;
    layers.forEach((layer) => {
      const speed = Number(layer.dataset.parallax || 0);
      const bounds = layer.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      const offset = Math.max(-70, Math.min(70, (center - viewportCenter) * speed));
      layer.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    });
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  render();
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  mediaQuery.addEventListener("change", schedule);
})();
