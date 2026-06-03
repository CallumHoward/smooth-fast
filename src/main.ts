import "./style.css";
import { createProgressBar } from "./progressBar.ts";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app not found");

app.append(
  createProgressBar({ label: "Not smooth", variant: "jerky" }),
  createProgressBar({ label: "Smooth", variant: "smooth" }),
);
