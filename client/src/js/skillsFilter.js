export function initSkillsFilter() {
  const buttons = document.querySelectorAll("#skill-filters button");
  const groups = document.querySelectorAll(".skill-row");
  buttons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    for (const item of buttons) {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    }
    for (const group of groups) {
      group.hidden = filter !== "all" && group.dataset.filter !== filter;
      group.open = filter === "all" ? group === groups[0] : !group.hidden;
    }
  }));
}
