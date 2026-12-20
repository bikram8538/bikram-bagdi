import gsap from "gsap";

export function initHeroAnimation() {
  gsap.from("#hero-intro, #hero-title, #hero-description, #hero-buttons, #hero-social, #hero-image", {
    opacity: 0.55, y: 14, stagger: 0.045, duration: 0.42,
    ease: "power3.out", clearProps: "opacity,transform",
  });
}
