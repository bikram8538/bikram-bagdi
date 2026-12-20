import inkIvory from "../assets/optimized/ink-ivory-banner-1440.webp";
import inkIvorySmall from "../assets/optimized/ink-ivory-banner-720.webp";
import finPocket from "../assets/optimized/fin-pocket-1440.webp";
import finPocketSmall from "../assets/optimized/fin-pocket-720.webp";
import aJobs from "../assets/optimized/ajobs-1440.webp";
import aJobsSmall from "../assets/optimized/ajobs-720.webp";
import equipMed from "../assets/optimized/equipmed-1440.webp";
import equipMedSmall from "../assets/optimized/equipmed-720.webp";
import finpocketDashboard from "../assets/optimized/finpocketDashboard-1440.webp";
import finpocketDashboardSmall from "../assets/optimized/finpocketDashboard-720.webp";
import websitesCalgary from "../assets/optimized/websitesCalgary-1440.webp";
import websitesCalgarySmall from "../assets/optimized/websitesCalgary-720.webp";
import opalStreet from "../assets/optimized/opalStreet-1440.webp";
import opalStreetSmall from "../assets/optimized/opalStreet-720.webp";
import rebuilto from "../assets/optimized/rebuilto-1440.webp";
import rebuiltoSmall from "../assets/optimized/rebuilto-720.webp";
import fillo from "../assets/optimized/fillo-1440.webp";
import filloSmall from "../assets/optimized/fillo-720.webp";
import portfolio from "../assets/optimized/portfolio-1440.webp";
import portfolioSmall from "../assets/optimized/portfolio-720.webp";



