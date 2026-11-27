import type { ImageMetadata } from "astro";
import { tech, type Technology } from "./technologies";

import tribuLogo from "../assets/logos/tribu.png";
import materialShellLogo from "../assets/logos/material-shell.svg";
import tastrLogo from "../assets/logos/tastr.svg";
import bemyeyeLogo from "../assets/logos/bme_logo_new.png";
import localeyesLogo from "../assets/logos/localeyes_logo.png";
import cnrsLogo from "../assets/logos/cnrs.svg";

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
  icon?: "videogame" | "school";
  title: string;
  startDate: string;
  endDate: string;
  description: string;
  categories?: { title: string; bulletPoints: string[] }[];
  products: Product[];
}

export const experiences: Experience[] = [
  {
    logo: tribuLogo,
    title: "Founder of Tribu",
    startDate: "June 2021",
    endDate: "Today",
    description:
      "Discover Tribu, the open-source mobile application that brings people together in private groups, allowing you to hang out with the people who matter most, whether it's your family, friends, or colleagues. Say goodbye to complicated account creation processes because Tribu makes it easy to join and connect instantly.",
    products: [
      {
        title: "Tribu Flutter App",
        description: "Cross platform mobile application built with Flutter and Firebase",
        technologies: [tech.flutter, tech.materialDesign],
        showcases: [{ type: "image", src: tribuShowcase, alt: "Tribu app screens" }],
        links: [
          { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.tribu.default" },
          {
            name: "App Store",
            url: "https://apps.apple.com/us/app/tribu-lets-live-together/id1620848629?platform=iphone",
          },
        ],
      },
    ],
  },
  {
    logo: materialShellLogo,
    title: "Founder of Material Shell",
    startDate: "October 2018",
    endDate: "Today",
    description:
      "After working for several years building mobile applications and web applications I decided to **rethink** the interface I use the most: the **desktop interface**.\n\nI created Material Shell, a modern open source desktop interface for Linux.",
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
