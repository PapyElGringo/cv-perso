import type { ImageMetadata } from "astro";
import { tech, type Technology } from "./technologies";

import tribuLogo from "../assets/logos/tribu.png";
import materialShellLogo from "../assets/logos/material-shell.svg";
import tastrLogo from "../assets/logos/tastr.svg";
import bemyeyeLogo from "../assets/logos/bme_logo_new.png";
import localeyesLogo from "../assets/logos/localeyes_logo.png";
import cnrsLogo from "../assets/logos/cnrs.svg";
import freeExplorersLogo from "../assets/logos/free-explorers.svg";

import tribuShowcase from "../assets/showcase/tribu.png";
import msWebsite from "../assets/showcase/material-shell-website.png";
import tastrOnboarding from "../assets/showcase/tastr-onboarding.png";
import tastrHome from "../assets/showcase/tastr-home.png";
import bemyeyeMobile from "../assets/showcase/bemyeye-mobile.jpg";
import bemyeyeInstore from "../assets/showcase/bemyeye-instore.jpeg";
import netting from "../assets/showcase/netting.png";
import erakion from "../assets/showcase/erakion.png";

export type Showcase =
  | { type: "image"; src: ImageMetadata; alt: string }
  | { type: "youtube"; id: string; title: string };

export interface Link {
  name: string;
  /** External URL. */
  url?: string;
  /** Embedded page opened in a full-screen dialog instead of a new tab. */
  dialog?: string;
}

export interface Product {
  /** Optional logo shown next to the title. */
  logo?: ImageMetadata;
  title: string;
  /** Markdown-lite: **bold** and blank-line paragraphs. */
  description: string;
  technologies: Technology[];
  showcases: Showcase[];
  links: Link[];
}

export interface Experience {
  /** Either a logo image or a built-in icon name. */
  logo?: ImageMetadata;
  icon?: "videogame" | "school" | "layers" | "briefcase";
  title: string;
  startDate: string;
  endDate: string;
  description: string;
  categories?: { title: string; bulletPoints: string[] }[];
  products: Product[];
}

