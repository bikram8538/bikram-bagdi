import gsap from "gsap";

const offsets = {
  up: { y: 32 }, down: { y: -24 }, left: { x: -32 }, right: { x: 32 },
  zoom: { scale: 0.96 }, rotate: { rotation: 3, scale: 0.96 },
};

// Leave content visible until it actually enters the viewport. Unlike cached
// document offsets, intersections adjust when filters or details change height.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const observer = typeof IntersectionObserver === "undefined" ? null :
  new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !target.isConnected) continue;
      observer.unobserve(target);
      if (reduced.matches || target.matches(":focus-within")) continue;
      gsap.from(target, {
        ...(offsets[target.dataset.reveal] || offsets.up),
        opacity: 0.4, duration: 0.55, ease: "power3.out", clearProps: "opacity,transform",
      });
    }
  });

export function initScrollAnimations(root = document) {
  if (!observer || reduced.matches) return;
  root.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
}

export function stopReveals(root) {
  root.querySelectorAll("[data-reveal]").forEach(el => {
    observer?.unobserve(el);
    gsap.killTweensOf(el);
  });
}
