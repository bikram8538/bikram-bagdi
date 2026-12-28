import { buttonIcon } from "./buttonIcon";

const services = [
  {
    title: "Frontend Development",
    description: "Responsive, accessible interfaces built from your designs.",
    path: "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
    includes: ["Figma to responsive HTML, CSS and JavaScript", "Interactive components and mobile layouts", "Performance and accessibility-conscious implementation"],
  },
  {
    title: "WordPress Development",
    description: "Flexible WordPress websites your team can update with confidence.",
    path: "M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
    includes: ["WordPress and Elementor website development", "Reusable page templates and editable content", "Responsive layouts and practical site maintenance"],
  },
  {
    title: "WooCommerce Stores",
    description: "Storefronts that make products easy to find and manage.",
    path: "M4 7h16l1 14H3L4 7ZM8 7V5a4 4 0 0 1 8 0v2",
    includes: ["Product listings and store layouts", "Responsive cart and checkout interfaces", "Manageable product and content workflows"],
  },
];

export function Services() {
  return `
    <section id="services" class="py-16 sm:py-20 lg:py-24 bg-background text-primary" aria-labelledby="services-title">
      <div class="max-w-7xl mx-auto px-5">
        <div class="services-heading" data-reveal="up">
          <h2 id="services-title">How I can <i class="text-accent">help.</i></h2>
          <a href="#contact" class="talk-link">Discuss your project ${buttonIcon("external")}</a>
        </div>
        <div class="service-grid">
          ${services.map(service => `
            <div class="service-card-slot" data-reveal="up">
              <details class="service-card">
                <summary>
                  <span class="service-icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${service.path}"/></svg>
                  </span>
                  <span class="service-title">${service.title}</span>
                  <span class="service-description">${service.description}</span>
                  <span class="service-expand"><span>What's included</span>
                    <span class="service-plus" aria-hidden="true">+</span>
                  </span>
                </summary>
                <div class="service-details">
                  <ul>${service.includes.map(item => `<li>${item}</li>`).join("")}</ul>
                </div>
              </details>
            </div>
          `).join("")}
        </div>
      </div>
    </section>`;
}
