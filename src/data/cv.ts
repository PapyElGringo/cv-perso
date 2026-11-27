// Content of the downloadable CV (one page, A4), in English and French.
// Rendered by src/pages/cv/[lang].astro and printed to PDF by scripts/build-cv-pdf.mjs.
// Experience is ordered by end date (most recent first).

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
    documentTitle: "Adrien Peslerbe — Digital Craftsman — CV",
    name: "Adrien Peslerbe",
    headline: "Digital Craftsman · OSS Product Maker · Problem solver",
    contact: ["adrien@pesler.be", "France · full remote"],
    links,
    summary:
      "I design and build complete products, from the first sketch to the release, with whatever the problem needs: Flutter, Rust, TypeScript, Wayland, packaging and CI. Since 2012 I have gone from front-end developer to front-end team lead, then to making my own open source products — Material Shell (7,241★) and now Veshell. I want to put that craft into software that respects its users: open, private and under their control.",
    labels: { experience: "Experience", skills: "Skills", education: "Education" },
    experience: [
      {
        title: "Veshell — Free Explorers, open source",
        dates: "2023 – now",
        subtitle: "Creator and lead developer · 717★ · announced in my Ubuntu Summit 2023 talk",
        bullets: [
          "A predictable, persistent Linux environment that reduces the need to manipulate windows: a Wayland compositor in Rust (smithay) embedding a Flutter Engine that draws surfaces and handles input.",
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
        title: "Tribu — founder, product designer & mobile developer",
        dates: "2021 – 2022",
        bullets: [
          "Designed and shipped a privacy-first group-organisation app: no account (join by invitation link), per-group key in the device secure storage, messages and files encrypted on the client and exchanged peer-to-peer over WebRTC. Open source.",
        ],
        tags: "Flutter · Dart · end-to-end encryption · product design",
      },
      {
        title: "Material Shell — creator and maintainer, open source",
        dates: "2018 – 2022",
        subtitle: "7,241★ · 180 forks · 238k downloads · after material-awesome, a tiling configuration for AwesomeWM with 679★",
        bullets: [
          "Designed and built a keyboard-driven, tile-based desktop interface for GNOME, used daily by an international community; built its website and documentation (Vue.js) and ran every release.",
        ],
        tags: "TypeScript / GJS · GNOME · Vue.js",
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
        title: "tastr — front-end developer & UX architect",
        dates: "2019 – 2020",
        bullets: [
          "Sole developer of the whole client application of a recommendation startup: an Angular PWA with authentication, onboarding, searchable lists, offline mode and internationalisation.",
        ],
        tags: "Angular · TypeScript · PWA",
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
      ["Front end", "Flutter, Vue.js, Angular (2+ and AngularJS), PWA, Material Design"],
      ["Systems", "Wayland (smithay), Linux desktop and embedded, D-Bus, IPC / gRPC, packaging (PKGBUILD, Nix)"],
      ["Product", "UX and interface design (Penpot), prototyping, product framing, open source community and maintenance"],
      ["Practices", "Git, code review, CI/CD (GitHub Actions), technical documentation, AI-assisted development, remote and async work"],
      ["Values", "Open source, privacy and user control — /e/OS on a Fairphone as my daily driver"],
    ],
    education:
      "BTS Informatique de Gestion, option developer, 2010 – 2012 — then self-taught: independent game development, 2012 – 2015.",
  },
  fr: {
    lang: "fr",
    documentTitle: "Adrien Peslerbe — Artisan numérique — CV",
    name: "Adrien Peslerbe",
    headline: "Artisan numérique · Créateur de produits open source · Problem solver",
    contact: ["adrien@pesler.be", "France · 100 % remote"],
    links,
    summary:
      "Je conçois et je construis des produits complets, du premier croquis à la release, avec ce que le problème demande : Flutter, Rust, TypeScript, Wayland, packaging et CI. Depuis 2012, je suis passé du développement front-end à la direction d’une équipe front-end, puis à mes propres produits open source — Material Shell (7 241★) et aujourd’hui Veshell. Je veux mettre ce savoir-faire au service de logiciels qui respectent leurs utilisateurs : ouverts, privés et sous leur contrôle.",
    labels: { experience: "Expérience", skills: "Compétences", education: "Formation" },
    experience: [
      {
        title: "Veshell — Free Explorers, open source",
        dates: "2023 – aujourd’hui",
        subtitle: "Créateur et lead developer · 717★ · annoncé lors de mon talk à l’Ubuntu Summit 2023",
        bullets: [
          "Un environnement Linux prévisible et persistant qui réduit le besoin de manipuler des fenêtres : un compositeur Wayland en Rust (smithay) embarquant un moteur Flutter qui dessine les surfaces et gère les entrées.",
          "Toute la chaîne : modèle de navigation spatiale, bindings D-Bus / BlueZ / NetworkManager / PulseAudio, packaging Arch et Nix, CI, releases.",
          "Maintenance de nos forks de smithay et du moteur Flutter en phase avec l’upstream, relecture des contributions, suivi des tickets et documentation.",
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
        title: "Tribu — fondateur, designer produit & développeur mobile",
        dates: "2021 – 2022",
        bullets: [
          "Conception et livraison d’une app d’organisation de groupe pensée pour la vie privée : pas de compte (lien d’invitation), clé par groupe dans le stockage sécurisé de l’appareil, messages et fichiers chiffrés côté client et échangés en pair-à-pair via WebRTC. Code ouvert.",
        ],
        tags: "Flutter · Dart · chiffrement de bout en bout · design produit",
      },
      {
        title: "Material Shell — créateur et mainteneur, open source",
        dates: "2018 – 2022",
        subtitle: "7 241★ · 180 forks · 238 000 téléchargements · après material-awesome, une configuration en tuiles pour AwesomeWM à 679★",
        bullets: [
          "Conception et développement d’une interface de bureau en tuiles pilotée au clavier pour GNOME, utilisée quotidiennement par une communauté internationale ; site et documentation (Vue.js), et toutes les releases.",
        ],
        tags: "TypeScript / GJS · GNOME · Vue.js",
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
        title: "tastr — développeur front-end & architecte UX",
        dates: "2019 – 2020",
        bullets: [
          "Seul développeur de toute l’application cliente d’une startup de recommandation : une PWA Angular avec authentification, onboarding, listes filtrables, mode hors-ligne et internationalisation.",
        ],
        tags: "Angular · TypeScript · PWA",
      },
      {
        title: "BeMyEye — lead développeur front-end",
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
      ["Front-end", "Flutter, Vue.js, Angular (2+ et AngularJS), PWA, Material Design"],
      ["Systèmes", "Wayland (smithay), Linux desktop et embarqué, D-Bus, IPC / gRPC, packaging (PKGBUILD, Nix)"],
      ["Produit", "UX et design d’interface (Penpot), prototypage, cadrage produit, communauté et maintenance open source"],
      ["Pratiques", "Git, revue de code, CI/CD (GitHub Actions), documentation technique, développement assisté par IA, travail remote et asynchrone"],
      ["Valeurs", "Open source, vie privée et contrôle par l’utilisateur — /e/OS sur un Fairphone au quotidien"],
    ],
    education:
      "BTS Informatique de Gestion, option développeur, 2010 – 2012 — puis autodidacte : développement de jeux vidéo en indépendant, 2012 – 2015.",
  },
};
