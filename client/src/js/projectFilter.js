import { projects, featuredProjects } from "../data/projectsData";
import { renderCards } from "../components/projects";
import { initScrollAnimations, stopReveals } from "../animations/scrollAnimations";
import { scrollAfterLayout } from "./smoothScroll";

export function initProjectFilter() {
  const buttons = document.querySelectorAll("#project-filters button");
  const list = document.querySelector("#projects-list");
  const expand = document.querySelector("#show-projects");
  const count = document.querySelector("#project-count");
  document.getElementById("more-work")?.remove();
  let filter = "featured";
  let base = featuredProjects;

  function updateControls(expanded) {
    for (const button of buttons) {
      const active = button.dataset.filter === (expanded ? "all" : filter);
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    }
    const remaining = projects.length - base.length;
    expand.setAttribute("aria-expanded", String(expanded));
    expand.textContent = expanded ? "Show fewer projects"
      : `Show ${remaining} more project${remaining === 1 ? "" : "s"}`;
    const total = expanded ? projects.length : base.length;
    count.textContent = `${total} project${total === 1 ? "" : "s"}`;
  }

  function remainingProjects() {
    const ids = new Set(base.map(project => project.id));
    return projects.filter(project => !ids.has(project.id));
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const all = button.dataset.filter === "all";
      filter = all ? "featured" : button.dataset.filter;
      base = filter === "featured" ? featuredProjects
        : projects.filter(project => project.category.includes(filter));
      stopReveals(list);
      list.innerHTML = renderCards(all ? [...base, ...remainingProjects()] : base);
      initScrollAnimations(list);
      updateControls(all);
    });
  }

  expand.addEventListener("click", () => {
    if (expand.getAttribute("aria-expanded") === "true") {
      const before = expand.getBoundingClientRect().top;
      for (const card of [...list.children].slice(base.length)) {
        stopReveals(card);
        card.remove();
      }
      updateControls(false);
      expand.focus({ preventScroll: true });
      scrollAfterLayout(window.scrollY + expand.getBoundingClientRect().top - before, true);
      return;
    }

    // Retain the original nodes, including any open case studies.
    list.insertAdjacentHTML("beforeend", renderCards(remainingProjects(), base.length));
    const added = [...list.children].slice(base.length);
    added.forEach(card => initScrollAnimations(card));
    updateControls(true);
    const first = added[0];
    if (!first) return;
    const title = first.querySelector("h3");
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    scrollAfterLayout(window.scrollY + first.getBoundingClientRect().top - 80);
  });
}
