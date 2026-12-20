export function initSkillsFilter() {
  const buttons = document.querySelectorAll("#skill-filters button");
  const groups = document.querySelectorAll(".skill-row");
  // Older browsers do not enforce exclusive groups for named details.
  if (!("name" in HTMLDetailsElement.prototype)) {
    for (const group of groups) {
      group.addEventListener("toggle", () => {
        if (!group.open) return;
        for (const other of groups) {
          if (other !== group) other.open = false;
        }
      });
    }
  }

  // Closing a long panel above the selected row can hide its heading.
  for (const group of groups) {
    const summary = group.querySelector("summary");
    summary.addEventListener("click", () => {
      requestAnimationFrame(() => {
        if (group.open && summary.getBoundingClientRect().top < 64) {
          group.scrollIntoView({ block: "start", behavior: "instant" });
        }
      });
    });
  }

  buttons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    for (const item of buttons) {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    }
    let firstMatch;
    for (const group of groups) {
      group.hidden = filter !== "all" && group.dataset.filter !== filter;
      if (!group.hidden && !firstMatch) firstMatch = group;
      group.open = group === firstMatch;
    }
  }));
}
