// Public-facing curriculum overview (Grade covers, learning themes, and skill pillars only).
// Per founder direction, proprietary chapter titles and detailed project rows are NOT
// displayed publicly on the website; schools request the full syllabus via /contact.
// Per docs/AUD-MASTER-BRIEF.md: Grades 1-2 strictly exclude robotics positioning.

export type GradeCover = {
  id: string;
  gradeLabel: string;
  stageBadge: string;
  coverTitle: string;
  subtitle: string;
  accentTone: "mist" | "lime" | "steel" | "navy";
  imageSrc: string;
  imageAlt: string;
  focusAreas: string[];
  competencies: string[];
  alignmentNote: string;
};

export const gradeCovers: GradeCover[] = [
  {
    id: "grades-1-2",
    gradeLabel: "Grades 1 – 2",
    stageBadge: "Foundational Stage · Early Exploration",
    coverTitle: "Observation, Everyday Science & Simple Structures",
    subtitle:
      "Tactile, screen-light discovery using ramps, magnets, water, measurement, and paper-and-block structures.",
    accentTone: "mist",
    imageSrc: "/images/photos/early-stem-mechanics.png",
    imageAlt:
      "Minimalist white tabletop with wooden ramp and marble, bar magnets, paper bridges, ruler, magnifying glass, and water beaker",
    focusAreas: [
      "Push, pull, balance, and inclined ramps",
      "Floating, sinking, light, sound, and weather observation",
      "Shapes, symmetry, non-standard & ruler measurement",
      "Strong paper bridges and everyday problem solving",
    ],
    competencies: ["Curiosity & observation", "Hands-on motor skills", "Cause & effect"],
    alignmentNote: "Aligned with NCF-FS foundational inquiry and UN SDG themes",
  },
  {
    id: "grades-3-4",
    gradeLabel: "Grades 3 – 4",
    stageBadge: "Preparatory Stage · Mechanisms & Logic",
    coverTitle: "Simple Machines, Forces & Step-by-Step Thinking",
    subtitle:
      "Moving from everyday observation to wheels, gears, levers, energy transfer, and structured visual sequencing.",
    accentTone: "lime",
    imageSrc: "/images/photos/grades-3-4-simple-machines.png",
    imageAlt:
      "Wooden tabletop showing a lever balance, brass pulley frame, wooden wheel-and-axle cart, meshing navy and lime gear board, pinwheel, simple bulb circuit, and arrow sequence tiles",
    focusAreas: [
      "Levers, pulleys, gears, and wheel-and-axle mechanisms",
      "Air pressure, energy, and basic electrical pathways",
      "Sequencing, loops, and visual algorithm thinking",
      "Team design challenges with everyday materials",
    ],
    competencies: ["Mechanical reasoning", "Logical sequencing", "Collaborative building"],
    alignmentNote: "Connects classroom Science & Maths to tangible working models",
  },
  {
    id: "grades-5-6",
    gradeLabel: "Grades 5 – 6",
    stageBadge: "Middle Stage · Circuits, Sensors & Design",
    coverTitle: "Interactive Electronics, Block Coding & 3D Thinking",
    subtitle:
      "Introducing programmable controllers, input sensors, actuators, and introductory 3D spatial design.",
    accentTone: "steel",
    imageSrc: "/images/photos/grades-5-6-circuits-coding-3d.png",
    imageAlt:
      "Microcontroller wired to a breadboard with ultrasonic sensor, LED, and buzzer beside a lime 3D-printed bracket and a laptop displaying block coding and a 3D CAD model",
    focusAreas: [
      "Breadboard circuits, LEDs, buzzers, and distance/light sensors",
      "Event-driven coding and real-world sensor triggers",
      "Introductory 3D CAD modeling and spatial geometry",
      "Multi-domain skill exposure aligned with NCF-SE",
    ],
    competencies: ["Circuit literacy", "Computational thinking", "Design iteration"],
    alignmentNote: "Supports CBSE Composite Skill Lab middle-stage exploration",
  },
  {
    id: "grades-7-8",
    gradeLabel: "Grades 7 – 8",
    stageBadge: "Middle-to-Secondary · Robotics, IoT & Fabrication",
    coverTitle: "Autonomous Systems, Connected Sensing & Prototyping",
    subtitle:
      "Designing multi-sensor rovers, connected environmental monitors, and custom 3D-printed mechanical assemblies.",
    accentTone: "navy",
    imageSrc: "/images/photos/grades-7-8-robotics-iot-3d.png",
    imageAlt:
      "Acrylic four-wheel robot rover with servo-mounted ultrasonic sensor beside a Wi-Fi IoT OLED telemetry board, lime and navy 3D-printed gears, caliper, and notebook",
    focusAreas: [
      "Closed-loop robotics, motor control, and navigation logic",
      "IoT environmental sensing and live telemetry dashboards",
      "3D printing functional gears, brackets, and enclosures",
      "Structured testing, debugging, and documentation",
    ],
    competencies: ["Systems engineering", "Hardware-software integration", "Rapid prototyping"],
    alignmentNote: "Maps directly to ATL tinkering and CBSE CSL practical hours",
  },
  {
    id: "grades-9-10",
    gradeLabel: "Grades 9 – 10",
    stageBadge: "Secondary Stage · AI, Data & Capstone Engineering",
    coverTitle: "Applied Python, Computer Vision & Real-World Capstones",
    subtitle:
      "Combining sensor data logging, introductory machine perception, and multi-disciplinary engineering capstones.",
    accentTone: "navy",
    imageSrc: "/images/photos/python-data-station.png",
    imageAlt:
      "Unbranded silver laptop showing navy, steel, and lime bar charts beside a breadboard sensor connected by blue USB cable",
    focusAreas: [
      "Python data logging, visualization, and threshold automation",
      "Introductory AI & computer vision pattern experiments",
      "Sustainable engineering challenges tied to UN SDGs",
      "End-to-end capstone builds and technical presentations",
    ],
    competencies: ["Data literacy", "Applied AI concepts", "Independent problem solving"],
    alignmentNote: "Prepares students for senior secondary innovation & exhibitions",
  },
];
