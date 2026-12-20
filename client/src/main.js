import { initInstagram } from "./js/instagram";
import "./css/style.css";
import { inject } from '@vercel/analytics';
import { Loader } from "./components/loader";
import { initLoader } from "./animations/loaderAnimation";

import { initScrollAnimations } from "./animations/scrollAnimations";
import { initSmoothScroll } from "./js/smoothScroll";

import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { About } from "./components/about";
import { Skills } from "./components/skills";
import { Projects } from "./components/projects";
import { PersonalProjects, initPersonalProjects } from "./components/personalProjects";
import { Contact } from "./components/contact";
import { Footer } from "./components/footer";


import { initNavbar } from "./js/navbar";

import { initSkillsFilter } from "./js/skillsFilter";
import { initProjectColors } from "./js/projectColors";
import { initProjectFilter } from "./js/projectFilter";
import { initContact } from "./js/contact";
// import { showToast } from "./js/toast";

document.querySelector("#app").innerHTML = `
${Loader()}
${Navbar()}
<main id="main" tabindex="-1">
${Hero()}
${About()}
${Projects()}
${PersonalProjects()}
${Skills()}
${Contact()}
</main>
${Footer()}
`;

// Initialize Vercel Analytics
inject();

initSmoothScroll();
initNavbar();

initSkillsFilter();
initProjectFilter();
initProjectColors();
initPersonalProjects();
initContact();
initLoader();
initScrollAnimations();
initInstagram();
