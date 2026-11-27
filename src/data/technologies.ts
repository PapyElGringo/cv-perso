import type { ImageMetadata } from "astro";
import angular from "../assets/tech/angular-icon.svg";
import angularJs from "../assets/tech/AngularJS-logo.svg";
import materialDesign from "../assets/tech/material-icon.svg";
import ionic from "../assets/tech/ionic-icon.svg";
import pixiJs from "../assets/tech/bunny.png";
import d3Js from "../assets/tech/d3-logo.svg";
import typescript from "../assets/tech/typescript-logo.svg";
import javascript from "../assets/tech/javascript-logo.svg";
import gnome from "../assets/tech/gnome.svg";
import vuejs from "../assets/tech/vuejs.svg";
import vuetify from "../assets/tech/vuetify.svg";
import pwa from "../assets/tech/pwalogo.svg";
import flutter from "../assets/tech/flutter.svg";
import rust from "../assets/tech/rust.svg";
import dart from "../assets/tech/dart.svg";
import linux from "../assets/tech/linux.png";
import wayland from "../assets/tech/wayland.png";
import firebase from "../assets/tech/firebase.svg";
import lua from "../assets/tech/lua.svg";

export interface Technology {
  name: string;
  /** Optional: chips without a logo are rendered as text only. */
  icon?: ImageMetadata;
}

export const tech = {
  angular: { name: "Angular", icon: angular },
  angularJs: { name: "AngularJS", icon: angularJs },
  materialDesign: { name: "Material Design", icon: materialDesign },
  ionic: { name: "Ionic", icon: ionic },
  pixiJs: { name: "PixiJS", icon: pixiJs },
  d3Js: { name: "D3.js", icon: d3Js },
  typescript: { name: "TypeScript", icon: typescript },
  javascript: { name: "JavaScript", icon: javascript },
  gnome: { name: "GNOME Technologies", icon: gnome },
  vuejs: { name: "Vue.js", icon: vuejs },
  vuetify: { name: "Vuetify", icon: vuetify },
  pwa: { name: "Progressive Web App", icon: pwa },
  flutter: { name: "Flutter", icon: flutter },
  rust: { name: "Rust", icon: rust },
  dart: { name: "Dart", icon: dart },
  linux: { name: "Linux", icon: linux },
  wayland: { name: "Wayland", icon: wayland },
  dbus: { name: "D-Bus" },
  lua: { name: "Lua", icon: lua },
  awesomewm: { name: "AwesomeWM" },
  grpc: { name: "IPC / gRPC" },
  firebase: { name: "Firebase", icon: firebase },
} satisfies Record<string, Technology>;
