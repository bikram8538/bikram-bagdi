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
    <a target="_blank" rel="noopener noreferrer" class="ig-photo"></a>
    <div class="ig-switch">
      <button type="button">Featured</button><button type="button">Recent</button>
    </div>
    <div class="ig-footer">
      <div aria-live="polite" aria-atomic="true"><small></small><p></p></div>
      <button type="button" aria-label="Previous Instagram post">←</button>
      <button type="button" aria-label="Next Instagram post">→</button>
    </div>`;
  const [featured, recent, prev, next] = panel.querySelectorAll("button");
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

  async function show(direction = 0) {
    const current = ++request;
    if (!posts.length) {
      panel.remove();
      profile.remove();
      location.hidden = false;
      return;
    }
    const hasFeatured = posts.some(post => post.featured);
    curated = curated && hasFeatured;
    const list = posts.filter(post => !curated || post.featured).slice(0, 6);
    index = (index + direction + list.length) % list.length;
    const post = list[index];
    const image = new Image();
    image.alt = post.caption || "Instagram post by Bikram Bagdi";
    image.referrerPolicy = "no-referrer";
    image.src = post.image;
    try { await image.decode(); }
    catch {
      if (current !== request) return;
      posts = posts.filter(item => item !== post);
      return show();
    }
    if (current !== request) return;
    link.href = post.link;
    link.setAttribute("aria-label", "Open on Instagram — " + image.alt);
    link.replaceChildren(image);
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
    }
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
