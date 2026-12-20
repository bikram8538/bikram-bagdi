// Shared 24-unit outline icons for action links and buttons.
const paths = {
  work: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  download: "M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4",
  external: "M5 19 19 5M5 5h14v14",
  send: "M3 12h18m-7-7 7 7-7 7",
  github: "M9 22v-3c0-1 .2-1.7.8-2.3C5.6 16.2 3 14.4 3 9.9c0-1.7.5-3 1.6-4.1C4.2 4.6 4.3 3.3 4.8 2c1.7 0 3.1.8 4.3 1.6a13 13 0 0 1 5.8 0C16.1 2.8 17.5 2 19.2 2c.5 1.3.6 2.6.2 3.8C20.5 6.9 21 8.2 21 9.9c0 4.5-2.6 6.3-6.8 6.8.6.6.8 1.3.8 2.3v3M9 20c-4 1-4-2-6-3"
};

export function buttonIcon(name) {
  return `<svg class="action-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="${paths[name]}"/>
  </svg>`;
}
