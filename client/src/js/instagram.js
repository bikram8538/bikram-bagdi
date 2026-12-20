import { sliderArrow } from "../components/sliderArrow";
import "../css/instagram.css";

export function initInstagram() {
  const gallery = document.getElementById("about-gallery");
  if (!gallery) return;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    loadGallery(gallery);
  }, {rootMargin: "500px"});
  observer.observe(gallery);
}

async function loadGallery(gallery) {
  let posts;
  try {
    const response = await fetch("/api/instagram", {signal: AbortSignal.timeout(8500)});
    if (!response.ok) return;
    posts = (await response.json()).posts;
    if (!Array.isArray(posts) || !posts.length) return;
  } catch { return; }

  const frame = gallery.firstElementChild;
  const location = gallery.lastElementChild;
  const panel = document.createElement("div");
  panel.className = "ig-panel";
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "Instagram posts by Bikram Bagdi");
  panel.innerHTML = `
    <button type="button" class="ig-play">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6 4h4v16H6zM14 4h4v16h-4z"/>
      </svg>
    </button>
    <a target="_blank" rel="noopener noreferrer" class="ig-photo"></a>
    <div class="ig-track" aria-hidden="true"></div>
    <div class="ig-switch">
      <button type="button" class="btn">Featured</button><button type="button" class="btn">Recent</button>
    </div>
    <div class="ig-footer">
      <div aria-live="polite" aria-atomic="true"><small></small><p></p></div>
      <button type="button" aria-label="Previous Instagram post">${sliderArrow(-1)}</button>
      <button type="button" aria-label="Next Instagram post">${sliderArrow(1)}</button>
    </div>`;
  const [play, featured, recent, prev, next] = panel.querySelectorAll("button");
  const link = panel.querySelector("a");
  const profile = document.createElement("a");
  profile.className = "ig-profile";
  profile.href = "https://www.instagram.com/bikram.zip/";
  profile.textContent = "Instagram · @bikram.zip ↗";
  profile.target = "_blank";
  profile.rel = "noopener noreferrer";
  const date = new Intl.DateTimeFormat("en-IN", {day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Kolkata"});
  let curated = posts.some(post => post.featured);
  let index = 0;
  let request = 0;

  const track = panel.querySelector(".ig-track");
  const status = panel.querySelector("[aria-live]");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const interval = 3600;
  let paused = motion.matches;
  let visible = false;
  let hovering = false;
  let loading = false;
  let timer, progress, upcoming;

  function schedule() {
    clearTimeout(timer);
    progress?.cancel();
    play.setAttribute("aria-label", paused ? "Play Instagram slideshow" : "Pause Instagram slideshow");
    play.querySelector("path").setAttribute("d", paused
      ? "M6 3v18l15-9z" : "M6 4h4v16H6zM14 4h4v16h-4z");
    status.setAttribute("aria-live", paused || play.hidden ? "polite" : "off");
    if (paused || loading || !visible || hovering || document.hidden || play.hidden) return;
    if (!motion.matches) {
      progress = track.children[index].animate(
        [{transform:"scaleX(0)"}, {transform:"scaleX(1)"}],
        {duration:interval, fill:"forwards"}
      );
    }
    timer = setTimeout(() => show(1, true), interval);
  }

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.4;
    schedule();
  }, {threshold:0.4});
  function motionChanged() {
    paused = motion.matches;
    schedule();
  }
  play.onclick = () => { paused = !paused; hovering = false; schedule(); };
  panel.onpointerenter = link.onpointerenter = e => {
    if (e.pointerType === "mouse") { hovering = true; schedule(); }
  };
  panel.onpointerleave = () => { hovering = false; schedule(); };
  panel.onfocusin = e => {
    if (e.target.matches(":focus-visible")) { paused = true; schedule(); }
  };

  function prepare(post) {
    const image = new Image();
    image.alt = post.caption || "Instagram post by Bikram Bagdi";
    image.referrerPolicy = "no-referrer";
    image.src = post.image;
    return image;
  }

  async function show(direction = 0, automatic = false) {
    loading = true;
    clearTimeout(timer);
    progress?.cancel();
    const current = ++request;
    if (!posts.length) {
      visibility.disconnect();
      motion.removeEventListener("change", motionChanged);
      document.removeEventListener("visibilitychange", schedule);
      panel.remove();
      profile.remove();
      location.hidden = false;
      return;
    }
    const hasFeatured = posts.some(post => post.featured);
    curated = curated && hasFeatured;
    const list = posts.filter(post => !curated || post.featured).slice(0, 6);
    const target = (index + direction + list.length) % list.length;
    const post = list[target];
    const image = upcoming?.src === post.image ? upcoming : prepare(post);
    try { await image.decode(); }
    catch {
      if (current !== request) return;
      posts = posts.filter(item => item !== post);
      index = target;
      return show(0, automatic);
    }
    if (current !== request) return;
    loading = false;
    if (automatic && (paused || hovering || document.hidden || !visible)) {
      schedule();
      return;
    }
    index = target;
    link.href = post.link;
    link.setAttribute("aria-label", "Open on Instagram — " + image.alt);
    link.replaceChildren(image);
    if (panel.isConnected && !motion.matches) {
      image.animate([{opacity:0.55, transform:"translateX(3%)"}, {opacity:1, transform:"none"}], 320);
    }
    upcoming = list.length > 1 ? prepare(list[(index + 1) % list.length]) : null;
    track.hidden = play.hidden = list.length < 2;
    track.replaceChildren(...list.map((_, i) => {
      const segment = document.createElement("span");
      if (i <= index) segment.className = "ig-filled";
      return segment;
    }));
    featured.hidden = !hasFeatured;
    featured.setAttribute("aria-pressed", String(curated));
    recent.setAttribute("aria-pressed", String(!curated));
    prev.hidden = next.hidden = list.length < 2;
    panel.querySelector("small").textContent = `${index+1} / ${list.length}  ·  ${date.format(new Date(post.date))}`;
    panel.querySelector("p").textContent = post.caption || "View on Instagram ↗";
    if (!panel.isConnected) {
      frame.append(panel);
      location.hidden = true;
      gallery.append(profile);
      visibility.observe(frame);
      motion.addEventListener("change", motionChanged);
      document.addEventListener("visibilitychange", schedule);
    }
    schedule();
  }
  featured.onclick = () => { curated = true; index = 0; show(); };
  recent.onclick = () => { curated = false; index = 0; show(); };
  prev.onclick = () => show(-1);
  next.onclick = () => show(1);
  panel.onkeydown = event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(event.key === "ArrowLeft" ? -1 : 1);
    }
  };
  let start;
  link.ontouchstart = e => { start = e.touches[0]; };
  link.ontouchend = e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    if (Math.abs(dx) > Math.max(45, Math.abs(e.changedTouches[0].clientY - start.clientY))) {
      if (e.cancelable) e.preventDefault();
      show(dx < 0 ? 1 : -1);
    }
  };
  show();
}
