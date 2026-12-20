import "../css/projectColors.css";

export function initProjectColors() {
  const root = document.documentElement;
  const list = document.querySelector("#projects-list");
  const main = document.querySelector("#main");
  const layers = [0, 1].map(() => {
    const layer = document.createElement("div");
    layer.className = "project-wash";
    layer.setAttribute("aria-hidden", "true");
    main.prepend(layer);
    return layer;
  });
  let current = 0;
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
    layers[current].classList.remove("is-current");
    if (active) {
      current = 1 - current;
      const layer = layers[current];
      for (const name of ["tone", "shade", "glow"]) {
        layer.style.setProperty("--" + name, active.style.getPropertyValue("--" + name));
      }
      layer.classList.add("is-current");
      root.style.setProperty("--project-tone", active.style.getPropertyValue("--tone"));
    } else {
      root.style.removeProperty("--project-tone");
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
