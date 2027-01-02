import { mediaById, heroSlideIds } from "./media";

export type ShowcaseSlide = {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
  visualNote: string;
};

export const heroSlides: ShowcaseSlide[] = heroSlideIds.map((id) => {
  const m = mediaById[id];
  return {
    id: m.id,
    src: m.src,
    alt: m.alt,
    label: m.title,
    caption: m.caption,
    visualNote: m.visualNote,
  };
});

export const comparisonRows = [
  {
    dimension: "Starting point",
    typical: "Ships a sealed box of kits and leaves schools to figure out fit.",
    aud: "Studies your room, timetable, grade mix, and goals before planning.",
  },
  {
    dimension: "Year-by-year path",
    typical: "Isolated one-off workshops with repeated activities.",
    aud: "90 structured projects across Grades 1 to 10 with outcomes and SDG links.",
  },
  {
    dimension: "Tools & systems",
    typical: "Locks classrooms into one proprietary kit brand.",
    aud: "Uses real mechanisms, open microcontrollers, sensors, CAD, and code.",
  },
  {
    dimension: "Teacher enablement",
    typical: "Single handover demo at delivery time.",
    aud: "Hands-on educator prep, lesson flow walkthroughs, and ongoing guidance.",
  },
  {
    dimension: "After Year 1",
    typical: "Broken parts stay unused in cupboards.",
    aud: "Planned maintenance, consumables restocking, and annual reviews.",
  },
];
