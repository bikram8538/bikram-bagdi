import { initInstagram } from "./js/instagram";
import "./css/style.css";
import "./css/refinements.css";
import { initSocialProfiles } from "./js/socialProfiles";
import { inject } from '@vercel/analytics';
import { initLoader } from "./animations/loaderAnimation";

import { initScrollAnimations } from "./animations/scrollAnimations";
import { initSmoothScroll } from "./js/smoothScroll";

import "./css/skills.css";
import { initPersonalProjects } from "./components/personalProjects";
import { initNavbar } from "./js/navbar";

import { initSkillsFilter } from "./js/skillsFilter";
import { initProjectColors } from "./js/projectColors";
import { initProjectFilter } from "./js/projectFilter";
import { initContact } from "./js/contact";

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
initSocialProfiles();
initScrollAnimations();
initInstagram();
