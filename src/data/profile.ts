import malt from "../assets/logos/malt.png";
import upwork from "../assets/logos/upwork.png";
import { tech } from "./technologies";

export const profile = {
  name: "Adrien Peslerbe",
  headline: "Flutter Expert Consultant | Speaker",
  email: "adrien@pesler.be",
  socials: [
    { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/adrien-peslerbe/" },
    { name: "Github", icon: "github", url: "https://github.com/PapyElGringo" },
    { name: "Twitter", icon: "twitter", url: "https://twitter.com/PapyElGringo" },
  ],
  hireMe: [
    { name: "Malt", logo: malt, url: "https://www.malt.fr/profile/adrienpeslerbe" },
    { name: "Upwork", logo: upwork, url: "https://www.upwork.com/freelancers/~01ff40b8cfc9e9c128" },
  ],
  skills: [
    tech.materialDesign,
    tech.flutter,
    tech.angular,
    tech.vuejs,
    tech.ionic,
    tech.javascript,
    tech.typescript,
    tech.pwa,
  ],
} as const;
