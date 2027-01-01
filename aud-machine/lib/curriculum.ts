// Curriculum data, taken from the AUD Machine AY 2027-28 curriculum PDF.
// Each row is:  title ~ outcome ~ subjects (S,T,E,M) ~ SDG numbers or CG label
// Edit a row here and the Curriculum page updates.
import { gradeBands } from "./home";

export type Project = { n: number; title: string; outcome: string; stem: string[]; goals: string };

const SUBJECTS: Record<string, string> = { S: "Science", T: "Technology", E: "Engineering", M: "Mathematics" };
const HS = "CG: Work in Human Services";
const LF = "CG: Work with Life Forms";

function parse(rows: string[]): Project[] {
  return rows.map((row, i) => {
    const [title, outcome, stem, goals] = row.split(" ~ ");
    return {
      n: i + 1,
      title,
      outcome,
      stem: stem.split("").map((c) => SUBJECTS[c]),
      goals: goals.startsWith("CG") ? goals : `SDG ${goals.replace(/,/g, ", ")}`,
    };
  });
}

const g12 = [
  "STEM Detectives ~ Identify STEM applications in everyday objects. ~ S ~ 4,9",
  "Sink or Float – Exploring Buoyancy ~ Predict and compare whether objects sink or float. ~ SE ~ 4,14",
  "STEM Sorting Game ~ Classify cards into the right STEM categories. ~ STEM ~ 4",
  "STEM Challenge – Team Building Through Collaborative Construction ~ Build structures together from given materials. ~ SEM ~ 4,17",
  "Mystery Bag – Discovering STEM Connections ~ Identify objects by touch and link them to STEM fields. ~ STEM ~ 4",
  "Paper Structure – Exploring Structural Strength ~ Build a standing paper structure and see how shape affects strength. ~ SEM ~ 4,9",
  "Magnet Hunt – Exploring Magnetism ~ Find out which objects magnets attract. ~ SE ~ 4",
  "Shapes – Exploring Structural Strength ~ Identify strong and weak shapes. ~ SEM ~ 4,9",
  "Measurements – Measuring Objects Around Us ~ Measure height and length with suitable tools. ~ SEM ~ 4",
  "Paper Plane Challenge – Measuring Flight Distance ~ Make paper planes and compare how far they fly. ~ SEM ~ 4",
  "Dissolving Detectives – Exploring Solubility ~ Identify soluble and insoluble materials. ~ SM ~ 4",
  "Push and Pull – Exploring Forces ~ Identify push and pull actions and how forces move objects. ~ SE ~ 4",
  "Ramp Challenge – Exploring Forces and Motion ~ Compare motion on different ramp slopes. ~ SEM ~ 4,9",
  "Build by Description – Teamwork and Communication Challenge ~ Build structures from verbal instructions. ~ EM ~ 4,17",
  "Tool Detectives – Identifying the Right Tool ~ Match common tools to tasks. ~ TE ~ 4",
  "Shadow Builders – Exploring Shadows Through Objects ~ Create shadows with different objects. ~ SE ~ 4",
  "Shadow Detectives – Identifying Objects by Their Shadows ~ Identify objects from their shadows. ~ SM ~ 4",
  "Robot and Controller – Exploring Communication ~ Understand how clear instructions control a robot. ~ TE ~ 4",
  "Secret Relay – Communication Challenge ~ Practise passing messages accurately. ~ TE ~ 4,17",
  "What Tool Would You Use? – Exploring Technology ~ Choose tools for different tasks. ~ TE ~ 4",
];
const g34 = [
  "STEM in Everyday Life – Exploring Our Surroundings ~ Recognise STEM concepts in daily objects. ~ STEM ~ 4,17",
  "Push, Pull and Roll – Exploring Forces and Motion ~ Explore how pushes and pulls change movement. ~ SEM ~ 4",
  "Rubber Band-Powered Car – Exploring Stored Energy and Motion ~ Build a car and test how design changes distance. ~ SEM ~ 4,9",
  "Lever Balance Challenge – Exploring Simple Machines ~ Understand how a lever lifts and balances loads. ~ SEM ~ 4,9",
  "Syringe Hydraulic Demonstration – Exploring Hydraulic Force ~ Observe how pressure moves through water. ~ SE ~ 4,9",
  "Hydraulic Arm Model – Exploring Fluid Power and Movement ~ Build a simple hydraulic model with syringes. ~ STEM ~ 4,9",
  "Candy Tower – Exploring Structural Stability ~ Build a self-standing tower and compare designs. ~ SEM ~ 4,9",
  "Earthquake Reader – Exploring Structural Stability ~ Test how shaking affects structures and improve them. ~ SEM ~ 4,11",
  "Test and Improve the Previous Structure – Design Refinement ~ Find weaknesses in a structure and improve it. ~ SEM ~ 4,9",
  "Shadow Detective – Exploring Light and Shadows ~ See how object position changes shadows. ~ SEM ~ 4",
  "Mirror Reflection Challenge – Exploring Light Reflection ~ Observe how mirrors reflect light. ~ SE ~ 4",
  "Material Detective – Exploring Material Properties ~ Compare flexibility, strength and water absorption. ~ SE ~ 4,12",
  "Colour-Changing Chemistry – Exploring Acids and Bases ~ Use natural indicators to identify acids and bases. ~ SE ~ 4,12",
  "Coding with Directions – Exploring Computational Thinking ~ Use directional commands to navigate a grid. ~ TEM ~ 4",
  "Absorption Challenge – Exploring Water Absorption ~ Compare water absorption across materials. ~ SM ~ 4,12",
  "Friction Explorers – Exploring Friction and Motion ~ Compare how surfaces affect movement. ~ SEM ~ 4",
  "Electricity Around Us – Exploring Electrical Devices ~ Identify everyday devices that use electricity. ~ STE ~ 4,7",
  "Build Your First Circuit – Exploring Electric Circuits ~ Connect a battery, wires, resistor and LED. ~ STE ~ 4,7",
  "Introduction to AI – Exploring Image Generation Through Prompts ~ Create images from simple text prompts. ~ TE ~ 4,9",
  "Introduction to Generative AI – Create with AI ~ Create content using AI tools. ~ TE ~ 4,9",
];
const g56 = [
  "Introduction to Microcontrollers and Microprocessors – Understanding the Brains of Devices ~ Understand what microcontrollers do inside everyday devices. ~ STE ~ 4,9",
  "Introduction to Arduino UNO R4 WiFi – Exploring Microcontroller Technology ~ Identify the board's components and what they do. ~ STE ~ 4,9",
  "Introduction to PictoBlox – Exploring Block-Based Programming ~ Create simple programs with coding blocks. ~ TEM ~ 4,9",
  "Arduino LED Matrix Animation – Creating Animations Through Block Coding ~ Program an LED matrix with block coding. ~ TEM ~ 4,9",
  `Basic First Aid – Developing Essential First-Aid Skills ~ Handle minor injuries and emergencies safely. ~ SE ~ ${HS}`,
  "Introduction to DC Motors and Motor Drivers – Exploring Motion Control ~ Control motor speed and direction. ~ STE ~ 4,9",
  `Financial Literacy – Learning Money Management ~ Understand saving, spending and budgeting. ~ TM ~ ${HS}`,
  "Two Motor Control – Exploring Independent Motor Operation ~ Control two DC motors independently. ~ TEM ~ 4,9",
  "Introduction to Sensors – Exploring Input Devices ~ Identify sensors and how they detect change. ~ STE ~ 4,9",
  "Smart Parking Distance Indicator – Exploring Distance Sensing ~ Show object distance with an ultrasonic sensor and LEDs. ~ STEM ~ 4,11",
  "Motion Detection Light – Exploring Motion-Based Automation ~ Switch an LED using a PIR motion sensor. ~ STE ~ 4,7",
  "Temperature and Humidity Monitor – Exploring Environmental Sensing ~ Measure and interpret temperature and humidity. ~ STEM ~ 4,13",
  `Hydroponics – Exploring Soil-Free Farming ~ Grow and monitor plants without soil. ~ SEM ~ ${LF}`,
  "Introduction to Text-Based Coding – Exploring Programming ~ Write simple code and debug it. ~ TEM ~ 4,9",
  "Morse Code Machine – Exploring Communication Through Coding ~ Encode messages with LED and buzzer signals. ~ STEM ~ 4,11",
  "Paper Circuit Card – Exploring Creative Electronics ~ Build a paper circuit with LEDs and a battery. ~ STE ~ 4,9",
  "STEM Escape Room – Solving Challenges Through Science and Logic ~ Solve STEM puzzles as a team. ~ STEM ~ 4,17",
  "Introduction to AI Tools – Exploring AI Applications ~ Explore AI tools for text, images and ideas. ~ TE ~ 4,9",
  "How Does AI Learn? – Teaching the Computer Through Examples ~ Understand how AI learns patterns from examples. ~ TEM ~ 4,9",
  "AI Prompt Challenge – Creating with Generative AI ~ Compare prompts and practise responsible AI use. ~ TEM ~ 4,9",
];
const g78 = [
  "Introduction to Programming with Arduino – Exploring Microcontroller Coding ~ Write, upload and debug simple programs. ~ TEM ~ 4,9",
  "Introduction to IoT – Exploring the Internet of Things ~ Understand how connected devices collect and exchange data. ~ STEM ~ 4,9,11",
  "Interactive Traffic Management System – Exploring Smart Traffic Control ~ Program traffic signals with pedestrian controls. ~ TEM ~ 4,11",
  "4-Digit 7-Segment Display – Exploring Digital Displays ~ Show numbers on a 4-digit display. ~ TEM ~ 4,9",
  `Financial Literacy – Learning Money Management ~ Understand saving, spending and budgeting. ~ TM ~ ${HS}`,
  "OLED Display Project – Exploring Interactive Digital Displays ~ Display text, numbers and graphics on an OLED screen. ~ TEM ~ 4,9",
  "IoT Weather Monitoring Station – Exploring Remote Environmental Monitoring Using HTML ~ Monitor weather remotely with sensors. ~ STE ~ 4,9,13",
  "Introduction to Robotics – Exploring Robots and Automation ~ Identify robot components and what they do. ~ STE ~ 4,9",
  "Robotic Hand – Exploring Motion and Control ~ Control a robotic hand with push buttons. ~ STE ~ 4,9",
  `Basic First Aid – Developing Essential First-Aid Skills ~ Handle minor injuries and emergencies safely. ~ SE ~ ${HS}`,
  `Hydroponics – Exploring Soil-Free Farming ~ Grow and monitor plants without soil. ~ SEM ~ ${LF}`,
  "Types of AI – Exploring Artificial Intelligence ~ Identify types of AI and their everyday uses. ~ TEM ~ 4,9",
  "AI Hand Gesture Recognition – Exploring Computer Vision ~ Train an AI model to recognise hand gestures. ~ TE ~ 4,9",
  "AI-Based Face Expression Recognition – Exploring Emotion Recognition ~ Train a model to recognise facial expressions. ~ TE ~ 4,9",
  "Neural Networks – Introduction to Artificial Intelligence ~ Understand the basic ideas of neural networks. ~ TM ~ 4,9",
  "Introduction to 3D Design using Tinkercad – Exploring Digital Modeling ~ Create simple 3D models in Tinkercad. ~ TEM ~ 4,9",
  "3D Printing Materials – Exploring PLA, ABS and PETG ~ Compare common 3D printing materials. ~ STE ~ 4,9",
  "3D-Printed Mechanical Gear System – Exploring Motion and Mechanisms ~ Design and print interlocking gears. ~ STEM ~ 4,9",
  "3D-Printed Puzzle Cube – Exploring Creative Design and Problem-Solving ~ Design a 3D-printed puzzle cube. ~ TEM ~ 4,9",
  "Designing a 3D-Printed Robot Chassis – Exploring Mechanical Design ~ Design a robot chassis in 3D. ~ TEM ~ 4,9",
];
const g910 = [
  "Introduction to Robotics and Cobots – Exploring Intelligent Machines ~ Understand robot components and human-robot collaboration. ~ STE ~ 4,9",
  "Exploring Quadruped Robotics and Cobots – Walking Dog Robot ~ Design and program a four-legged walking robot. ~ STEM ~ 4,9",
  "Exploring Biomimicry and Mechanical Robotics – Jansen Walker ~ Build a walking robot inspired by biological movement. ~ STEM ~ 4,9",
  "Exploring 3D-Printed Humanoid Robotics – Otto Robot ~ Assemble and program a humanoid walking robot. ~ STEM ~ 4,9",
  "Exploring Data Through Programming – Python Data Analysis and Visualization ~ Collect, chart and interpret data with Python. ~ TEM ~ 4,9",
  "Introduction to Artificial Intelligence – Exploring Smart Technology ~ Understand basic AI and how it makes predictions. ~ TEM ~ 4,9",
  "Exploring Image Recognition and Classification – AI Fruit Inspector ~ Train a model to identify different fruits. ~ STE ~ 4,9",
  "Exploring Handwritten Digit Recognition – AI Digit Detective ~ Train a model to recognise handwritten digits. ~ TEM ~ 4,9",
  `Marketing and Selling Strategy – Building an Entrepreneurial Business ~ Plan branding, pricing and selling. ~ EM ~ ${HS}`,
  `Healthcare Day – Promoting Health and Wellness ~ Organise a health awareness activity. ~ STM ~ ${HS}`,
];

const fullTitles = [
  "Early Robotics and Mechanics through STEM Learning",
  "Foundational Engineering, Robotics and Exploratory STEM Learning",
  "Applied Robotics, Microcontroller Programming and Intelligent STEM Systems",
  "Advanced Robotics, IoT and Artificial Intelligence through Innovation and Design",
  "Advanced Robotics, Intelligent Systems, Artificial Intelligence and Applied Engineering",
];
const rows = [g12, g34, g56, g78, g910];

export const bands = gradeBands.map((b, i) => ({
  ...b,
  fullTitle: fullTitles[i],
  projects: parse(rows[i]),
}));