export const experiences: Experience[] = [
  {
    logo: freeExplorersLogo,
    title: "Creator of Veshell — Free Explorers",
    startDate: "July 2023",
    endDate: "Today",
    description:
      "Veshell is a Linux environment that aims to provide a workflow that **reduces the need to manipulate windows**, feels more natural to navigate, and is **accessible to everyone**.\n\nIn order to achieve that goal, Veshell provides an environment that is **predictable** and **persists across sessions**. Every decision you make along the way is remembered, which lets you build your own layout simply by using Veshell.",
    products: [
      {
        title: "Veshell",
        description:
          "- **Spatial model**: a predictable grid of rows, arranged your way.\n- **Navigation**: move by direction, with keyboard, mouse, touch or controller.\n- **Persistence**: your layout is saved as you go and comes back after a reboot.\n- **Application tiles**: each app keeps its tile, even closed, with four display modes.\n- **Monitors and screens**: split a monitor into screens; each keeps its layout, even unplugged.\n- **Interface**: panels to see where everything is, and an Overview with the Helm.\n\nA Wayland compositor written in Rust, embedding a Flutter engine that draws the application surfaces. **717 stars** on GitHub, announced at the Ubuntu Summit 2023.\n\nI own the whole chain: the Rust compositor on top of smithay, the embedded Flutter engine and the rendering of every surface, the bindings to D-Bus, BlueZ, NetworkManager and PulseAudio, the packaging (Arch, Nix) and the CI.\n\nI keep our forks of smithay and of the Flutter engine in sync with upstream, review contributions and write the documentation.",
        technologies: [tech.rust, tech.flutter, tech.dart, tech.wayland, tech.dbus],
        showcases: [],
        links: [
          { name: "View the source on Github", url: "https://github.com/free-explorers/veshell" },
          { name: "veshell.com", url: "https://veshell.com" },
        ],
      },
    ],
  },
  {
    icon: "briefcase",
    title: "Freelance — Flutter products",
    startDate: "February 2024",
    endDate: "March 2025",
    description:
      "Two client products, both Flutter, at the two ends of the same job: an **embedded Linux** interface, and a **mobile app** designed and delivered end to end.",
    products: [
      {
        title: "NW / IECharge — charging terminal interface",
        description:
          "Operator-facing interface of electric vehicle charging terminals, for NW (IECharge, FrenchTech Next40). Flutter running on Linux inside the terminal, wired to the station back end through **IPC and gRPC** services.",
        technologies: [tech.flutter, tech.dart, tech.linux, tech.grpc],
        showcases: [],
        links: [],
      },
      {
        title: "Keldate — networking app",
        description:
          "Cross-platform Flutter application for a professional networking product, from interface design to delivery.",
        technologies: [tech.flutter, tech.dart, tech.materialDesign],
        showcases: [],
        links: [],
      },
    ],
  },
  {
    logo: tribuLogo,
    title: "Founder of Tribu",
    startDate: "June 2021",
    endDate: "2022",
    description:
      "Tribu brings people together in **private groups** to organise their life: messaging, shared lists, expenses with automatic balancing, events and tasks. No account creation — you join with an invitation link.\n\nAll the data is **encrypted on the client**: a 32-byte key per group, generated on the device and kept in the platform secure storage (Keychain / Keystore), applied to every message and file before they travel over a WebRTC peer-to-peer network.",
    products: [
      {
        title: "Tribu Flutter App",
        description:
          "Cross platform Flutter application with client-side encryption: messages and files are encrypted on the device and exchanged over a WebRTC peer-to-peer network.",
        technologies: [tech.flutter, tech.dart, tech.materialDesign],
        showcases: [{ type: "image", src: tribuShowcase, alt: "Tribu app screens" }],
        links: [{ name: "View the source on Github", url: "https://github.com/free-explorers/tribu" }],
      },
    ],
  },
  {
    icon: "briefcase",
    title: "Client missions — Angular developer & UX designer",
    startDate: "November 2020",
    endDate: "August 2021",
    description:
      "Freelance missions through Malt, at the junction of design and code: **six responsive Material Design screens**, then an **Angular Universal** application, then Angular and Firebase features for a logistics product.",
    products: [
      {
        title: "Angular Universal application",
        description:
          "Design of six responsive Material Design screens, then implementation of a server-rendered Angular Universal application (TypeScript, SASS, HTML5).",
        technologies: [tech.angular, tech.typescript, tech.materialDesign],
        showcases: [],
        links: [],
      },
      {
        title: "Logistics product",
        description: "Angular and Firebase features, plus UX design, for a logistics startup.",
        technologies: [tech.angular, tech.typescript, tech.firebase],
        showcases: [],
        links: [],
      },
    ],
  },
  {
    logo: tastrLogo,
    title: "Mobile App Developer - Product & UX Designer",
    startDate: "October 2019",
    endDate: "February 2020",
    description:
      "Assisted two talented friends in order to realize their vision of the perfect recommendation platform by providing a full featured Angular PWA Mobile App.",
    products: [
      {
        title: "PWA Mobile Application",
        description:
          "Full featured angular PWA Mobile App: authentication, registration, on-boarding, home, searchable and filtrable list, detail view, offline mode, internationalization",
        technologies: [tech.angular, tech.materialDesign, tech.pwa],
        showcases: [
          { type: "image", src: tastrOnboarding, alt: "tastr on-boarding screen" },
          { type: "image", src: tastrHome, alt: "tastr home screen" },
        ],
        links: [{ name: "Try tastr on Mobile", url: "https://m.tastr.us" }],
      },
    ],
  },
  {
    logo: materialShellLogo,
    title: "Founder of Material Shell",
    startDate: "October 2018",
    endDate: "2022",
    description:
      "After working for several years building mobile applications and web applications I decided to **rethink** the interface I use the most: the **desktop interface**.\n\nMaterial Shell gathered **7,241 stars and 180 forks**: a modern open source desktop interface for Linux, whose development now lives on in Veshell.",
    products: [
      {
        title: "Material Shell",
        description:
          "Designed to **simplify** navigation and **reduce** the need to **manipulate** windows in order to **improve productivity**. It's meant to be 100% **predictable** and bring the benefits of tools coveted by professionals to everyone.",
        technologies: [tech.typescript, tech.materialDesign, tech.gnome],
        showcases: [{ type: "youtube", id: "Wc5mbuKrGDE", title: "Material Shell showcase" }],
        links: [{ name: "View the source on Github", url: "https://github.com/material-shell/material-shell" }],
      },
      {
        title: "material-awesome",
        description:
          "The first iteration, before Material Shell: a Material and mouse-driven configuration for AwesomeWM 4.3, **679 stars**.",
        technologies: [tech.lua, tech.awesomewm],
        showcases: [],
        links: [{ name: "View the source on Github", url: "https://github.com/material-shell/material-awesome" }],
      },
      {
        title: "Material Shell Website",
        description:
          "Project website designed to look like Material Shell and allow watching the showcase video while reading the documentation and installation instructions.",
        technologies: [tech.vuejs, tech.vuetify, tech.typescript],
        showcases: [{ type: "image", src: msWebsite, alt: "material-shell.com website" }],
        links: [{ name: "Access the website", url: "https://material-shell.com/" }],
      },
    ],
  },
  {
    logo: bemyeyeLogo,
    title: "Lead Developer at BeMyEye",
    startDate: "May 2016",
    endDate: "October 2018",
    description:
      "Following the fusion between LocalEyes and BeMyEye I had the opportunity to build my own team and step up as Lead Front-end Developer.",
    products: [
      {
        title: "Mobile App",
        description: "User Mobile Application dedicated to realize missions all around the world",
        technologies: [tech.angular, tech.ionic, tech.materialDesign, tech.typescript],
        showcases: [{ type: "image", src: bemyeyeMobile, alt: "BeMyEye mobile app" }],
        links: [{ name: "Try BeMyEye application", url: "http://onelink.to/a2vh6t" }],
      },
      {
        title: "Client Dashboard",
        description:
          "WYSIWIG missions editor, dynamic dashboard of missions result, missions validation interface",
        technologies: [tech.angular, tech.materialDesign, tech.typescript],
        showcases: [],
        links: [],
      },
      {
        title: "InStore",
        description: "Database of in-store marketing activations found by shoppers",
        technologies: [tech.angular, tech.materialDesign, tech.typescript],
        showcases: [{ type: "image", src: bemyeyeInstore, alt: "BeMyEye InStore" }],
        links: [],
      },
    ],
  },
  {
    logo: localeyesLogo,
    title: "Frontend Developer at LocalEyes",
    startDate: "July 2015",
    endDate: "May 2016",
    description:
      "Single Front-end Developer, responsible of the development of the front-end products",
    products: [
      {
        title: "Mobile App",
        description: "User Mobile Application dedicated to realize missions all around the country",
        technologies: [tech.ionic, tech.materialDesign, tech.javascript],
        showcases: [],
        links: [],
      },
      {
        title: "Client Dashboard",
        description:
          "WYSIWIG missions editor, dynamic dashboard of missions result, missions validation interface",
        technologies: [tech.angularJs, tech.materialDesign, tech.javascript],
        showcases: [],
        links: [],
      },
    ],
  },
  {
    logo: cnrsLogo,
    title: "Serious Game Development for CNRS - Netting",
    startDate: "July 2014",
    endDate: "January 2015",
    description:
      "Conception and development of a serious game to illustrate the results of sociological research by Claire Bidart",
    categories: [
      {
        title: "Claire Bidart's research",
        bulletPoints: [
          "Une enquête longitudinale qualitative sur l’évolution des réseaux sociaux et l’entrée dans la vie adulte. Cette enquête suit un panel de 87 jeunes qui sont interrogés tous les trois ans (1995, 1998, 2001, 2004, 2007, puis en 2015). Sont étudiés leurs cheminements vers la vie adulte, les interactions entre les diverses sphères de leur vie (études, travail, couple, famille, loisirs, résidences...) et les articulations entre l’évolution de leur réseau relationnel et leurs modes d’insertion sociale.",
        ],
      },
    ],
    products: [
      {
        title: "Game",
        description: "Creation of a node graph engine with D3.js as base",
        technologies: [tech.d3Js, tech.javascript],
        showcases: [{ type: "image", src: netting, alt: "Netting serious game" }],
        links: [{ name: "Play at Netting", dialog: "/netting/play.html" }],
      },
    ],
  },
  {
    icon: "videogame",
    title: "Independent Game Development",
    startDate: "July 2012",
    endDate: "July 2015",
    description:
      "Development of my own video game with goals of learning new languages, technologies and new experiences on how to create a product from conception to release.",
    products: [
      {
        title: "Game",
        description: "",
        technologies: [tech.pixiJs, tech.javascript],
        showcases: [{ type: "image", src: erakion, alt: "Erakion game" }],
        links: [],
      },
    ],
  },
  {
    icon: "school",
    title: "BTS Informatique de Gestion option : développeur",
    startDate: "2010",
    endDate: "2012",
    description: "",
    products: [],
  },
];
