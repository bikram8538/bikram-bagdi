import "../css/projectColors.css";

export function initProjectColors() {
  const root = document.documentElement;
  const list = document.querySelector("#projects-list");
  let cards, active, frame;

  function update() {
    frame = 0;
    // Keep a card active while reading its description on narrow screens.
    const center = innerHeight * 0.52;
    let closest = null;
    let distance = innerHeight * 0.27;
    for (const card of cards) {
      const { top, bottom } = card.getBoundingClientRect();
      const gap = Math.max(top - center, center - bottom, 0);
      if (gap < distance) {
        closest = card;
        distance = gap;
        if (!gap) break;
      }
    }
    if (closest === active) return;
    active = closest;
    for (const name of ["tone", "shade", "glow"]) {
      const key = "--project-" + name;
      if (active) root.style.setProperty(key, active.style.getPropertyValue("--" + name));
      else root.style.removeProperty(key);
    }
    root.classList.toggle("project-in-view", !!active);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function refresh() {
    cards = document.querySelectorAll(".project-card-wraper");
    schedule();
  }
  // Filters replace the list. Expanding a case study also shifts later cards.
  new MutationObserver(refresh).observe(list, { childList: true });
  new ResizeObserver(schedule).observe(document.querySelector("#main"));
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  refresh();
}
