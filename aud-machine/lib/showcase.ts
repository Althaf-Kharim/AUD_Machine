// Showcase slides, media reel items, and interactive comparison data.
// Every visual slot falls back gracefully to a branded animated visual card
// until the corresponding file exists in public/images/photos/ (or public/videos/).
// Remember per docs/AUD-MASTER-BRIEF.md: never invent stats, partners, awards,
// testimonials, pricing, or CBSE-authorisation claims, and keep illustrative
// visuals honestly tagged.

export type ShowcaseMediaType = "image" | "video";

export type ShowcaseSlide = {
  id: string;
  title: string;
  subtitle: string;
  category: "Lab Setup" | "Robotics & Sensors" | "Drone Club" | "Prototypes" | "Circuits & Code";
  type: ShowcaseMediaType;
  src: string; // e.g. "/images/photos/hero-lab.png" or "/videos/demo.mp4"
  poster?: string; // used when type === "video"
  alt: string;
  visualNote: "Illustrative visual" | "Enhanced hardware view" | "Enhanced lab view" | "Real clip";
  motion: "zoom-in" | "pan-right" | "zoom-out" | "pan-left";
};

export const heroSlides: ShowcaseSlide[] = [
  {
    id: "lab-overview",
    title: "Modular STEM & Robotics Workbenches",
    subtitle: "Arduino, sensors, prototyping cars, and 3D-printing zones under one roof",
    category: "Lab Setup",
    type: "image",
    src: "/images/photos/stem-lab-hero-angle.png",
    alt: "Wide diagonal view of a modern STEM lab with blue feature wall, lightbulb wheel, tool pegboard, illuminated cabinet, humanoid robot, and drone on dark workbenches",
    visualNote: "Enhanced lab view",
    motion: "zoom-in",
  },
  {
    id: "sensor-build",
    title: "Sensors, Servos & Real Circuits",
    subtitle: "Hands-on wiring and live microcontroller testing with breadboards and USB code upload",
    category: "Robotics & Sensors",
    type: "image",
    src: "/images/photos/robotics-sensor-build.png",
    alt: "Close-up of hands connecting an Arduino board, ultrasonic distance sensor, micro servo, and glowing green LED on a breadboard",
    visualNote: "Enhanced hardware view",
    motion: "pan-right",
  },
  {
    id: "drone-club",
    title: "DIY Drone & Controller Engineering",
    subtitle: "From laser-cut frames and flight electronics to dual-joystick control",
    category: "Drone Club",
    type: "image",
    src: "/images/photos/drone-controller-build.png",
    alt: "Close-up of hands holding a dual red-joystick wooden controller above a wooden DIY quadcopter drone with white propellers",
    visualNote: "Enhanced hardware view",
    motion: "zoom-out",
  },
  {
    id: "acrylic-4wd",
    title: "Four-Wheel Robot Prototyping",
    subtitle: "Testing power delivery, motor wiring, and chassis balance at the lab bench",
    category: "Prototypes",
    type: "image",
    src: "/images/photos/acrylic-4wd-lab.png",
    alt: "Hands adjusting jumper wires on a clear acrylic four-wheel robot car prototype with a yellow 3D printer blurred in the background",
    visualNote: "Enhanced hardware view",
    motion: "pan-left",
  },
  {
    id: "chassis-build",
    title: "Modular Chassis & Wiring Builds",
    subtitle: "Real components students assemble, debug, and upgrade across grades",
    category: "Prototypes",
    type: "image",
    src: "/images/photos/black-4wd-chassis.png",
    alt: "Close-up of hands holding a black four-wheel robot car chassis with yellow wheels, microcontroller, and mini breadboard",
    visualNote: "Enhanced hardware view",
    motion: "zoom-in",
  },
  {
    id: "coding-breadboard",
    title: "From Code to Glowing Hardware",
    subtitle: "Writing logic on screen and seeing immediate response on the breadboard",
    category: "Circuits & Code",
    type: "image",
    src: "/images/photos/coding-led-breadboard.png",
    alt: "Over-the-shoulder view of hands wiring warm glowing LEDs on a breadboard linked by blue USB cable to a laptop showing code",
    visualNote: "Illustrative visual",
    motion: "pan-right",
  },
];

export const reelCategories = [
  "All",
  "Lab Setup",
  "Robotics & Sensors",
  "Drone Club",
  "Prototypes",
  "Circuits & Code",
] as const;

