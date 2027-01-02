// Single source of truth for company details.
// Search the project for "PLACEHOLDER" or "XXXX" to find what to replace.

export const site = {
  name: "AUD Machine",
  fullName: "AUD Machine (Aspire, Unravel, Discover)",
  tagline: "Little Curiosities, Limitless Creations",
  secondaryTagline: "Inspiring Minds. Enabling Possibilities.",
  description:
    "STEM, robotics, AI and IoT labs, curriculum, kits and teacher training for K-12 schools.",
  copyrightYear: 2027,
  // PLACEHOLDER: set NEXT_PUBLIC_SITE_URL to the production domain at launch
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),

  // PLACEHOLDER: official domain email pending domain purchase; also set Web3Forms key & socials
  contact: {
    phone: "+91 8088063325",
    email: "TODO_DOMAIN_EMAIL",
    address: "#57, Hesserghatta Main Road, Bengaluru",
    whatsapp: "918088063325", // digits only, with country code
  },
  // PLACEHOLDER: free key from web3forms.com (sends form answers to your email)
  formAccessKey: "XXXXXXXX-WEB3FORMS-ACCESS-KEY",
  // PLACEHOLDER: replace "#" with real links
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
      { label: "Composite Skill Lab", href: "/solutions/composite-skill-lab", desc: "Multi-sector skill lab for CBSE schools" },
      { label: "Atal Tinkering Lab", href: "/solutions/atal-tinkering-lab", desc: "Setup and support for ATL" },
      { label: "STEM and Robotics Lab", href: "/solutions/stem-robotics-lab", desc: "Robotics, IoT and AI projects" },
      { label: "Makerspace Lab", href: "/solutions/makerspace-lab", desc: "Design, build and test space" },
    ],
  },
  { label: "Curriculum", href: "/curriculum" },
  {
    label: "Services",
    href: "/how-we-work",
    children: [
      { label: "How we work", href: "/how-we-work", desc: "From first visit to ongoing support" },
      { label: "Teacher training", href: "/teacher-training", desc: "Training for school teachers" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
];

export const cta = { label: "Book a consultation", href: "/contact" };

export const footerLinks = {
  company: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Curriculum", href: "/curriculum" },
    { label: "Projects", href: "/projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "Shop Now", href: "/shop" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
};
