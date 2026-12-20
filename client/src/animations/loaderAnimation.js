import gsap from "gsap";
import { initHeroAnimation } from "./heroAnimation";

export function initLoader() {
  const loader = document.querySelector("#loader");
  let repeat = false;
  try {
    repeat = sessionStorage.getItem("intro-seen") === "1";
    sessionStorage.setItem("intro-seen", "1");
  } catch { /* Storage may be disabled. */ }
  if (repeat || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    loader.remove();
    return;
  }
  const finish = () => loader.remove();
  const timer = setTimeout(finish, 1600);
  gsap.timeline({ onComplete() {
    clearTimeout(timer);
    finish();
    initHeroAnimation();
  }})
    .from("#loader-title, #loader-subtitle", { y: 10, opacity: 0, duration: 0.25 })
    .to("#loader-bar", { width: "100%", duration: 0.45 })
    .to(loader, { yPercent: -100, duration: 0.4, ease: "power3.inOut" });
}
