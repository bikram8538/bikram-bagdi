import { skillGroups } from "../data/skillsData";
import { skillFilters } from "../data/skillFiltersData";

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
          <details class="skill-row" data-filter="${categories[index]}">
            <summary><span>${group.title}</span>
              <span class="skill-names">${group.skills.map(skill => skill.name).join(" · ")}</span>
            </summary>
            <dl>${group.skills.map(skill => `<div>
              <dt>${skill.name}</dt><dd>${skill.description}</dd>
            </div>`).join("")}</dl>
          </details>`).join("")}
      </div>
    </div>
  </section>`;
}
