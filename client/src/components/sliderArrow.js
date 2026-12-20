export function sliderArrow(direction) {
  return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="${direction < 0 ? 'rotate-180' : ''}">
      <path d="M3 12h17m-7-7 7 7-7 7"/>
    </svg>`;
}
