import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initScrollAnimations } from "../animations/scrollAnimations";
import { projects } from "../data/projectsData";
import { renderCards } from "../components/projects";

export function initProjectFilter() {
    const buttons = document.querySelectorAll("#project-filters .filter-btn");
    const container = document.querySelector("#projects-list");

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            // Active button
            buttons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filter = button.dataset.filter;

            const filteredProjects =
                filter === "all"
                    ? projects
                    : projects.filter(project =>
                          project.category.includes(filter)
                      );

            // Dispose only the outgoing cards, keeping other section animations intact.
            ScrollTrigger.getAll().forEach(trigger => {
                if (container.contains(trigger.trigger)) trigger.kill();
            });

            container.innerHTML = renderCards(filteredProjects);
            initScrollAnimations(container);
            ScrollTrigger.refresh();
        });
    });
}