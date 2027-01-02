// Central media registry for ALL 14 unbranded visuals + optional local clip.
// Every path uses lowercase /images/photos/ (required for Linux/Vercel case sensitivity).
// Per docs/AUD-MASTER-BRIEF.md: keep illustrative/enhanced visuals honestly tagged
// and never invent stats, partners, awards, testimonials, or school names.

export type MediaCategory =
  | "Lab Spaces"
  | "Robotics & Sensors"
  | "Early STEM & Blocks"
  | "Prototypes"
  | "Drone Club"
  | "Circuits & Code"
  | "Teacher Prep";

export type MediaItem = {
  id: string;
  title: string;
  subtitle: string;
  category: MediaCategory;
  type: "image" | "video";
  src: string;
  poster?: string;
  aspect: "16:9" | "4:3" | "9:16";
  alt: string;
  visualNote: "Enhanced lab view" | "Enhanced hardware view" | "Illustrative visual" | "Real clip";
  usedOn: string;
};

export const mediaLibrary: MediaItem[] = [
  // ---- New Step 11: Real Lab Architecture, Blocks & Instructor Builds ----
  {
    id: "stem-lab-hero-angle",
    title: "Full STEM & Robotics Lab Layout",
    subtitle: "Diagonal view showing illuminated tool wall, display cabinet, workbenches, humanoid robot, and drone.",
    category: "Lab Spaces",
    type: "image",
    src: "/images/photos/stem-lab-hero-angle.png",
    aspect: "16:9",
    alt: "Wide diagonal view of a modern STEM lab with blue feature wall, lightbulb wheel, tool pegboard, illuminated cabinet, humanoid robot, and drone on dark workbenches",
    visualNote: "Enhanced lab view",
    usedOn: "Home, About, Gallery",
  },
  {
    id: "stem-lab-wide",
    title: "Dedicated STEM Lab Zone",
    subtitle: "Clean front-facing bench layout pairing robotics stations, enclosed 3D printer, and storage cabinetry.",
    category: "Lab Spaces",
    type: "image",
    src: "/images/photos/stem-lab-wide.png",
    aspect: "16:9",
    alt: "Front-facing view of a bright STEM lab featuring a glowing lightbulb wheel wall, humanoid biped robot, drone, enclosed 3D printer, and illuminated display cabinet",
    visualNote: "Enhanced lab view",
    usedOn: "Composite Skill Lab, Gallery",
  },
  {
    id: "stem-lab-smart-display",
    title: "Interactive Display & Makerspace Zone",
    subtitle: "Wall-mounted flat panel paired with warm cove-lit storage counters and collaborative stools.",
    category: "Lab Spaces",
    type: "image",
    src: "/images/photos/stem-lab-smart-display.png",
    aspect: "16:9",
    alt: "Wide view of a modern makerspace classroom with wall-mounted interactive screen, warm amber cove lighting under dark-blue cabinets, workbenches, robot, and 3D printer",
    visualNote: "Enhanced lab view",
    usedOn: "Composite Skill Lab, Makerspace, Gallery",
  },
  {
    id: "stem-lab-3d-zone",
    title: "3D Printing & Tool-Wall Station",
    subtitle: "Enclosed 3D printer alongside a mounted pegboard tool wall and illuminated storage cabinet.",
    category: "Lab Spaces",
    type: "image",
    src: "/images/photos/stem-lab-3d-zone.png",
    aspect: "16:9",
    alt: "Modern STEM lab 3D printing station with an enclosed white-and-yellow 3D printer in the foreground, blue tool pegboard wall, illuminated cabinet, and workbenches",
    visualNote: "Enhanced lab view",
    usedOn: "Atal Tinkering Lab, How We Work, Gallery",
  },
  {
    id: "modular-rover-kit",
    title: "Modular Mechanical Rover Build",
    subtitle: "Interlocking gears, axles, and wheels packed neatly on a solid unbranded storage kit bin.",
    category: "Prototypes",
    type: "image",
    src: "/images/photos/modular-rover-kit.png",
    aspect: "4:3",
    alt: "Close-up of a blue, grey, and black brick-built mechanical tractor and rover model resting on a clean unbranded lime-green storage bin with orange latch",
    visualNote: "Enhanced hardware view",
    usedOn: "Atal Tinkering Lab, Projects, Curriculum, Gallery",
  },
  {
    id: "block-city-build",
    title: "Structured City & Mechanisms Build",
    subtitle: "Hands-on spatial planning and teamwork using sorted brick trays on a tabletop baseplate.",
    category: "Early STEM & Blocks",
    type: "image",
    src: "/images/photos/block-city-build.png",
    aspect: "4:3",
    alt: "Overhead close-up of hands in plain grey casual sleeves placing a yellow brick onto a colorful mini city model beside a sorted white tray of building pieces",
    visualNote: "Enhanced hardware view",
    usedOn: "Makerspace, Curriculum, Gallery",
  },
  {
    id: "collaborative-blocks-table",
    title: "Collaborative Foundational Building",
    subtitle: "Partner-based engineering and problem-solving activities designed for younger grades.",
    category: "Early STEM & Blocks",
    type: "image",
    src: "/images/photos/collaborative-blocks-table.png",
    aspect: "4:3",
    alt: "Two pairs of hands in plain charcoal and off-white sleeves assembling building blocks and small trees onto a grey grid baseplate beside a sorted tray",
    visualNote: "Enhanced hardware view",
    usedOn: "How We Work, Curriculum, Gallery",
  },
  {
    id: "instructor-4wd-bench",
    title: "Instructor Bench & Hardware Prep",
    subtitle: "Educators testing wiring, sensors, and chassis balance before guiding classroom sessions.",
    category: "Teacher Prep",
    type: "image",
    src: "/images/photos/instructor-4wd-bench.png",
    aspect: "4:3",
    alt: "Three pairs of adult hands in plain casual button-down shirts wiring a wooden-and-acrylic four-wheel Arduino robot car beside a parts box and blank notebook",
    visualNote: "Enhanced hardware view",
    usedOn: "About, Teacher Training, Gallery",
  },

  // ---- Existing Step 10: Hardware, Sensor, Drone & Coding Visuals ----
  {
    id: "hero-lab",
    title: "Modular STEM Workbench Overview",
    subtitle: "Arduino, ultrasonic sensors, prototyping cars, and 3D-printing tools ready for practicals.",
    category: "Lab Spaces",
    type: "image",
    src: "/images/photos/hero-lab.png",
    aspect: "4:3",
    alt: "Bright school STEM and robotics lab workbench with Arduino, ultrasonic sensor, servo, acrylic robot car, and 3D printer",
    visualNote: "Illustrative visual",
    usedOn: "Home, Gallery",
  },
  {
    id: "robotics-sensor-build",
    title: "Sensors, Servos & Real Circuits",
    subtitle: "Hands-on wiring and live microcontroller testing with breadboards and USB code upload.",
    category: "Robotics & Sensors",
    type: "image",
    src: "/images/photos/robotics-sensor-build.png",
    aspect: "4:3",
    alt: "Close-up of hands connecting an Arduino board, ultrasonic distance sensor, micro servo, and glowing green LED on a breadboard",
    visualNote: "Enhanced hardware view",
    usedOn: "Home, STEM & Robotics Lab, Gallery",
  },
  {
    id: "drone-controller-build",
    title: "DIY Drone & Controller Engineering",
    subtitle: "From laser-cut frames and flight electronics to dual-joystick control.",
    category: "Drone Club",
    type: "image",
    src: "/images/photos/drone-controller-build.png",
    aspect: "4:3",
    alt: "Close-up of hands holding a dual red-joystick wooden controller above a wooden DIY quadcopter drone with white propellers",
    visualNote: "Enhanced hardware view",
    usedOn: "Home, Projects, Gallery",
  },
  {
    id: "acrylic-4wd-lab",
    title: "Four-Wheel Robot Prototyping",
    subtitle: "Testing power delivery, motor wiring, and chassis balance at the lab bench.",
    category: "Prototypes",
    type: "image",
    src: "/images/photos/acrylic-4wd-lab.png",
    aspect: "4:3",
    alt: "Hands adjusting jumper wires on a clear acrylic four-wheel robot car prototype with a yellow 3D printer blurred in the background",
    visualNote: "Enhanced hardware view",
    usedOn: "Home, STEM & Robotics Lab, Gallery",
  },
  {
    id: "black-4wd-chassis",
    title: "Modular Chassis & Wiring Builds",
    subtitle: "Real components students assemble, debug, and upgrade across grades.",
    category: "Prototypes",
    type: "image",
    src: "/images/photos/black-4wd-chassis.png",
    aspect: "4:3",
    alt: "Close-up of hands holding a black four-wheel robot car chassis with yellow wheels, microcontroller, and mini breadboard",
    visualNote: "Enhanced hardware view",
    usedOn: "Home, Projects, Gallery",
  },
  {
    id: "coding-led-breadboard",
    title: "From Code to Glowing Hardware",
    subtitle: "Writing logic on screen and seeing immediate response on the breadboard.",
    category: "Circuits & Code",
    type: "image",
    src: "/images/photos/coding-led-breadboard.png",
    aspect: "4:3",
    alt: "Over-the-shoulder view of hands wiring warm glowing LEDs on a breadboard linked by blue USB cable to a laptop showing code",
    visualNote: "Illustrative visual",
    usedOn: "Home, Teacher Training, Gallery",
  },
];

export const mediaCategories: ("All" | MediaCategory)[] = [
  "All",
  "Lab Spaces",
  "Robotics & Sensors",
  "Early STEM & Blocks",
  "Prototypes",
  "Drone Club",
  "Circuits & Code",
  "Teacher Prep",
];

// Optional vertical walkthrough clip slot (480x864, ~9s).
// Flip enabled: true ONLY after verifying the clip has zero school logos,
// uniforms, mat text, or identifiable faces and placing it at public/videos/lab-walkthrough.mp4.
export const optionalClip = {
  enabled: false,
  src: "/videos/lab-walkthrough.mp4",
  poster: "/images/photos/stem-lab-hero-angle.png",
  title: "Inside a Hands-On Session",
  caption: "Short muted walkthrough clip (replace after local logo/face review).",
};

export function getMediaById(id: string): MediaItem {
  const found = mediaLibrary.find((m) => m.id === id);
  if (!found) {
    throw new Error(`Missing media item: ${id}`);
  }
  return found;
}
