import { renderCards } from "./projects";
import english from "../assets/images/prompt-relay-en.jpg";
import hindi from "../assets/images/prompt-relay-hi.jpg";
import bengali from "../assets/images/prompt-relay-bn.jpg";

const views = [
  { language: "English", image: english },
  { language: "Hindi", image: hindi },
  { language: "Bengali", image: bengali },
];

function arrow(label, direction) {
  return `<button type="button" aria-label="${label} preview" aria-controls="relay-previews"
    class="size-11 grid place-items-center cursor-pointer border border-primary/25 rounded-full hover:bg-primary hover:text-background transition-colors focus-visible:outline-2 focus-visible:outline-offset-4">
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="${direction < 0 ? 'rotate-180' : ''}">
      <path d="M3 12h17m-7-7 7 7-7 7"/>
    </svg></button>`;
}

const promptRelay = {
  title: "Prompt Relay",
  type: "ChatGPT Project Migration Kit",
  role: "Frontend Development",
  mainTech: "JavaScript",
  tech: ["HTML", "CSS", "JavaScript", "Vercel"],
  description: "I built Prompt Relay to move project context between ChatGPT accounts. Two prompts summarize the work and turn it into reusable instructions, with guidance in English, Hindi and Bengali.",
  live: "https://chatgpt-project-migration-kit.vercel.app/",
  github: "https://github.com/bikram8538/chatgpt-project-migration-kit",
  preview: `
    <div id="relay-previews" tabindex="0" aria-label="Prompt Relay screenshots" role="group"
      aria-roledescription="carousel"
      class="flex h-full overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] focus-visible:outline-offset-[-3px]">
      ${views.map(({ language, image }) => `
        <img class="project-image shrink-0 snap-start snap-always" src="${image}" width="1736" height="1148"
          loading="lazy" decoding="async" alt="Prompt Relay with ${language} instructions">`).join("")}
    </div>`,
  controls: `
    <div class="flex items-center justify-between mt-4 gap-2">
      <span role="status" class="font-secondary text-xs uppercase tracking-wider">01 / 03 · English</span>
      <div class="flex gap-2">${arrow("Previous", -1)}${arrow("Next", 1)}</div>
    </div>`,
};

export function PersonalProjects() {
  return `
  <section id="personal-projects" aria-labelledby="personal-title" class="py-16 lg:py-24 bg-background text-primary scroll-mt-16">
    <div class="max-w-7xl mx-auto px-5">
      <p class="flex items-center gap-3 sec-title text-[10px]">
        <span class="h-px w-10 bg-accent"></span>03<span class="size-0.5 bg-secondary"></span>Independent work
      </p>
      <h2 id="personal-title" class="mt-7 mb-20 md:mb-24">Personal <i class="text-accent">Projects</i></h2>
      ${renderCards([promptRelay])}
    </div>
    <article class="max-w-7xl mx-auto px-5 mt-14">
      <div class="plugin-note">
        <div><p class="sec-title text-[11px] mb-3">WordPress plugin</p><h3>Orki Gallery</h3></div>
        <p class="text-secondary leading-relaxed">Arrange images and videos from the WordPress Media Library, preview six layouts and embed the gallery with a shortcode, Gutenberg block or Elementor widget.</p>
        <a class="btn btn-secondary" href="https://github.com/bikram8538/Orki-Gallery" target="_blank" rel="noopener noreferrer" aria-label="View Orki Gallery source on GitHub">View code <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19 19 5M5 5h14v14"/></svg></a>
      </div>
    </article>
  </section>`;
}

export function initPersonalProjects() {
  const section = document.querySelector("#personal-projects");
  const track = section.querySelector("#relay-previews");
  const status = section.querySelector('[role="status"]');
  const [previous, next] = section.querySelectorAll("button");
  const count = views.length;
  const number = n => String(n).padStart(2, "0");
  const current = () => Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / track.clientWidth)));

  function move(step) {
    const index = (current() + step + count) % count;
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  track.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  });
  track.addEventListener("scroll", () => {
    const index = current();
    const label = `${number(index + 1)} / ${number(count)} · ${views[index].language}`;
    if (status.textContent !== label) status.textContent = label;
  });
}
