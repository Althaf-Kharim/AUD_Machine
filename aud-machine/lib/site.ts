// ============================================================
// AUD Machine – single source of truth for company details.
// Anything marked PLACEHOLDER is temporary: search the whole
// project for "PLACEHOLDER" or "XXXX" to find what to replace.
// ============================================================

export const site = {
  name: "AUD Machine",
  fullName: "AUD Machine (Aspire, Unravel, Discover)",
  tagline: "Little Curiosities, Limitless Creations",
  secondaryTagline: "Inspiring Minds. Enabling Possibilities.",
  description:
    "STEM, Robotics, AI and IoT labs, curriculum, kits and teacher training for K-12 schools.",

  // Footer year is fixed on purpose (avoids reading the clock on the server).
  copyrightYear: 2026,

  // PLACEHOLDER – replace at the end
  contact: {
    phone: "+91 XXXXXXXXXX",
    email: "XXXXXXXXXX@XXXXXXXX.com",
    address: "XXXXXXXXXX, XXXXXXXXXX, XXXXXXXXXX",
    // digits only, with country code, no + or spaces (used for wa.me link)
    whatsapp: "91XXXXXXXXXX",
  },

  // PLACEHOLDER – replace "#" with the real page links at the end
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Facebook", href: "#" },
  ],
};

export type NavChild = { label: string; href: string; desc: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const nav: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "Composite Skill Lab",
        href: "/solutions/composite-skill-lab",
        desc: "Eight hands-on stations for CBSE schools",
      },
      {
        label: "Atal Tinkering Lab",
        href: "/solutions/atal-tinkering-lab",
        desc: "Electronics, 3D design and innovation",
      },
      {
        label: "STEM and Robotics Lab",
        href: "/solutions/stem-robotics-lab",
        desc: "Robotics, IoT and AI projects",
      },
      {
        label: "Makerspace Lab",
        href: "/solutions/makerspace-lab",
        desc: "A space to design, build and test",
      },
    ],
  },
  { label: "Curriculum", href: "/curriculum" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Teacher training",
        href: "/services/teacher-training",
        desc: "Hands-on training for school teachers",
      },
      {
        label: "Online classes",
        href: "/services/online-classes",
        desc: "Live STEM learning from home",
      },
      {
        label: "Summer camp",
        href: "/services/summer-camp",
        desc: "Build-and-learn holiday programmes",
      },
      {
        label: "Robots for rent",
        href: "/services/robots-for-rent",
        desc: "Robots for events and demos",
      },
    ],
  },
  { label: "Shop", href: "/shop" },
  {
    label: "Explore",
    href: "/projects",
    children: [
      { label: "Projects", href: "/projects", desc: "What students build" },
      {
        label: "Competitions",
        href: "/competitions",
        desc: "Challenges and showcases",
      },
      { label: "Gallery", href: "/gallery", desc: "Photos from our labs" },
      { label: "Team", href: "/team", desc: "The people behind AUD Machine" },
    ],
  },
];

export const cta = { label: "Book a demo", href: "/book-a-demo" };

export const footerLinks = {
  company: [
    { label: "About us", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Curriculum", href: "/curriculum" },
    { label: "Gallery", href: "/gallery" },
    { label: "Competitions", href: "/competitions" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
};