export type ReelCategory = (typeof reelCategories)[number];

export type ComparisonRow = {
  id: string;
  dimension: string;
  typical: string;
  aud: string;
};

export const comparisonRows: ComparisonRow[] = [
  {
    id: "start",
    dimension: "Starting point",
    typical: "Hands over boxed kits and asks students to copy fixed assembly steps.",
    aud: "Starts with the concept (5E method), then uses hardware to test and prove the idea.",
  },
  {
    id: "path",
    dimension: "Year-by-year path",
    typical: "Isolated workshops that repeat similar builds with no clear progression.",
    aud: "One structured pathway from Grade 1 to 10 with outcomes, STEM links, and SDG/CG mapping.",
  },
  {
    id: "tools",
    dimension: "Tools & systems",
    typical: "Locks schools into one proprietary board or single-brand kit ecosystem.",
    aud: "Combines open electronics, mechanisms, sensors, 3D design, coding, and everyday materials.",
  },
  {
    id: "teachers",
    dimension: "Teacher enablement",
    typical: "Drops off equipment and manuals without ongoing classroom mentoring.",
    aud: "Trains school teachers (or deploys instructors) with lesson plans and project guidance.",
  },
  {
    id: "support",
    dimension: "After Year 1",
    typical: "Once boxes are delivered, broken parts and syllabus updates are the school's problem.",
    aud: "Plans lab maintenance, consumables restocking, showcases, and annual reviews together.",
  },
];

export type BuildStage = {
  step: number;
  label: string;
  phase: string;
  headline: string;
  studentAction: string;
  teacherRole: string;
  imageSrc: string;
  imageAlt: string;
  visualNote: string;
};

export const buildStages: BuildStage[] = [
  {
    step: 1,
    label: "Engage",
    phase: "Ask a real question",
    headline: "Start with curiosity, not a parts list",
    studentAction: "Observe an everyday problem, predict what might work, and debate possible mechanisms.",
    teacherRole: "Guides inquiry with real-world prompts and quick demos before handing out tools.",
    imageSrc: "/images/photos/hero-lab.png",
    imageAlt: "STEM lab bench set up for inquiry and hands-on discovery",
    visualNote: "Illustrative visual",
  },
  {
    step: 2,
    label: "Explore",
    phase: "Wire & assemble",
    headline: "Build circuits and frames hands-on",
    studentAction: "Connect sensors, LEDs, motors, and structural parts to see how real systems behave.",
    teacherRole: "Coaches safe tool handling, troubleshooting habits, and teamwork across the bench.",
    imageSrc: "/images/photos/robotics-sensor-build.png",
    imageAlt: "Hands wiring an ultrasonic sensor, servo, and breadboard circuit",
    visualNote: "Enhanced hardware view",
  },
  {
    step: 3,
    label: "Explain",
    phase: "Connect code & theory",
    headline: "Link the build back to classroom STEM",
    studentAction: "Upload code, test readings, and explain why voltage, geometry, or logic changed the output.",
    teacherRole: "Maps each hands-on observation directly to Science, Maths, and Engineering concepts.",
    imageSrc: "/images/photos/coding-led-breadboard.png",
    imageAlt: "Hands linking breadboard LEDs to laptop code via USB",
    visualNote: "Illustrative visual",
  },
  {
    step: 4,
    label: "Elaborate",
    phase: "Iterate & prototype",
    headline: "Modify the system for a new challenge",
    studentAction: "Tune motor control, adjust balance, add sensors, or test a wooden drone controller frame.",
    teacherRole: "Encourages redesign cycles so mistakes become part of engineering refinement.",
    imageSrc: "/images/photos/acrylic-4wd-lab.png",
    imageAlt: "Hands adjusting jumper wires on an acrylic four-wheel robot prototype",
    visualNote: "Enhanced hardware view",
  },
  {
    step: 5,
    label: "Evaluate",
    phase: "Demonstrate & reflect",
    headline: "Present working systems with confidence",
    studentAction: "Demo completed rovers, drones, or sensor systems, explain trade-offs, and document results.",
    teacherRole: "Assesses practical understanding through working demos, reflections, and peer feedback.",
    imageSrc: "/images/photos/drone-controller-build.png",
    imageAlt: "Hands presenting a wooden DIY quadcopter and dual-joystick controller",
    visualNote: "Enhanced hardware view",
  },
];
