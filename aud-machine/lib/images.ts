// ============================================================
// Every photo on the site is listed here.
// PLACEHOLDER: while "src" is null, a branded placeholder shows.
// To use a real photo: save it in  public/images/photos/  and set
//   src: "/images/photos/your-file.jpg"
// ============================================================

export const images = {
  hero: { src: "/images/photos/stem-lab-hero-angle.png" as string | null, label: "Full STEM & Robotics Lab Layout" },
  kitStem: { src: null as string | null, label: "STEM and Robotics Kit" },
  kitOtto: { src: null as string | null, label: "Otto Robot Kit" },
  kitDog: { src: null as string | null, label: "Dog Robot Kit" },
  kit3d: { src: null as string | null, label: "3D Kit" },
};

export type ImageKey = keyof typeof images;
