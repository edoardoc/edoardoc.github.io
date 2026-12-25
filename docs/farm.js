// Each layer lags behind the page: data-speed 0 stays still on screen, 1 scrolls normally.
const scene = document.querySelector(".farm");
const layers = [...scene.querySelectorAll("img")].map((el) => [el, 1 - el.dataset.speed]);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let queued = false;

function draw() {
  queued = false;
  // Start once the scene reaches the top of the window, so no gap opens above the sky.
  const y = calm.matches ? 0 : Math.max(0, window.scrollY - scene.offsetTop);
  for (const [el, lag] of layers) el.style.transform = `translate3d(0, ${y * lag}px, 0)`;
}

function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(draw);
}

addEventListener("scroll", queue, { passive: true });
addEventListener("resize", queue);
calm.addEventListener("change", queue);
draw();