export const projects = [
    {
        id: 1,
        palette: ["#bc2947", "#4c101e", "#f2bc77"],
        title: "Ink & Ivory",
        mainTech: "Tailwind CSS",
        image: inkIvory,
        small: inkIvorySmall,
        category: ["tailwind"],
        type: "Bookstore & Digital Library",
        date: "Mar 2025",
        role: "Frontend Development",
        description: "I built a bookstore interface that lets readers browse collections and explore individual books.",
        study: "The challenge was to show several collections without crowding the page. I used Tailwind for the layout and Swiper for browsable shelves. Readers can move through one shelf while keeping their place on the page.",
        tech: [
            "Tailwind CSS",
            "jQuery",
            "Swiper JS",
            "Vercel"
        ],
        live: "https://ink-and-ivory.vercel.app/",
        github: "https://github.com/bikram8538/ink-and-ivory",
    },

    {
        id: 2,
        palette: ["#a3ed22", "#243916", "#5cba54"],
        title: "Fin Pocket",
        mainTech: "Custom CSS",
        image: finPocket,
        small: finPocketSmall,
        category: ["custom-css"],
        type: "Finance Tracker",
        date: "Mar 2026",
        role: "HTML Frontend Development",
        description: "A finance landing page that introduces budgeting and savings tools through a sequence of illustrated sections.",
        tech: [
            "Custom CSS",
            "Jquery",
            "AOS"
        ],
        live: "https://bikram8538.github.io/fin-pocket/",
        github: "https://github.com/bikram8538/fin-pocket/",
    },
    {
        id: 3,
        palette: ["#c2d854", "#35361d", "#9eac68"],
        title: "FinPocket Dashboard",
        mainTech: "Grid Layout",
        image: finpocketDashboard,
        small: finpocketDashboardSmall,
        category: ["custom-css", "responsive-design"],
        type: "Finance Tracking Dashboard",
        date: "Mar 2026",
        role: "Frontend Development",
        description: "I turned account balances, cash flow and recent transactions into a single dashboard view.",
        study: "The overview has to work for a quick balance check and a closer look at individual transactions. I used CSS Grid to group related figures and kept the transaction list separate from the summary cards. This is a frontend demo with sample data.",
        tech: [
            "HTML5",
            "CSS Grid",
        ],
        live: "https://bikram8538.github.io/dashboard-finpocket/",
        github: "https://github.com/bikram8538/dashboard-finpocket",
    },
    {
        id: 4,
        palette: ["#7068ed", "#16369f", "#26d5ee"],
        title: "EquipMed",
        image: equipMed,
        small: equipMedSmall,
        mainTech: "Custom CSS",
        category: ["custom-css", "responsive-design"],
        type: "Medical Equipment Catalog",
        date: "Jan 2026",
        role: "Frontend Development",
        description: "A product catalog organized around diagnostic, surgical and laboratory equipment so visitors can browse by category.",
        tech: [
            "HTML5",
            "CSS3",
            "JavaScript",
        ],
        live: "https://bikram8538.github.io/Medical-Equipment/",
        github: "https://github.com/bikram8538/Medical-Equipment",
    },
    {
        id: 5,
        palette: ["#93bdff", "#243e6b", "#5082be"],
        title: "Ajobs",
        mainTech: "Bootstrap",
        image: aJobs,
        small: aJobsSmall,
        category: ["bootstrap"],
        type: "Job Search & Portal",
        date: "Oct 2025",
        role: "Frontend Development",
        description: "A job portal interface that connects category browsing, company profiles and job listings using Bootstrap and jQuery.",
        tech: [
            "Bootstrap",
            "Jquery",
            "AOS",
            "GitHub"
        ],
        live: "https://bikram8538.github.io/ajobs/",
        github: "https://github.com/bikram8538/ajobs",
    },
    {
        id: 6,
        palette: ["#eee43a", "#4d4610", "#f8b538"],
        title: "Websites Calgary",
        mainTech: "WordPress",
        image: websitesCalgary,
        small: websitesCalgarySmall,
        category: ["wordpress"],
        type: "Business Website",
        date: "Jul 2026",
        role: "WordPress Development",
        description: "A WordPress business site with Elementor Pro layouts for editing page content visually.",
        tech: [
            "Elementor Pro",
            "PHP",
            "MySQL"
        ],
        live: "https://websitescalgary.great-site.net/?i=1",
        github: "", // Leave blank or remove if the code is private
    },
    {
        id: 7,
        palette: ["#dfaf7b", "#774932", "#fae4bd"],
        title: "Opal Street",
        mainTech: "WordPress",
        image: opalStreet,
        small: opalStreetSmall,
        category: ["wordpress"],
        type: "Business Website",
        date: "Jul 2026",
        role: "WordPress Development",
        description: "A business site built with Elementor, with responsive page layouts and a consistent navigation structure.",
        tech: [
            "WordPress",
            "PHP",
            "CSS3",
            "Elementor", // Update based on page builders or plugins used
            "MySQL"
        ],
        live: "https://opal-street.free.nf/?i=1",
        github: "", // Leave blank or remove if the source code is private
    },
    {
        id: 8,
        palette: ["#ff7f32", "#562e24", "#9e9b8d"],
        title: "Rebuilto",
        mainTech: "WordPress",
        image: rebuilto,
        small: rebuiltoSmall,
        category: ["wordpress"],
        type: "Construction & Renovation", // Or "Business Website" / "Architecture"
        date: "Jul 2026",
        role: "WordPress Development",
        description: "I organized renovation services and project examples into a WordPress site for visitors comparing construction work.",
        study: "Service pages explain the type of work on offer. The project showcase gives visitors a way to see examples. I used Elementor for both layouts so their content can be edited visually in WordPress.",
        tech: [
            "WordPress",
            "PHP",
            "CSS3",
            "Elementor", // Adjust page builder or plugins as needed
            "MySQL"
        ],
        live: "https://rebuilto.talk4fun.net/",
        github: "", // Leave blank or remove if private
    },
    {
        id: 9,
        palette: ["#86a7bf", "#203653", "#c4975e"],
        title: "Fillo",
        mainTech: "WordPress",
        image: fillo,
        small: filloSmall,
        category: ["wordpress"],
        type: "Business Website",
        date: "Jul 2026",
        role: "WordPress Development",
        description: "A business website with Elementor layouts and custom CSS for the presentation of its content.",
        tech: [
            "WordPress",
            "PHP",
            "CSS3",
            "Elementor", // Adjust page builder or plugins as needed
            "MySQL"
        ],
        live: "https://fillo.loveslife.biz/?i=1",
        github: "", // Leave blank or remove if private
    },
    {
        id: 10,
        palette: ["#ffbb48", "#563418", "#ffe4ad"],
        title: "Personal Portfolio",
        mainTech: "Vite + JavaScript",
        image: portfolio,
        small: portfolioSmall,
        category: ["javascript", "tailwind"],
        type: "Portfolio Website",
        date: "Jul 2026",
        role: "Frontend Development",
        description: "The portfolio you’re viewing. I built the project filters, scroll animations and theme switcher with JavaScript.",
        study: "Filtering ten projects down to two used to leave the contact form invisible. The page was shorter but the animation still used its old position. I switched to viewport-based reveals so the form follows the layout as it changes.",
        tech: [
  "JavaScript",
  "Vite",
  "Tailwind CSS",
  "Vercel",
  "GitHub"
],
        live: "https://bikram-bagdi.vercel.app/",
        github: "https://github.com/bikram8538/bikram-bagdi",
    },

];

// The order here determines the four projects on the landing page.
export const featuredProjects = [1, 3, 8, 5].map(id => projects.find(project => project.id === id));
