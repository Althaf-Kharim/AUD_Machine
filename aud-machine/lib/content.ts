// Home page content. Wording is based on the AUD Machine brochure.
// Edit text here; the page layout picks it up automatically.
import type { ImageKey } from "./images";

export const pillars = [
  {
    title: "STEM learning programs",
    text: "Robotics, AI, 3D printing, IoT and drone technology, taught through hands-on, experiential learning.",
  },
  {
    title: "STEM lab establishment",
    text: "End-to-end lab setup: infrastructure, equipment, learning kits and technology integration.",
  },
  {
    title: "Curriculum and instructional excellence",
    text: "A structured STEM curriculum with 5E lesson planning, project-based learning, instructor deployment and teacher training.",
  },
  {
    title: "Student innovation and skill development",
    text: "Innovation challenges, exhibitions, project showcases and competitions that build creativity, logical thinking and problem-solving.",
  },
];

export const labs = [
  {
    title: "Composite Skill Lab",
    text: "Eight hands-on stations: circuits, 3D printing, software, mechanics, emerging technologies, safety, art and craft, and life skills.",
    href: "/solutions/composite-skill-lab",
    tone: "navy",
  },
  {
    title: "Atal Tinkering Lab",
    text: "Electronics, Arduino, 3D design and DIY projects where students prototype their own ideas.",
    href: "/solutions/atal-tinkering-lab",
    tone: "lime",
  },
  {
    title: "STEM and Robotics Lab",
    text: "Robot kits, sensors and microcontrollers, with AI and IoT projects that students program themselves.",
    href: "/solutions/stem-robotics-lab",
    tone: "mist",
  },
  {
    title: "Makerspace Lab",
    text: "An open workshop for designing, building and testing, with 3D printers, tools and materials.",
    href: "/solutions/makerspace-lab",
    tone: "cream",
  },
] as const;

export const fiveE = [
  { name: "Engage", text: "Spark curiosity with questions, real-life examples and demos." },
  { name: "Explore", text: "Investigate everyday objects and test ideas hands-on." },
  { name: "Explain", text: "Connect observations to science, technology, engineering and maths." },
  { name: "Elaborate", text: "Apply ideas to new situations and build creative solutions." },
  { name: "Evaluate", text: "Show learning through discussion, reflection and projects." },
];

export const grades = [
  {
    id: "grades-1-2",
    label: "Grades 1–2",
    title: "Early Robotics and Mechanics through STEM Learning",
  },
  {
    id: "grades-3-4",
    label: "Grades 3–4",
    title: "Foundational Engineering, Robotics and Exploratory STEM Learning",
  },
  {
    id: "grades-5-6",
    label: "Grades 5–6",
    title: "Applied Robotics, Microcontroller Programming and Intelligent STEM Systems",
  },
  {
    id: "grades-7-8",
    label: "Grades 7–8",
    title: "Advanced Robotics, IoT and Artificial Intelligence through Innovation and Design",
  },
  {
    id: "grades-9-10",
    label: "Grades 9–10",
    title: "Advanced Robotics, Intelligent Systems, Artificial Intelligence and Applied Engineering",
  },
];

export const kits: { name: string; text: string; image: ImageKey }[] = [
  {
    name: "STEM and Robotics Kit",
    text: "Modular components, sensors, motors and programmable controllers to explore electronics and build robots.",
    image: "kitStem",
  },
  {
    name: "Otto Robot Kit",
    text: "A DIY programmable humanoid robot that introduces robotics, electronics and coding.",
    image: "kitOtto",
  },
  {
    name: "Dog Robot Kit",
    text: "A four-legged programmable robot for learning robotics, motion control, sensors and coding.",
    image: "kitDog",
  },
  {
    name: "3D Kit",
    text: "A design and prototyping kit for turning digital ideas into real objects.",
    image: "kit3d",
  },
];

// PLACEHOLDER descriptions: please confirm these match what you offer.
export const services = [
  {
    title: "Teacher training",
    text: "Practical training so teachers can run the lab with confidence.",
    href: "/services/teacher-training",
  },
  {
    title: "Online classes",
    text: "Live STEM classes students can join from home.",
    href: "/services/online-classes",
  },
  {
    title: "Summer camp",
    text: "Build-and-learn programmes for the holidays.",
    href: "/services/summer-camp",
  },
  {
    title: "Robots for rent",
    text: "Rent robots for events, demos and school days.",
    href: "/services/robots-for-rent",
  },
];
