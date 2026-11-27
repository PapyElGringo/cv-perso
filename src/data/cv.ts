// Content of the downloadable CV (one page, A4), in English and French.
// Rendered by src/pages/cv/[lang].astro and printed to PDF by scripts/build-cv-pdf.mjs.

export type Lang = "en" | "fr";

interface CvEntry {
  title: string;
  dates: string;
  subtitle?: string;
  bullets: string[];
  tags?: string;
}

export interface Cv {
  lang: Lang;
  documentTitle: string;
  name: string;
  headline: string;
  contact: string[];
  links: { label: string; url: string }[];
  summary: string;
  labels: { experience: string; skills: string; education: string };
  experience: CvEntry[];
  skills: [string, string][];
  education: string;
}

const links = [
  { label: "adrien.pesler.be", url: "https://adrien.pesler.be" },
  { label: "linkedin.com/in/adrien-peslerbe", url: "https://www.linkedin.com/in/adrien-peslerbe/" },
  { label: "github.com/PapyElGringo", url: "https://github.com/PapyElGringo" },
  { label: "veshell.com", url: "https://veshell.com" },
];

export const cv: Record<Lang, Cv> = {
  en: {
    lang: "en",
    documentTitle: "Adrien Peslerbe — Full-stack engineer — CV",
    name: "Adrien Peslerbe",
    headline: "Full-stack engineer — product-minded, open source, adapts to the stack at hand",
    contact: ["adrien@pesler.be", "France · full remote"],
    links,
    summary:
      "I build end-to-end digital products — for myself or for clients — and I take the stack the product needs: Dart/Flutter, Rust, TypeScript, Angular, or the shell, packaging and CI that actually get it shipped. Since 2012 that has meant front-end development, then leading a front-end team, then owning whole products from the first sketch to the release. Most of my recent work is public and used by thousands of people.",
    labels: { experience: "Experience", skills: "Skills", education: "Education" },
    experience: [
      {
        title: "Veshell — Free Explorers, open source",
        dates: "2023 – now",
        subtitle: "Creator and lead developer · 717★ · announced at Ubuntu Summit 2023",
        bullets: [
          "A “not-desktop” environment for Linux: a Wayland compositor in Rust on top of smithay, embedding a Flutter Engine that draws application surfaces and handles input.",
          "Own the whole chain: spatial navigation model, D-Bus / BlueZ / NetworkManager / PulseAudio bindings, Arch and Nix packaging, CI, releases.",
          "Keep the smithay and Flutter engine forks in sync with upstream, review contributions, run the issue tracker, write the docs.",
        ],
        tags: "Rust · Flutter · Wayland · D-Bus · CI/CD",
      },
      {
        title: "Freelance — Flutter products (NW / IECharge, Keldate)",
        dates: "2024 – 2025",
        bullets: [
          "Operator-facing interface of IECharge electric vehicle charging terminals: Flutter on Linux, wired to the station’s back end through IPC and gRPC services.",
          "Cross-platform Flutter app for Keldate, a professional networking product — interface design through to delivery.",
        ],
        tags: "Flutter · Linux · IPC / gRPC",
      },
      {
        title: "Tribu — mobile app developer & product designer",
        dates: "2021 – 2022",
        bullets: [
          "Designed and shipped a group-organisation Flutter app with client-side encryption: per-group key in the device secure storage, encrypted messages and files over a WebRTC peer-to-peer network. Released as open source.",
        ],
        tags: "Flutter · Dart · product design",
      },
      {
        title: "Client missions — Angular developer & UX designer (Lemasson, Gaston)",
        dates: "2020 – 2021",
        bullets: [
          "Angular Universal application and six responsive Material Design screens, then Angular / Firebase features and UX design for a logistics product.",
        ],
        tags: "Angular · TypeScript · Firebase · Material Design",
      },
      {
        title: "tastr — lead front-end developer & UX architect",
        dates: "2019 – 2020",
        bullets: [
          "Delivered the whole client application of a recommendation startup alone: an Angular PWA with authentication, onboarding, searchable lists, offline mode and internationalisation.",
        ],
        tags: "Angular · TypeScript · PWA",
      },
      {
        title: "Material Shell — creator and maintainer, open source",
        dates: "2018 – 2022",
        subtitle: "7,241★ · 180 forks · after material-awesome, a tiling configuration with 679★",
        bullets: [
          "Designed and built a keyboard-driven, tile-based desktop interface for GNOME, used daily by an international community; built its website and documentation (Vue.js, TypeScript) and ran every release.",
        ],
        tags: "JavaScript / GJS · GNOME · Vue.js · TypeScript",
      },
      {
        title: "BeMyEye — lead front-end developer",
        dates: "2016 – 2018",
        bullets: [
          "After the LocalEyes merger, built the front-end team and led it, hiring and mentoring its developers.",
          "Shipped the shopper mobile app used worldwide, the client dashboard (WYSIWYG mission editor, analytics, validation) and InStore — working directly with product and design on mission flow, data model and reporting.",
        ],
      },
      {
        title: "LocalEyes — front-end developer",
        dates: "2015 – 2016",
        bullets: ["Sole front-end developer: the mission mobile app (Ionic) and the client dashboard (AngularJS)."],
      },
      {
        title: "CNRS / LEST — serious game developer",
        dates: "2014 – 2015",
        bullets: [
          "Node-graph engine on D3.js and its interface, visualising twenty years of sociological panel data for Claire Bidart’s research.",
        ],
      },
    ],
    skills: [
      ["Languages", "Dart, Rust, TypeScript / JavaScript, HTML / CSS, Shell"],
      ["Front end", "Flutter, Vue.js, Angular (2+ and AngularJS), PWA, Material Design, accessibility-minded UI"],
      ["Services", "IPC and gRPC integrations, Firebase, API design and consumption, D-Bus interfaces"],
      ["Systems", "Wayland (smithay), Linux desktop and embedded, containers, packaging (PKGBUILD, Nix)"],
      ["Practices", "Git, code review, CI/CD (GitHub Actions), automated testing, technical documentation"],
      ["Product", "UX and interface design, prototyping, product framing, remote and async work"],
      ["Also", "/e/OS user on a Fairphone, daily use of AI-assisted development tooling on my projects and with teams"],
    ],
    education:
      "BTS Informatique de Gestion, option developer, 2010 – 2012 — then self-taught: independent game development, 2012 – 2015.",
  },
  fr: {
    lang: "fr",
    documentTitle: "Adrien Peslerbe — Ingénieur full-stack — CV",
    name: "Adrien Peslerbe",
    headline: "Ingénieur full-stack — profil produit, open source, à l’aise sur la stack en place",
    contact: ["adrien@pesler.be", "France · 100 % remote"],
    links,
    summary:
      "Je construis des produits numériques de bout en bout — pour moi ou pour des clients — et je prends la stack dont le produit a besoin : Dart/Flutter, Rust, TypeScript, Angular, ou le shell, le packaging et la CI qui permettent de livrer vraiment. Depuis 2012, cela a été le développement front-end, puis la direction d’une équipe front-end, puis la responsabilité de produits entiers. L’essentiel de mon travail récent est public et utilisé par des milliers de personnes.",
    labels: { experience: "Expérience", skills: "Compétences", education: "Formation" },
    experience: [
      {
        title: "Veshell — Free Explorers, open source",
        dates: "2023 – aujourd’hui",
        subtitle: "Créateur et lead developer · 717★ · présenté à l’Ubuntu Summit 2023",
        bullets: [
          "Un environnement « not-desktop » pour Linux : un compositeur Wayland en Rust au-dessus de smithay, embarquant un moteur Flutter qui dessine les surfaces applicatives et gère les entrées.",
          "Je porte toute la chaîne : modèle de navigation spatiale, bindings D-Bus / BlueZ / NetworkManager / PulseAudio, packaging Arch et Nix, CI, releases.",
          "Je maintiens nos forks de smithay et du moteur Flutter en phase avec l’upstream, je relis les contributions, je tiens le tracker et la documentation.",
        ],
        tags: "Rust · Flutter · Wayland · D-Bus · CI/CD · maintenance de forks",
      },
      {
        title: "Freelance — produits Flutter (NW / IECharge, Keldate)",
        dates: "2024 – 2025",
        bullets: [
          "Interface opérateur des bornes de recharge IECharge : Flutter sous Linux, relié au back-end de la borne via des services IPC et gRPC.",
          "Application Flutter multiplateforme pour Keldate, un produit de réseau professionnel — de la conception d’interface à la livraison.",
        ],
        tags: "Flutter · Linux · IPC / gRPC",
      },
      {
        title: "Tribu — développeur mobile & designer produit",
        dates: "2021 – 2022",
        bullets: [
          "Conception et livraison d’une application Flutter d’organisation de groupe avec chiffrement côté client : clé par groupe dans le stockage sécurisé de l’appareil, messages et fichiers chiffrés sur un réseau pair-à-pair WebRTC. Code ouvert.",
        ],
        tags: "Flutter · Dart · design produit",
      },
      {
        title: "Missions client — développeur Angular & designer UX (Lemasson, Gaston)",
        dates: "2020 – 2021",
        bullets: [
          "Application Angular Universal et six écrans responsive Material Design, puis fonctionnalités Angular / Firebase et design UX pour un produit logistique.",
        ],
        tags: "Angular · TypeScript · Firebase · Material Design",
      },
      {
        title: "tastr — lead front-end developer & UX architect",
        dates: "2019 – 2020",
        bullets: [
          "Livraison seul de toute l’application cliente d’une startup de recommandation : une PWA Angular avec authentification, onboarding, listes filtrables, mode hors-ligne et internationalisation.",
        ],
        tags: "Angular · TypeScript · PWA",
      },
      {
        title: "Material Shell — créateur et mainteneur, open source",
        dates: "2018 – 2022",
        subtitle: "7 241★ · 180 forks · après material-awesome, une configuration en tuiles à 679★",
        bullets: [
          "Conception et développement d’une interface de bureau en tuiles pilotée au clavier pour GNOME, utilisée quotidiennement par une communauté internationale ; site et documentation (Vue.js, TypeScript), et toutes les releases.",
        ],
        tags: "JavaScript / GJS · GNOME · Vue.js · TypeScript",
      },
      {
        title: "BeMyEye — lead front-end developer",
        dates: "2016 – 2018",
        bullets: [
          "Après la fusion avec LocalEyes, création de l’équipe front-end et direction de celle-ci : recrutement et mentorat des développeurs.",
          "Livraison de l’app mobile des shoppers utilisée dans le monde entier, du dashboard client (éditeur de missions WYSIWYG, analytics) et d’InStore, avec le produit et le design sur le parcours de mission et le modèle de données.",
        ],
      },
      {
        title: "LocalEyes — développeur front-end",
        dates: "2015 – 2016",
        bullets: ["Seul développeur front-end : l’application mobile de mission (Ionic) et le dashboard client (AngularJS)."],
      },
      {
        title: "CNRS / LEST — développeur de serious game",
        dates: "2014 – 2015",
        bullets: [
          "Moteur de graphe de nœuds en D3.js et son interface, pour visualiser vingt ans de données d’enquête sociologique (recherche de Claire Bidart).",
        ],
      },
    ],
    skills: [
      ["Langages", "Dart, Rust, TypeScript / JavaScript, HTML / CSS, Shell"],
      ["Front-end", "Flutter, Vue.js, Angular (2+ et AngularJS), PWA, Material Design, interfaces accessibles"],
      ["Services", "intégrations IPC et gRPC, Firebase, conception et consommation d’API, interfaces D-Bus"],
      ["Systèmes", "Wayland (smithay), Linux desktop et embarqué, conteneurs, packaging (PKGBUILD, Nix)"],
      ["Pratiques", "Git, revue de code, CI/CD (GitHub Actions), tests automatisés, documentation technique"],
      ["Produit", "UX et design d’interface, prototypage, cadrage produit, travail remote et asynchrone"],
      ["Aussi", "Fairphone sous /e/OS au quotidien ; outils de dev assistés par IA, sur mes projets comme en équipe"],
    ],
    education:
      "BTS Informatique de Gestion, option développeur, 2010 – 2012 — puis autodidacte : développement de jeux vidéo en indépendant, 2012 – 2015.",
  },
};
