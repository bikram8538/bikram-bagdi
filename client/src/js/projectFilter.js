import { projects, featuredProjects } from "../data/projectsData";
import { renderCards } from "../components/projects";
import { initScrollAnimations, stopReveals } from "../animations/scrollAnimations";

export function initProjectFilter() {
  const buttons = document.querySelectorAll("#project-filters button");
  const list = document.querySelector("#projects-list");
  const expand = document.querySelector("#show-projects");
  const count = document.querySelector("#project-count");

  function select(filter) {
    const items = filter === "featured" ? featuredProjects
      : filter === "all" ? projects
      : projects.filter(project => project.category.includes(filter));

    for (const button of buttons) {
      const active = button.dataset.filter === filter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    }
    stopReveals(list);
    list.innerHTML = renderCards(items);
    initScrollAnimations(list);
    count.textContent = items.length + (items.length === 1 ? " project" : " projects");
    expand.setAttribute("aria-expanded", String(filter === "all"));
    expand.textContent = filter === "all" ? "Show selected projects" : "View all " + projects.length + " projects";
  }

  buttons.forEach(button => button.addEventListener("click", () => select(button.dataset.filter)));
  expand.addEventListener("click", () => {
    select(expand.getAttribute("aria-expanded") === "true" ? "featured" : "all");
    list.focus({ preventScroll: true });
    document.querySelector("#project-filters").scrollIntoView({ block: "start" });
  });
}
