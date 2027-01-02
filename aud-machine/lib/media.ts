// Central registry of all 27 unbranded, enhanced AUD Machine visuals.
// Strict rule: each image is assigned to ONE unique content-page slot so zero images repeat across pages.
// All filenames use lowercase public/images/photos/ for Linux/Vercel compatibility.

export type MediaCategory =
  | "Lab Spaces"
  | "CSL Domains"
  | "Robotics & Sensors"
  | "IoT & AI"
  | "3D & Makerspace"
  | "Drone Club"
  | "Early STEM"
  | "Teacher Prep";

export type MediaItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: MediaCategory;
  aspect: "16:9" | "4:3";
  visualNote: "Enhanced lab view" | "Enhanced hardware view" | "Enhanced workshop view" | "Illustrative visual";
  assignedPage: string;
  assignedHref: string;
};

export const allMedia: MediaItem[] = [
  // ---- Homepage Hero Slideshow (3 unique) ----
  {
    id: "stem-lab-hero-angle",
    src: "/images/photos/stem-lab-hero-angle.png",
    alt: "Diagonal wide view of a bright modern STEM lab with illuminated lightbulb wall, humanoid robot, drone, and pegboard tool wall",
    title: "Integrated STEM Lab Space",
    caption: "Multi-zone lab layout combining electronics, prototyping tools, display stations, and storage.",
    category: "Lab Spaces",
    aspect: "16:9",
    visualNote: "Enhanced lab view",
    assignedPage: "Home — Hero Slide 1",
    assignedHref: "/",
  },
  {
    id: "robotics-sensor-build",
    src: "/images/photos/robotics-sensor-build.png",
    alt: "Close-up of hands wiring an Arduino board, ultrasonic distance sensor, micro servo, and glowing green LED on a breadboard",
    title: "Sensor & Actuator Wiring",
    caption: "Practical circuits connecting ultrasonic sensors, micro servos, and programmable boards.",
    category: "Robotics & Sensors",
    aspect: "4:3",
    visualNote: "Enhanced hardware view",
    assignedPage: "Home — Hero Slide 2",
    assignedHref: "/",
  },
  {
    id: "walking-robots-duo",
    src: "/images/photos/walking-robots-duo.png",
    alt: "3D-printed white and lime biped humanoid robot beside a navy and black quadruped walking robot prototype on a white desk",
    title: "Biped & Quadruped Prototypes",
    caption: "Advanced walking-robot assemblies illustrating mechanical joints, balance, and servo control.",
    category: "Robotics & Sensors",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Home — Hero Slide 3",
    assignedHref: "/",
  },

  // ---- Homepage Lab Cards (4 unique) ----
  {
    id: "stem-lab-wide",
    src: "/images/photos/stem-lab-wide.png",
    alt: "Front-facing wide view of a bright modern STEM lab with enclosed 3D printer, robot, drone, and illuminated cabinet",
    title: "Composite Skill Lab Layout",
    caption: "Structured workbenches, clear display zones, and organised storage suited for multi-sector learning.",
    category: "Lab Spaces",
    aspect: "16:9",
    visualNote: "Enhanced lab view",
    assignedPage: "Home — Composite Skill Lab Card",
    assignedHref: "/",
  },
  {
    id: "atl-prototyping-mat",
    src: "/images/photos/atl-prototyping-mat.png",
    alt: "Matte navy silicone soldering mat holding digital multimeter, caliper, wire strippers, precision drivers, soldering iron, microcontrollers, and servos",
    title: "Tinkering & Soldering Station",
    caption: "Organised measurement, wiring, and microcontroller bench built for safe student prototyping.",
    category: "3D & Makerspace",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Home — Atal Tinkering Lab Card",
    assignedHref: "/",
  },
  {
    id: "black-4wd-chassis",
    src: "/images/photos/black-4wd-chassis.png",
    alt: "Hands holding a black four-wheel robot car chassis with yellow wheels, microcontroller, and mini white breadboard",
    title: "4WD Mobile Robot Chassis",
    caption: "Hands-on drive-base assembly pairing DC motors, chassis design, and onboard sensing.",
    category: "Robotics & Sensors",
    aspect: "4:3",
    visualNote: "Enhanced hardware view",
    assignedPage: "Home — STEM & Robotics Lab Card",
    assignedHref: "/",
  },
  {
    id: "stem-lab-smart-display",
    src: "/images/photos/stem-lab-smart-display.png",
    alt: "Modern makerspace classroom with interactive display screen, dark-blue cabinets with warm lighting, workbenches, and 3D printer",
    title: "Interactive Makerspace Classroom",
    caption: "Dedicated teaching wall paired with hands-on tables for 5E demonstrations and team builds.",
    category: "Lab Spaces",
    aspect: "16:9",
    visualNote: "Enhanced lab view",
    assignedPage: "Home — Makerspace Lab Card",
    assignedHref: "/",
  },

  // ---- /solutions/composite-skill-lab (2 unique NCF-SE domain shots) ----
  {
    id: "csl-hydroponics",
    src: "/images/photos/csl-hydroponics.png",
    alt: "Compact classroom hydroponics rig with PVC channels holding green lettuce and basil seedlings and a moisture sensor probe",
    title: "Soil-Free Hydroponics Setup",
    caption: "Supports NCF-SE Work with Life Forms projects such as monitored classroom hydroponics.",
    category: "CSL Domains",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Composite Skill Lab",
    assignedHref: "/solutions/composite-skill-lab",
  },
  {
    id: "csl-human-services",
    src: "/images/photos/csl-human-services.png",
    alt: "Unbranded first-aid training kit with gauze and thermometer beside a budget pie chart notebook and blank grid cards",
    title: "First Aid & Financial Literacy",
    caption: "Supports NCF-SE Work in Human Services activities including basic first aid and budgeting.",
    category: "CSL Domains",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Composite Skill Lab",
    assignedHref: "/solutions/composite-skill-lab",
  },

  // ---- /solutions/atal-tinkering-lab (2 unique) ----
  {
    id: "stem-lab-3d-zone",
    src: "/images/photos/stem-lab-3d-zone.png",
    alt: "3D printing and tool-wall zone in a modern STEM lab with enclosed printer and blue pegboard tool rack",
    title: "3D Printing & Tool Wall",
    caption: "Dedicated fabrication bay with visible tool layout for rapid student iteration.",
    category: "3D & Makerspace",
    aspect: "16:9",
    visualNote: "Enhanced lab view",
    assignedPage: "Atal Tinkering Lab",
    assignedHref: "/solutions/atal-tinkering-lab",
  },
  {
    id: "modular-rover-kit",
    src: "/images/photos/modular-rover-kit.png",
    alt: "Blue, grey, and black brick-built mechanical rover resting on a smooth unbranded lime-green storage bin",
    title: "Modular Mechanical Rover",
    caption: "Reconfigurable structural parts for testing torque, balance, and chassis ideas fast.",
    category: "Robotics & Sensors",
    aspect: "4:3",
    visualNote: "Enhanced hardware view",
    assignedPage: "Atal Tinkering Lab",
    assignedHref: "/solutions/atal-tinkering-lab",
  },

  // ---- /solutions/stem-robotics-lab (2 unique) ----
  {
    id: "iot-weather-station",
    src: "/images/photos/iot-weather-station.png",
    alt: "Tabletop IoT weather station with Wi-Fi microcontroller wired to blue DHT sensor, mini OLED graph display, and solar panel",
    title: "IoT Weather Monitoring Station",
    caption: "Environmental sensing setup linking Wi-Fi microcontrollers, live OLED plots, and mini solar power.",
    category: "IoT & AI",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "STEM & Robotics Lab",
    assignedHref: "/solutions/stem-robotics-lab",
  },
  {
    id: "acrylic-4wd-lab",
    src: "/images/photos/acrylic-4wd-lab.png",
    alt: "Hands adjusting jumper wires on a clear acrylic four-wheel robot car prototype with a yellow 3D printer softly blurred behind",
    title: "Wiring & Troubleshooting 4WD Builds",
    caption: "Real wiring practice linking motors, controllers, power packs, and rapid prototyping.",
    category: "Robotics & Sensors",
    aspect: "4:3",
    visualNote: "Enhanced hardware view",
    assignedPage: "STEM & Robotics Lab",
    assignedHref: "/solutions/stem-robotics-lab",
  },

  // ---- /solutions/makerspace-lab (2 unique) ----
  {
    id: "3d-printing-gears",
    src: "/images/photos/3d-printing-gears.png",
    alt: "Macro close-up of a 3D printer nozzle fabricating interlocking lime green and navy blue mechanical spur gears",
    title: "3D-Printed Gear Systems",
    caption: "Students design, slice, and print interlocking gears to explore ratios and mechanical motion.",
    category: "3D & Makerspace",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Makerspace Lab",
    assignedHref: "/solutions/makerspace-lab",
  },
  {
    id: "hero-lab",
    src: "/images/photos/hero-lab.png",
    alt: "Sunlit STEM workbench with Arduino, ultrasonic sensor, micro servo, acrylic 4WD robot car, and enclosed 3D printer",
    title: "Open Makerspace Workbench",
    caption: "Clean, flexible desk setup for combining CAD, electronics, mechanisms, and testing.",
    category: "3D & Makerspace",
    aspect: "4:3",
    visualNote: "Enhanced lab view",
    assignedPage: "Makerspace Lab",
    assignedHref: "/solutions/makerspace-lab",
  },

  // ---- /curriculum (2 unique — NO robotics in Grades 1–2!) ----
  {
    id: "early-stem-mechanics",
    src: "/images/photos/early-stem-mechanics.png",
    alt: "Minimalist white tabletop with wooden ramp and marble, red and blue bar magnets with paperclips, folded paper bridges, wooden ruler, magnifying glass, and water beaker with cork and pebble",
    title: "Grades 1–2 Foundation Mechanics",
    caption: "Tactile science and engineering: ramps, buoyancy, magnets, measuring, and paper structures.",
    category: "Early STEM",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Curriculum",
    assignedHref: "/curriculum",
  },
  {
    id: "python-data-station",
    src: "/images/photos/python-data-station.png",
    alt: "Unbranded silver laptop showing navy, steel, and lime bar charts beside a breadboard sensor connected by blue USB cable",
    title: "Data Analysis & Sensor Logging",
    caption: "Upper-grade projects pairing Python charts and logic with live breadboard sensor data.",
    category: "IoT & AI",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Curriculum",
    assignedHref: "/curriculum",
  },

  // ---- /projects (2 unique) ----
  {
    id: "drone-controller-build",
    src: "/images/photos/drone-controller-build.png",
    alt: "Hands holding a wooden dual red-joystick remote controller above a laser-cut wooden DIY quadcopter drone",
    title: "DIY Drone & Controller Build",
    caption: "Exploratory aerodynamics and radio-control prototyping using lightweight wooden frames.",
    category: "Drone Club",
    aspect: "4:3",
    visualNote: "Enhanced hardware view",
    assignedPage: "Projects",
    assignedHref: "/projects",
  },
  {
    id: "ai-computer-vision",
    src: "/images/photos/ai-computer-vision.png",
    alt: "Dark laptop showing a glowing lime neural-network node diagram connected to a small USB webcam aimed at open hands on a white desk mat",
    title: "AI Hand-Gesture Recognition",
    caption: "Webcam-driven computer vision experiments exploring how AI models classify hand gestures.",
    category: "IoT & AI",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Projects",
    assignedHref: "/projects",
  },

  // ---- /teacher-training (2 unique) ----
  {
    id: "teacher-training-workshop",
    src: "/images/photos/teacher-training-workshop.png",
    alt: "Four adults viewed from behind and side in plain casual shirts collaborating over breadboard microcontroller kits and notebooks at a white table",
    title: "Guided Educator Workshop",
    caption: "Hands-on training sessions equipping teachers to run practical lab periods confidently.",
    category: "Teacher Prep",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Teacher Training",
    assignedHref: "/teacher-training",
  },
  {
    id: "instructor-4wd-bench",
    src: "/images/photos/instructor-4wd-bench.png",
    alt: "Three pairs of adult instructor hands in plain casual shirts wiring a wooden-and-acrylic four-wheel Arduino robot car beside a parts box",
    title: "Practical Kit Walkthroughs",
    caption: "Testing wiring, troubleshooting, and lesson flow before bringing activities into class.",
    category: "Teacher Prep",
    aspect: "4:3",
    visualNote: "Enhanced workshop view",
    assignedPage: "Teacher Training",
    assignedHref: "/teacher-training",
  },

  // ---- /about (2 unique) ----
  {
    id: "collaborative-blocks-table",
    src: "/images/photos/collaborative-blocks-table.png",
    alt: "Two pairs of hands in plain neutral sleeves assembling colorful building blocks and miniature trees beside a sorted tray",
    title: "Collaborative Problem Solving",
    caption: "Team-based building exercises encouraging communication, planning, and iteration.",
    category: "Early STEM",
    aspect: "4:3",
    visualNote: "Enhanced workshop view",
    assignedPage: "About",
    assignedHref: "/about",
  },
  {
    id: "block-city-build",
    src: "/images/photos/block-city-build.png",
    alt: "Overhead view of hands in plain grey sleeves constructing a colorful miniature block city next to a white sorted tray",
    title: "Spatial Design & Planning",
    caption: "Hands-on design tasks that introduce structures, sequencing, and sustainable thinking early.",
    category: "Early STEM",
    aspect: "4:3",
    visualNote: "Enhanced workshop view",
    assignedPage: "About",
    assignedHref: "/about",
  },

  // ---- /how-we-work (1 unique) ----
  {
    id: "coding-led-breadboard",
    src: "/images/photos/coding-led-breadboard.png",
    alt: "Over-the-shoulder view of hands wiring warm glowing LEDs on a breadboard connected by blue USB cable to a laptop showing code",
    title: "Concept-to-Code Delivery",
    caption: "Every session links theory on screen directly with working electronics on the bench.",
    category: "IoT & AI",
    aspect: "4:3",
    visualNote: "Enhanced hardware view",
    assignedPage: "How We Work",
    assignedHref: "/how-we-work",
  },

  // ---- Step 16: Dedicated Grade-Band Covers on /curriculum (3 unique) ----
  {
    id: "grades-3-4-simple-machines",
    src: "/images/photos/grades-3-4-simple-machines.png",
    alt: "Wooden tabletop showing a lever balance, brass pulley frame, wooden wheel-and-axle cart, meshing navy and lime gear board, pinwheel, simple bulb circuit, and arrow sequence tiles",
    title: "Grades 3–4 Simple Machines & Logic",
    caption: "Hands-on levers, pulleys, gears, simple electrical pathways, and visual sequencing models.",
    category: "Early STEM",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Curriculum (Grades 3–4)",
    assignedHref: "/curriculum#grades-3-4",
  },
  {
    id: "grades-5-6-circuits-coding-3d",
    src: "/images/photos/grades-5-6-circuits-coding-3d.png",
    alt: "Microcontroller wired to a breadboard with ultrasonic sensor, LED, and buzzer beside a lime 3D-printed bracket and a laptop displaying block coding and a 3D CAD model",
    title: "Grades 5–6 Circuits, Coding & 3D Design",
    caption: "Interactive electronics, event-driven block coding, and introductory 3D spatial modeling.",
    category: "3D & Makerspace",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Curriculum (Grades 5–6)",
    assignedHref: "/curriculum#grades-5-6",
  },
  {
    id: "grades-7-8-robotics-iot-3d",
    src: "/images/photos/grades-7-8-robotics-iot-3d.png",
    alt: "Acrylic four-wheel robot rover with servo-mounted ultrasonic sensor beside a Wi-Fi IoT OLED telemetry board, lime and navy 3D-printed gears, caliper, and notebook",
    title: "Grades 7–8 Robotics, IoT & Fabrication",
    caption: "Multi-sensor rovers, connected environmental telemetry, and 3D-printed mechanical assemblies.",
    category: "Robotics & Sensors",
    aspect: "4:3",
    visualNote: "Illustrative visual",
    assignedPage: "Curriculum (Grades 7–8)",
    assignedHref: "/curriculum#grades-7-8",
  },
];

export const mediaById: Record<string, MediaItem> = Object.fromEntries(
  allMedia.map((m) => [m.id, m]),
);

export const heroSlideIds = [
  "stem-lab-hero-angle",
  "robotics-sensor-build",
  "walking-robots-duo",
] as const;

export const homeLabImageIds = {
  compositeSkillLab: "stem-lab-wide",
  atalTinkeringLab: "atl-prototyping-mat",
  stemRoboticsLab: "black-4wd-chassis",
  makerspaceLab: "stem-lab-smart-display",
} as const;

export const galleryCategories: ("All" | MediaCategory)[] = [
  "All",
  "Lab Spaces",
  "CSL Domains",
  "Robotics & Sensors",
  "IoT & AI",
  "3D & Makerspace",
  "Drone Club",
  "Early STEM",
  "Teacher Prep",
];

// Optional real muted clip slot (disabled until cleared for privacy/branding)
export const optionalClip = {
  enabled: false,
  src: "/videos/lab-walkthrough.mp4",
  poster: "/images/photos/stem-lab-wide.png",
  title: "Lab space walkthrough clip",
  caption: "9-second vertical walkthrough (enable only once privacy/branding review is complete).",
};
