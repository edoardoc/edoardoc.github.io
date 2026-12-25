// Fallback only: browsers with CSS scroll-driven animations get the effect from farm.css, which is smoother.
const scene = document.querySelector(".farm");

if (scene && !CSS.supports("animation-timeline: scroll()")) {
  const layers = [...scene.querySelectorAll("img")].map((el) => [el, 1 - parseFloat(el.style.getPropertyValue("--speed"))]);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let queued = false;

  const draw = () => {
    queued = false;
    // Nothing is visible past the end of the scene, so stop there.
    const y = calm.matches ? 0 : Math.min(Math.max(0, window.scrollY), scene.offsetHeight);
    for (const [el, lag] of layers) el.style.transform = `translate3d(0, ${y * lag}px, 0)`;
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(draw);
  };

  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  calm.addEventListener("change", queue);
  draw();
}
