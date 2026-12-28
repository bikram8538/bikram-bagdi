// The same card templates power the initial HTML and interactive filters.
import { Loader } from "./components/loader";
import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { About } from "./components/about";
import { Services } from "./components/services";
import { Projects } from "./components/projects";
import { PersonalProjects, promptRelay } from "./components/personalProjects";
import { Skills } from "./components/skills";
import { Contact } from "./components/contact";
import { Footer } from "./components/footer";
import { featuredProjects } from "./data/projectsData";

export function render(html) {
  const main = [Hero, About, Services, Projects, PersonalProjects, Skills, Contact]
    .map(component => component()).join("\n");
  const page = `${Loader()}${Navbar()}<main id="main" tabindex="-1">
    ${main}
  </main>${Footer()}`;
  return html.replace("<!-- portfolio -->", () => page)
    .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
      (_, start, data, end) => start + graph(JSON.parse(data)) + end);
}

function graph(data) {
  const nodes = data["@graph"];
  const profile = nodes.find(node => node["@type"] === "ProfilePage");
  const author = profile.mainEntity;
  const works = [...featuredProjects, promptRelay, {
    title: "Orki Gallery",
    description: "A WordPress gallery plugin for images and videos with six layouts, a shortcode, a Gutenberg block and an Elementor widget.",
    github: "https://github.com/bikram8538/Orki-Gallery"
  }].map(({title, description, github, live}) => ({
    "@id": profile.url + "#work-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    "@type": github ? "SoftwareSourceCode" : "CreativeWork",
    name: title, description, author,
    codeRepository: github || undefined, url: live || github || undefined
  }));
  profile.mentions = works.map(work => ({ "@id": work["@id"] }));
  nodes.push(...works);
  return JSON.stringify(data, null, 2).replaceAll("<", "\\u003c");
}
