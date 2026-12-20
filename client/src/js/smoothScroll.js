import Lenis from "lenis";

export function initSmoothScroll() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let lenis;
  function sync() {
    lenis?.destroy();
    lenis = reduced.matches ? null : new Lenis({ autoRaf: true, duration: 0.9 });
  }
  sync();
  reduced.addEventListener("change", sync);
}
