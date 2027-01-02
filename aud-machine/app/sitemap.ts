import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const liveRoutes = [
  "/",
  "/about",
  "/solutions",
  "/solutions/composite-skill-lab",
  "/solutions/atal-tinkering-lab",
  "/solutions/stem-robotics-lab",
  "/solutions/makerspace-lab",
  "/curriculum",
  "/gallery",
  "/shop",
  "/how-we-work",
  "/teacher-training",
  "/projects",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return liveRoutes.map((route) => ({
    url: `${site.url}${route === "/" ? "" : route}`,
  }));
}
