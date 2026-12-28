import gsap from "gsap";

const offsets = {
  up: { y: 32 }, down: { y: -24 }, left: { x: -32 }, right: { x: 32 },
  zoom: { scale: 0.96 }, rotate: { rotation: 3, scale: 0.96 },
};

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const running = new Map();

function reveal(target) {
  const image = target.matches(".project-image-col");
  const copy = target.matches(".project-content");
  const social = target.matches(".social-profile-track");
  const parts = social ? target.children : copy ? target.querySelectorAll(":scope > :not(.hidden)") : target;
  const tween = gsap.from(parts, {
    ...(image ? { y: 28, scale: 0.975 } : social ? { x: 22 } : copy ? { y: 16 } : offsets[target.dataset.reveal] || {}),
    opacity: image ? 0.72 : 0.4,
    duration: image ? 0.78 : 0.55,
    stagger: social ? 0.065 : copy ? 0.045 : 0,
    ease: "power3.out",
    clearProps: "opacity,transform",
    onComplete: () => running.delete(target),
  });
  running.set(target, tween);
}

// Observe actual intersections so filters and expanded details cannot leave stale triggers.
const observer = typeof IntersectionObserver === "undefined" ? null :
  new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !target.isConnected) continue;
      observer.unobserve(target);
      if (!reduced.matches && !target.matches(":focus-within")) reveal(target);
    }
  });

export function initScrollAnimations(root = document) {
  if (!observer || reduced.matches) return;
  root.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
}

export function stopReveals(root) {
  root.querySelectorAll("[data-reveal]").forEach(el => {
    observer?.unobserve(el);
    running.get(el)?.revert();
    running.delete(el);
  });
}

reduced.addEventListener("change", () => {
  if (reduced.matches) stopReveals(document);
  else initScrollAnimations();
});

// A visitor can tab into a reveal while it is still playing.
document.addEventListener("focusin", event => {
  for (const [target, tween] of running) {
    if (!target.contains(event.target)) continue;
    tween.revert();
    running.delete(target);
  }
});
