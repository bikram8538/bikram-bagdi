import { skillGroups } from "../data/skillsData";
import { skillFilters } from "../data/skillFiltersData";

import "../css/skills.css";

const icons = {
  1: "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
  2: "M2 12l10-5 10 5-10 5zM2 16l10 5 10-5M2 8l10-5 10 5",
  3: "M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 8v8m3 3a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M18 8v1q0 4-5 4H9q-3 0-3 3",
  4: "M4 6a8 3.5 0 1 0 16 0 8 3.5 0 1 0-16 0v12a8 3.5 0 0 0 16 0V6M4 12a8 3.5 0 0 0 16 0",
  5: "M3 3l12 4 3 8-3 3-8-3zM3 3l6 6m4 2a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 20l7-7 2 2-7 7z",
  6: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
};

export function Skills() {
  const categories = ["frontend", "cms", "tools", "backend", "tools", "learning"];
  return `
  <section id="skills" class="py-16 lg:py-24 text-primary bg-background">
    <div class="max-w-7xl mx-auto px-5">
      <p class="flex items-center gap-3 sec-title text-[10px]">
        <span class="h-px w-10 bg-accent"></span>04<span class="size-0.5 bg-secondary"></span>What I work with
      </p>
      <h2 class="mt-7">Skills <i class="text-accent">& tools</i></h2>
      <div id="skill-filters" class="flex flex-wrap gap-3 my-8">
        ${skillFilters.map(({ value, label }, i) => `
          <button class="filter-btn ${i === 0 ? 'active' : ''}" aria-controls="skill-list"
            aria-pressed="${i === 0}" data-filter="${value}">${label}</button>`).join("")}
      </div>
      <div id="skill-list">
        ${skillGroups.map((group, index) => `
          <details name="portfolio-skills" class="skill-row rounded-xl" data-filter="${categories[index]}" data-group="${group.id}" ${index === 0 ? "open" : ""}>
            <summary>
              <span class="skill-icon rounded-full" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[group.id]}"/></svg>
              </span>
              <span class="skill-title font-primary text-2xl md:text-3xl lg:text-[2rem] leading-[1.1] tracking-tight">${group.title}</span>
              <span class="skill-count font-secondary text-[10px] md:text-[11px] tracking-[0.18em] uppercase font-light">${group.skills.length} skills</span>
              <span class="skill-toggle rounded-full" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </span>
              <span class="skill-names" aria-hidden="true">${group.skills.map(skill => skill.name).join(" · ")}</span>
            </summary>
            <dl>${group.skills.map(skill => `<div>
              <dt>${skill.name}</dt><dd>${skill.description}</dd>
            </div>`).join("")}</dl>
          </details>`).join("")}
      </div>
    </div>
  </section>`;
}
