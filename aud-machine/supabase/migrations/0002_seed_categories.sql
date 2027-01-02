-- =====================================================================
-- AUD Machine Hardware Store — 13 Top-Level Categories & Subcategories
-- Idempotent: safe to re-run without duplicating rows.
-- =====================================================================

-- Level 1: 13 Parent Categories
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Microcontrollers & Development Boards', 'microcontrollers-development-boards', NULL, 'Arduino, ESP32, ESP8266, Raspberry Pi, AI edge compute and programmers', 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Sensors & Modules', 'sensors-modules', NULL, 'Ultrasonic, IR, environmental, gas, IMU, GPS, cameras and vision sensors', 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Motors, Wheels & Chassis', 'motors-wheels-chassis', NULL, 'DC geared motors, servos, steppers, pumps and motor/servo driver boards', 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Communication Modules', 'communication-modules', NULL, 'Bluetooth, RF, LoRa, Wi-Fi, GSM/4G, RS485, CAN and Ethernet modules', 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Power Systems', 'power-systems', NULL, 'Li-Ion/LiPo batteries, holders, BMS/chargers, converters, solar and SMPS', 5, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Electronics Basics', 'electronics-basics', NULL, 'Displays, LEDs, relays, passive components, input controls, audio and cables', 6, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Tools & Equipment', 'tools-equipment', NULL, 'Soldering stations, multimeters, calipers, drivers and workshop tools', 7, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Robot Chassis & Mechanical Parts', 'robot-chassis-mechanical-parts', NULL, '2WD/4WD/tank frames, wheels, casters, arms, brackets and fasteners', 8, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Robotics & STEM Kits', 'robotics-stem-kits', NULL, 'Bundled classroom and maker STEM kits', 9, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('DIY Robotics Projects', 'diy-robotics-projects', NULL, 'Project packs and guided build kits', 10, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Drone Components & Kits', 'drone-components-kits', NULL, 'Flight controllers, brushless motors, ESCs, propellers, FPV, frames and LiPo packs', 11, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('3D Printing & Prototyping', '3d-printing-prototyping', NULL, '3D printers, filaments, nozzles and fabrication supplies', 12, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, description, sort_order, is_active)
VALUES ('Lab Tools & Consumables', 'lab-tools-consumables', NULL, 'Breadboards, jumper wires, solder wire, flux, heat shrink and perfboards', 13, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;

-- Level 2: Nested Subcategories
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('AI & Edge Compute', 'microcontrollers-development-boards--ai-edge-compute', (SELECT id FROM public.categories WHERE slug = 'microcontrollers-development-boards'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Arduino Boards', 'microcontrollers-development-boards--arduino-boards', (SELECT id FROM public.categories WHERE slug = 'microcontrollers-development-boards'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('ESP32 Boards', 'microcontrollers-development-boards--esp32-boards', (SELECT id FROM public.categories WHERE slug = 'microcontrollers-development-boards'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('ESP8266 Boards', 'microcontrollers-development-boards--esp8266-boards', (SELECT id FROM public.categories WHERE slug = 'microcontrollers-development-boards'), 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Other Dev Boards', 'microcontrollers-development-boards--other-dev-boards', (SELECT id FROM public.categories WHERE slug = 'microcontrollers-development-boards'), 5, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Programmers & Adapters', 'microcontrollers-development-boards--programmers-adapters', (SELECT id FROM public.categories WHERE slug = 'microcontrollers-development-boards'), 6, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Raspberry Pi Boards', 'microcontrollers-development-boards--raspberry-pi-boards', (SELECT id FROM public.categories WHERE slug = 'microcontrollers-development-boards'), 7, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Audio & Sound Sensors', 'sensors-modules--audio-sound-sensors', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Biometric, RFID & Force', 'sensors-modules--biometric-rfid-force', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Cameras & Vision Modules', 'sensors-modules--cameras-vision-modules', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Distance & Proximity', 'sensors-modules--distance-proximity', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Encoders & Input Modules', 'sensors-modules--encoders-input-modules', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 5, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Environment, Weather & Water', 'sensors-modules--environment-weather-water', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 6, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('GPS & Navigation', 'sensors-modules--gps-navigation', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 7, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Gas & Air Quality', 'sensors-modules--gas-air-quality', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 8, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('IMU, Motion & Tilt', 'sensors-modules--imu-motion-tilt', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 9, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Magnetic & Position Sensors', 'sensors-modules--magnetic-position-sensors', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 10, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Optical, IR & Motion', 'sensors-modules--optical-ir-motion', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 11, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Weight & Load Sensors', 'sensors-modules--weight-load-sensors', (SELECT id FROM public.categories WHERE slug = 'sensors-modules'), 12, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('DC & Geared Motors', 'motors-wheels-chassis--dc-geared-motors', (SELECT id FROM public.categories WHERE slug = 'motors-wheels-chassis'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('DC Motor Drivers', 'motors-wheels-chassis--dc-motor-drivers', (SELECT id FROM public.categories WHERE slug = 'motors-wheels-chassis'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Pumps & Specialty Actuators', 'motors-wheels-chassis--pumps-specialty-actuators', (SELECT id FROM public.categories WHERE slug = 'motors-wheels-chassis'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Servo Controllers', 'motors-wheels-chassis--servo-controllers', (SELECT id FROM public.categories WHERE slug = 'motors-wheels-chassis'), 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Servo Motors', 'motors-wheels-chassis--servo-motors', (SELECT id FROM public.categories WHERE slug = 'motors-wheels-chassis'), 5, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Stepper Drivers', 'motors-wheels-chassis--stepper-drivers', (SELECT id FROM public.categories WHERE slug = 'motors-wheels-chassis'), 6, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Stepper Motors', 'motors-wheels-chassis--stepper-motors', (SELECT id FROM public.categories WHERE slug = 'motors-wheels-chassis'), 7, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Bluetooth Modules', 'communication-modules--bluetooth-modules', (SELECT id FROM public.categories WHERE slug = 'communication-modules'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Cellular (GSM / 4G)', 'communication-modules--cellular-gsm-4g', (SELECT id FROM public.categories WHERE slug = 'communication-modules'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('RF & LoRa Modules', 'communication-modules--rf-lora-modules', (SELECT id FROM public.categories WHERE slug = 'communication-modules'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Wi-Fi Modules', 'communication-modules--wi-fi-modules', (SELECT id FROM public.categories WHERE slug = 'communication-modules'), 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Wired & Serial (RS485 / CAN / Ethernet)', 'communication-modules--wired-serial-rs485-can-ethernet', (SELECT id FROM public.categories WHERE slug = 'communication-modules'), 5, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Adapters, SMPS & Lab Power', 'power-systems--adapters-smps-lab-power', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Battery Holders', 'power-systems--battery-holders', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Buck & Boost Converters', 'power-systems--buck-boost-converters', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Chargers & BMS Modules', 'power-systems--chargers-bms-modules', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Li-Ion Cells (18650)', 'power-systems--li-ion-cells-18650', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 5, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('LiPo Batteries', 'power-systems--lipo-batteries', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 6, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Power Connectors', 'power-systems--power-connectors', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 7, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Primary Batteries', 'power-systems--primary-batteries', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 8, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Solar Panels', 'power-systems--solar-panels', (SELECT id FROM public.categories WHERE slug = 'power-systems'), 9, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Audio & Buzzers', 'electronics-basics--audio-buzzers', (SELECT id FROM public.categories WHERE slug = 'electronics-basics'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Connectors & Cables', 'electronics-basics--connectors-cables', (SELECT id FROM public.categories WHERE slug = 'electronics-basics'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Displays (LCD / OLED / TFT)', 'electronics-basics--displays-lcd-oled-tft', (SELECT id FROM public.categories WHERE slug = 'electronics-basics'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Input Controls & Switches', 'electronics-basics--input-controls-switches', (SELECT id FROM public.categories WHERE slug = 'electronics-basics'), 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Interface, RTC & Storage Modules', 'electronics-basics--interface-rtc-storage-modules', (SELECT id FROM public.categories WHERE slug = 'electronics-basics'), 5, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('LEDs & Optoelectronics', 'electronics-basics--leds-optoelectronics', (SELECT id FROM public.categories WHERE slug = 'electronics-basics'), 6, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Passive & Discrete Components', 'electronics-basics--passive-discrete-components', (SELECT id FROM public.categories WHERE slug = 'electronics-basics'), 7, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Relays, Optocouplers & MOSFETs', 'electronics-basics--relays-optocouplers-mosfets', (SELECT id FROM public.categories WHERE slug = 'electronics-basics'), 8, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Hand Tools & Drivers', 'tools-equipment--hand-tools-drivers', (SELECT id FROM public.categories WHERE slug = 'tools-equipment'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Measuring & Testing', 'tools-equipment--measuring-testing', (SELECT id FROM public.categories WHERE slug = 'tools-equipment'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Soldering & Heating Tools', 'tools-equipment--soldering-heating-tools', (SELECT id FROM public.categories WHERE slug = 'tools-equipment'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Arms, Brackets & Mounts', 'robot-chassis-mechanical-parts--arms-brackets-mounts', (SELECT id FROM public.categories WHERE slug = 'robot-chassis-mechanical-parts'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Hardware, Fasteners & Sheets', 'robot-chassis-mechanical-parts--hardware-fasteners-sheets', (SELECT id FROM public.categories WHERE slug = 'robot-chassis-mechanical-parts'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Robot Chassis Kits', 'robot-chassis-mechanical-parts--robot-chassis-kits', (SELECT id FROM public.categories WHERE slug = 'robot-chassis-mechanical-parts'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Wheels & Casters', 'robot-chassis-mechanical-parts--wheels-casters', (SELECT id FROM public.categories WHERE slug = 'robot-chassis-mechanical-parts'), 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Brushless Motors', 'drone-components-kits--brushless-motors', (SELECT id FROM public.categories WHERE slug = 'drone-components-kits'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Drone Batteries & Chargers', 'drone-components-kits--drone-batteries-chargers', (SELECT id FROM public.categories WHERE slug = 'drone-components-kits'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Drone Navigation & GPS', 'drone-components-kits--drone-navigation-gps', (SELECT id FROM public.categories WHERE slug = 'drone-components-kits'), 3, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('ESCs & Power Control', 'drone-components-kits--escs-power-control', (SELECT id FROM public.categories WHERE slug = 'drone-components-kits'), 4, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('FPV Video Systems', 'drone-components-kits--fpv-video-systems', (SELECT id FROM public.categories WHERE slug = 'drone-components-kits'), 5, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Flight Controllers & PDB', 'drone-components-kits--flight-controllers-pdb', (SELECT id FROM public.categories WHERE slug = 'drone-components-kits'), 6, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Frames & Landing Gear', 'drone-components-kits--frames-landing-gear', (SELECT id FROM public.categories WHERE slug = 'drone-components-kits'), 7, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Propellers', 'drone-components-kits--propellers', (SELECT id FROM public.categories WHERE slug = 'drone-components-kits'), 8, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Breadboards & Jumper Wires', 'lab-tools-consumables--breadboards-jumper-wires', (SELECT id FROM public.categories WHERE slug = 'lab-tools-consumables'), 1, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (name, slug, parent_id, sort_order, is_active)
VALUES ('Prototyping & Soldering Consumables', 'lab-tools-consumables--prototyping-soldering-consumables', (SELECT id FROM public.categories WHERE slug = 'lab-tools-consumables'), 2, true)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id, sort_order = EXCLUDED.sort_order;
