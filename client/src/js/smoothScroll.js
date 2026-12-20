import Lenis from "lenis";

let lenis;

export function initSmoothScroll() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function sync() {
    lenis?.destroy();
    // Continuous wheel input uses interpolation. Keep native touch momentum.
    lenis = reduced.matches ? null : new Lenis({
      autoRaf: true, lerp: 0.105, smoothWheel: true, syncTouch: false
    });
  }
  sync();
  reduced.addEventListener("change", sync);
}

export function scrollAfterLayout(top, immediate = false) {
  if (!lenis) return window.scrollTo({ top, behavior: "instant" });
  lenis.resize();
  lenis.scrollTo(top, { immediate, duration: 0.65, easing: t => 1 - (1 - t) ** 3 });
}
