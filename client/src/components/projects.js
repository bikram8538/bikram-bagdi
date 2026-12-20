import { buttonIcon } from "./buttonIcon";
import { projects, featuredProjects } from "../data/projectsData";
import { projectFilters } from "../data/projectFilterData";

export function renderProjectFilters(filters) {
return [{ label: "Selected", value: "featured" }, ...filters].map((filter, index) => `
<button type="button" aria-pressed="${index === 0}" aria-controls="projects-list" class="filter-btn ${index === 0 ? " active" : "" }" data-filter="${filter.value}">${filter.label}</button>
`)
.join("");
}

export function renderCards(projects, offset = 0) {
return projects
.map(
(project, index) => `
<div class="project-card-wraper"
     style="--tone:${project.palette[0]}; --shade:${project.palette[1]}; --glow:${project.palette[2]}">
    <article class="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 md:items-center">

        <!-- Left -->
        <div class="project-image-col md:col-span-7 ${(offset + index) % 2 !== 0 ? " md:order-2" : "" }" data-reveal="down">
            <div class="preview-wrapper group">
                <div class="preview-wrapper-ratio">

                    <!-- Gradient -->
                    <div class="preview-gradient"></div>

                    <!-- Browser -->
                    <div class="browser-frame">
                        ${project.preview ?? `<img class="project-image" src="${project.image}"
                            srcset="${project.small} 720w, ${project.image} 1440w"
                            sizes="(max-width: 767px) 92vw, (max-width: 1280px) 54vw, 665px"
                            loading="lazy" decoding="async" alt="${project.title} — ${project.type} preview">`}
                    </div>

                    <!-- Number -->
                    <div class="project-main-tech">
                        ${project.mainTech}
                    </div>

                    <!-- Owner -->
                    <div class="project-owner">
                        Bikram Bagdi
                    </div>

                </div>
            </div>
            ${project.controls ?? ""}
            <div aria-hidden="true" class="project-numbering">
                ${String(offset + index + 1).padStart(2, "0")}
            </div>
        </div>

        <!-- Right -->
        <div class="project-content md:col-span-5 ${(offset + index) % 2 !== 0 ? " md:order-1" : "" }" data-reveal="up">
            <div class="project-numbering hidden">
                ${String(offset + index + 1).padStart(2, "0")}
            </div>
            <p class="project-type">
                <span>${project.type}</span>
                ${project.date ? `<span></span><span>${project.date}</span>` : ""}
            </p>

            <h3 class="project-title">
                ${project.title}
            </h3>

            <ul class="project-stack">
                ${project.tech
                .map(
                (tech) => `
                <li>
                    <span class="project-stacked-item">
                        ${tech}
                    </span>
                </li>
                `
                )
                .join("")}
            </ul>

            <p class="project-role">
                <span>Role</span>

                <span class="inline-flex flex-col gap-1">
                    <span class="inline-block w-0.5 h-0.5 bg-secondary"></span>
                    <span class="inline-block w-0.5 h-0.5 bg-secondary"></span>
                </span>

                <span>${project.role}</span>
            </p>

            <p class="project-description">
                ${project.description}
            </p>

            ${project.study ? `<details class="study">
                <summary>Case study<span class="sr-only"> for ${project.title}</span></summary>
                <p>${project.study}</p>
            </details>` : ""}
            <div class="project-btns">

                ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" aria-label="View live demo of ${project.title}">

                    <span>Live Demo</span> ${buttonIcon("external")}

                </a>` : `<a href="#contact" class="btn btn-primary" aria-label="Discuss a similar project to ${project.title}">Discuss a similar project ${buttonIcon("external")}</a>`}
                ${project.github ? `
                <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" aria-label="GitHub source for ${project.title}">

                    <span>GitHub</span> ${buttonIcon("github")}
                </a>
                ` : ""}

            </div>

        </div>

    </article>
</div>
`
)
.join("");
}
export function Projects(){
return `
<section id="projects" class="py-16 sm:py-20 lg:py-24 bg-background text-primary">

    <div class="max-w-7xl mx-auto px-5">

        <div class="sec-top mb-12">
            <div>
                <p class="flex items-center gap-3"><span class="inline-block h-px w-10 bg-accent"></span> <span
                        class="sec-title text-[10px]">02</span><span
                        class="inline-block w-0.5 h-0.5 bg-secondary"></span><span
                        class="sec-title text-[10px]">WHAT HAVE I BUILT?</span></p>
            </div>
            <div class="sec-heading mt-8 max-w-xs md:max-w-[70ch]">
                <h2>
  Selected <i class="text-accent">projects</i>
</h2>
            </div>
        </div>

        <div id="project-filters" class="flex flex-wrap justify-start gap-3 mb-20 md:mb-24">

            ${renderProjectFilters(projectFilters)}

        </div>

        <p class="sr-only" role="status" id="project-count"></p>
        <div id="projects-list" tabindex="-1">
            ${renderCards(featuredProjects)}
        </div>

        <details id="more-work">
          <summary>More projects</summary>
          ${projects.filter(item => !featuredProjects.includes(item)).map(item => `
            <article class="mb-8">
              <h3>${item.title}</h3>
              <p>${item.description}</p>
              ${item.study ? `<p>${item.study}</p>` : ""}
              ${item.live ? `<a class="underline" href="${item.live}">Visit ${item.title}</a>` : ""}
              ${item.github ? `<a class="underline" href="${item.github}">${item.title} on GitHub</a>` : ""}
            </article>`).join("")}
        </details>
        <div class="text-center mt-12">
          <button class="btn btn-secondary" id="show-projects" aria-controls="projects-list" aria-expanded="false">Show ${projects.length - featuredProjects.length} more projects</button>
        </div>
    </div>
</section>
`;
}