export function initSocialProfiles() {
  const track = document.getElementById("social-profile-track");
  if (!track) return;
  const controls = track.parentElement.querySelector(".social-controls");
  const [previous, next] = controls.querySelectorAll("button");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  function update() {
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    controls.hidden = max <= 2 && !controls.contains(document.activeElement);
    previous.setAttribute("aria-disabled", String(track.scrollLeft <= 2));
    next.setAttribute("aria-disabled", String(track.scrollLeft >= max - 2));
  }

  function move(direction) {
    const card = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: motion.matches ? "instant" : "smooth",
    });
  }

  previous.addEventListener("click", () => {
    if (previous.getAttribute("aria-disabled") === "false") move(-1);
  });
  next.addEventListener("click", () => {
    if (next.getAttribute("aria-disabled") === "false") move(1);
  });
  track.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const links = [...track.querySelectorAll("a")];
    const current = links.indexOf(document.activeElement);
    const target = links[current + (event.key === "ArrowRight" ? 1 : -1)];
    if (current < 0 || !target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: motion.matches ? "instant" : "smooth" });
  });
  track.addEventListener("scroll", update, { passive: true });
  controls.addEventListener("focusout", () => requestAnimationFrame(update));
  new ResizeObserver(update).observe(track);
  update();
}
