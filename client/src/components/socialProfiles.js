import { buttonIcon } from "./buttonIcon";
import { sliderArrow } from "./sliderArrow";

const profiles = [
  { name: "GitHub", handle: "@bikram8538", url: "https://github.com/bikram8538", icon: "github" },
  { name: "LinkedIn", handle: "/in/bikram8538", url: "https://www.linkedin.com/in/bikram8538/", mark: "in" },
  { name: "Instagram", handle: "@bikram.zip", url: "https://www.instagram.com/bikram.zip/", icon: "instagram" },
  { name: "Facebook", handle: "@bikram8538", url: "https://www.facebook.com/bikram8538", mark: "f" },
];

function profileIcon(profile) {
  if (profile.icon === "github") return buttonIcon("github");
  if (profile.icon === "instagram") return `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>`;
  return `<span aria-hidden="true" class="profile-mark">${profile.mark}</span>`;
}

export function SocialProfiles() {
  return `
    <div class="social-profiles" aria-labelledby="social-profiles-title">
      <div class="social-profiles-heading">
        <h3 id="social-profiles-title">Find me <i class="text-accent">elsewhere.</i></h3>
        <div class="social-controls" hidden>
          <button type="button" aria-controls="social-profile-track" aria-label="Previous social profiles" aria-disabled="true">${sliderArrow(-1)}</button>
          <button type="button" aria-controls="social-profile-track" aria-label="Next social profiles" aria-disabled="false">${sliderArrow(1)}</button>
        </div>
      </div>
      <ul id="social-profile-track" class="social-profile-track" data-reveal="right" data-lenis-prevent-horizontal aria-label="Social profiles">
        ${profiles.map(profile => `
          <li>
            <a class="social-profile-card" href="${profile.url}" target="_blank" rel="noopener noreferrer">
              <span class="social-profile-icon">${profileIcon(profile)}</span>
              <span class="social-profile-copy"><strong>${profile.name}</strong><small>${profile.handle}</small></span>
              ${buttonIcon("external")}
            </a>
          </li>
        `).join("")}
      </ul>
    </div>`;
}
