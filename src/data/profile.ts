import malt from "../assets/logos/malt.png";
import upwork from "../assets/logos/upwork.png";
import { tech, type Technology } from "./technologies";

// Typed so the entries without a logo stay assignable to Technology[].
const skills: Technology[] = [
  tech.flutter,
  tech.dart,
  tech.rust,
  tech.wayland,
  tech.typescript,
  tech.angular,
  tech.vuejs,
  tech.materialDesign,
  tech.linux,
  tech.dbus,
];

export const profile = {
  name: "Adrien Peslerbe",
  headline: "Digital Craftsman · OSS Product Maker · Problem solver",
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
  cv: [
    { name: "English", url: "/cv/adrien-peslerbe-cv-en.pdf" },
    { name: "Français", url: "/cv/adrien-peslerbe-cv-fr.pdf" },
  ],
  skills,
} as const;