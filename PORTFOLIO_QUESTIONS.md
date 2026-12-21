# Portfolio questionnaire — Dmytro Slootskyi

Answer right under each question (after `→`). Short answers are fine. "Don't remember" is also a fine answer — it's better than a guess on the site.
Each project starts with **"What I see in the photos"**. Please correct anything I got wrong; this is where most of the precision comes from.

Photos are already sorted into `public/projects/<project>/` (duplicates removed, sideways RAIM photos rotated, posters made for the videos). `public/projects/manifest.json` maps every new file back to its original.

---

## Part A — General (you, the site, the goal)

1. Who is this site for? (e.g. recruiters for embedded/robotics jobs, hardware startups, freelance clients, a university program) → 
2. What job titles do you want to be hired for after people see this site? (e.g. Embedded Software Engineer, Firmware Engineer, Robotics Engineer, Hardware Prototyping Engineer, IoT Engineer) →
3. When you say "mbed", do you mean **Arm Mbed OS** specifically, or **embedded** systems in general? Which projects actually used Mbed OS / Mbed boards (e.g. Nucleo, LPC1768)? →
4. Your existing site (dmytro-s-portfolio.vercel.app) presents you as a Security / Backend engineer. Should the new site: (a) be a separate robotics/embedded portfolio, (b) link to the old one, (c) eventually replace it? →
5. Should the new site mention your backend/cloud/security work (NestJS, AWS, Docker, TryHackMe), and how much — a short section, or only where it connects to hardware (e.g. the container's server side)? →
6. Name and headline exactly as you want them shown (spelling: "Dmytro Slootskyi"?) →
7. Location to show (city/country), and work authorization / relocation / remote preferences, if any →
8. Languages you speak (to list on the site) →
9. Education: school, degree, years — especially anything in mechatronics, robotics or electronics →
10. Where did the older projects happen? I see a "Mechatronics Robot Laboratory" sign and a shared workshop — was that a university lab, a robotics school, a club, a job? Name, city and years →
11. Did you teach or mentor others (robotics classes, students)? Several photos look like a teaching lab →
12. Contact links to show: email, LinkedIn, GitHub, Telegram, phone? Should the resume PDF be downloadable? →
13. Do you have a GitHub with code for any of these projects? Links please, or tell me which projects have code you could publish →
14. Do you have Fusion 360 files for any projects? Could you export STL/STEP files or screenshots/renders? (I can add an interactive 3D viewer for models on the site) →
15. Do you have schematics, wiring diagrams, KiCad/EasyEDA files, or hand sketches for any project? →
16. Any more photos or videos you didn't send (CAD screenshots, the final working result, demos)? →
17. Project order: which 3 projects are the strongest and should be shown first? →
18. Any project you'd rather leave out? →
19. Visual style you like: dark "engineering" look, clean light minimal, blueprint/technical drawing style, playful? Any websites you like as reference? →
20. Site language: English only, or also Ukrainian/Russian? →
21. Domain: stay on a free `*.vercel.app` address, or buy a custom domain later? Preferred name (e.g. `dmytro-robotics.vercel.app`)? →
22. Faces: some photos show you and other people (RAIM car selfie, store video). OK to publish? Should other people be blurred or the photos skipped? →
23. Do you want a skills section with tools/components (microcontrollers, sensors, CAD, 3D printing, soldering, pneumatics, oscilloscope, etc.)? List what you're comfortable with →
24. Rough timeline of all projects (year for each) so I can build a timeline section →

---

## 1. Bob — desktop companion robot
Folder: `public/projects/bob-desk-robot/` (2 photos)

**What I see in the photos:** a small robot with a translucent 3D-printed body (cube head, body, arms, legs). The head has a small square colour display showing two animated eyes and the text "Hi, beautiful / My name is Bob". There's a small servo at the neck (probably turns the head), a rainbow ribbon cable from head to body, blue LEDs glowing in the legs/feet, and a small module on the side of the head.

1. What is Bob's purpose? (desk companion, notifications, gift, learning project, product prototype) →
2. Which microcontroller is inside? (ESP32, ESP32-S3, RP2040, STM32/Mbed, Arduino?) →
3. Display: model, size and driver (e.g. 1.3"/1.54" ST7789 TFT, GC9A01)? →
4. Is the neck part a servo? What does it do (head turn, nod)? Any other moving parts? →
5. What is the module on the side of the head? (button, touch sensor, mic, speaker, camera?) →
6. What sensors does Bob have, and how does he react to them? (touch, sound, motion, light, time of day) →
7. Eyes and text: how are the animations made? Did you draw them yourself? How many expressions/states? →
8. Does Bob connect to Wi-Fi/Bluetooth, a phone app, or your own server/API? If so, what does that backend do? →
9. Power: USB, battery, both? Battery type and runtime? →
10. What drives the blue LEDs? Are they reactive or always on? →
11. Did you design the whole body in Fusion 360? Number of printed parts, material (PETG? clear PLA?), printer used →
12. How are the parts held together (screws, snap-fits, glue, magnets)? →
13. Programming language/framework (Arduino, ESP-IDF, MicroPython, Mbed OS, PlatformIO)? →
14. Hardest problem you solved on Bob? →
15. When did you build it and how long did it take? Is it finished or still in progress? →
16. Is there a short video of Bob moving/animating? (would be great as the site's opening clip) →

---

## 2. Smart container (ProBuy?)
Folder: `public/projects/smart-container/` (8 photos)

**What I see in the photos:** a walk-in steel container (one raw/painted-over, two finished grey ones; one has blue letters that look like **"PROBUY"**, which matches ProBuy Inc. on your other site). Inside: OSB walls, wooden shelving, and compartments with clear plexiglass doors in aluminium frames. In one photo you hold a small metal part near a compartment door. The controller is on perforated board on brass standoffs: an ESP32 dev board with an external antenna, a buck converter, and 4 single-channel 5 V relay modules labelled "Relay 1–4". Another photo shows the board next to a laptop and monitors with code. One container is loaded on a truck for delivery.

1. What is this product, in one sentence? (smart locker / pickup point / vending / storage rental / parcel station?) →
2. Was this built at ProBuy Inc. as part of your Lead Software Engineer role? Is it OK to name the company and show the logo? Any NDA limits on what we can say? →
3. What was your exact role: electronics, firmware, backend, mechanical, all of it? Who else worked on it? →
4. What do the 4 relays switch? (electric locks / solenoids, lights, fan, heater, alarm?) What voltage/current on the load side? →
5. What is the small part in your hand in photo 4? (electromagnetic lock, reed switch/magnet, solenoid latch, sensor?) →
6. Which exact ESP32 board, and why the external antenna (range from inside a steel box)? Wi-Fi, LTE, or another link? →
7. How does a customer open a compartment? (app, QR code, PIN keypad, SMS, NFC) →
8. Backend: what server/API controls the container? (NestJS + AWS from your CV? MQTT? REST? WebSockets?) How does the ESP32 talk to it? →
9. Security: how did you protect the unlock commands (auth, TLS, signed commands, rate limits)? This connects nicely with your security background →
10. Door/compartment sensing: do you know if a door is open/closed? Is there a camera, lighting, temperature control? →
11. Power supply: mains, battery backup, solar? What happens to the locks during a power loss? →
12. How many compartments per container, and how many containers were built/deployed? →
13. Did you design the interior layout or the container itself in Fusion 360? →
14. Where were they deployed and did real customers use them? Any numbers (orders, uptime, unlocks)? →
15. Biggest technical problem you had (signal through steel, relay noise, ESP32 resets, etc.) and how you fixed it →
16. Is the current board a prototype? Was a custom PCB planned or made? →
17. Dates (start/end) →

---

## 3. Darth Vader robot
Folder: `public/projects/darth-vader-robot/` (1 photo, 4 videos + posters; the 2nd photo was an exact duplicate, so I dropped it)

**What I see:** a red 3D-printed Darth Vader head on an octagonal red base with several ultrasonic distance sensors (pairs of "eyes") around the sides. On the table: an Arduino-type board, a small buck converter, a 2×18650 battery holder, a round speaker, and a red 3D-printed cup-shaped case with a small green display. In the videos the head turns on the base on its own, and you also hold and test the parts.

1. What does it do? My guess: it detects a person with the ultrasonic sensors and turns its head toward them, maybe plays the Vader breathing sound. Correct? →
2. How many ultrasonic sensors, which model (HC-SR04?), and how do you choose the direction (closest reading, averaging)? →
3. What rotates the head — servo or stepper? Model? →
4. Sound: what plays (breathing, Imperial March, voice lines)? Which module (DFPlayer Mini, buzzer, PWM audio)? →
5. Which board exactly (Arduino Uno, Nano, Leonardo)? →
6. What is the red cup-shaped case with the small display? A part of this project or a separate one (battery pack, voltmeter)? →
7. Did you model the head yourself or download it and modify it? Did you design the base in Fusion 360? →
8. Was this a course project, demo for students, gift, exhibition piece? →
9. How did you deal with ultrasonic sensors interfering with each other (cross-talk)? →
10. Battery life / charging? →
11. Year built? →
12. Which video is the best one to show on the site? Any with sound? →

> Note for the site: Darth Vader is a trademarked character, so on the site I'd describe it as "a Star Wars–themed fan build" and show only your own photos/videos.

---

## 4. Mobile robot platforms
Folder: `public/projects/mobile-robot-platforms/` (9 photos)

**What I see:** at least **three different robots**:
- **A — RC monster-truck conversion:** a 4WD off-road RC chassis (brushed motor, servo steering, ESC) with a black cut deck on top, green 3D-printed bumpers, an Arduino Mega, two front ultrasonic sensors, a long antenna, and a large power tool battery next to it in one photo.
- **B — tracked tank chassis:** white/black tracks, battery pack, Arduino and small boards inside.
- **C — blue 3D-printed plate** with aluminium side rails, Arduino Uno, a red motor driver (VNH2SP30/Monster Moto style), two small buck converters on a perfboard, power switch, and cut-out letters ("FT…"?).
- A "parts layout" photo: chassis, ESC + receiver, red motor driver, 2.2" TFT display, TP4056 charger, two green breakout boards, two HC-SR04, a radio module, and a small Bluetooth/RF module.

1. Are these one project with versions, or separate robots? Please name each one →
2. What did each robot do? (obstacle avoidance, line following, remote control, autonomous navigation, competition) →
3. Which ones were driven by phone/Bluetooth/radio, and which were autonomous? →
4. Radio: which modules (nRF24L01, HC-05/06, ESP8266)? Did you build a custom remote/transmitter? →
5. What were the green breakout boards in the parts photo (HX711? motor drivers? IMU?) →
6. What was the 2.2" TFT used for (telemetry, menu)? →
7. Motor driver models for each robot, motor voltage, battery type (LiPo, 18650s, the power tool battery?) →
8. Did you design the green bumpers, the black deck and the blue plate in Fusion 360? Laser cut or 3D printed? →
9. Sensors used beyond ultrasonic? (IR line sensors, encoders, IMU/gyro, GPS, camera) →
10. Any control algorithms (PID speed control, steering control, wall following, mapping)? →
11. Speed, weight, size, battery life — any numbers you remember? →
12. Were any of these for competitions or teaching? Results? →
13. What do the letters cut into the blue plate say? →
14. Years for each robot →
15. Videos of any of them driving? →

---

## 5. Multispectral analyzer
Folder: `public/projects/multispectral-analyzer/` (6 photos)

**What I see:** a 3D-printed black housing with an orange end cap, partly wrapped in aluminium foil/tape (light-blocking?), and a tube section. Inside: a perfboard with two Arduino Nanos, a purple stepper driver (looks like DRV8825), a small buck converter, and wiring. A small sensor/camera board with a red lens on a ribbon cable at the tube end. A 2×18650 battery holder. In the first photo there's a big industrial power/control board, a white auger (screw feeder), and a printed manual showing a metal device.

1. What does the analyzer measure, and in what? (grain/seed quality, moisture, protein, plant health, liquids, minerals?) →
2. Is the auger part of the device (feeding a sample past the sensor)? Does the stepper motor drive it? →
3. Which sensor: a spectral sensor (AS7262/AS7263/AS7265x?), a camera, photodiodes with LEDs at different wavelengths? How many bands/wavelengths? →
4. What is the light source? →
5. Why two Arduino Nanos — what does each do? →
6. What was the big power board in photo 1, and the device in the printed manual? Were you reverse-engineering or reproducing a commercial analyzer? →
7. Who was it for — a company, a research lab, a university project, an agriculture client? →
8. How did you get results to the user (display, PC software, serial log, app)? Did you write the PC/server side too? →
9. Calibration: did you compare against a reference instrument or lab results? Any accuracy numbers? →
10. Why the foil — ambient light, EMI, both? →
11. Did you design the housing in Fusion 360? How many iterations? →
12. Did it reach a working state? What was the final outcome? →
13. Year and duration? →
14. Are there data plots/screenshots of measured spectra? (great for the site) →

---

## 6. Pneumatic robot (Mechatronics Robot Laboratory)
Folder: `public/projects/pneumatic-robot/` (4 photos)

**What I see:** a cube-shaped aluminium frame with an acrylic top printed "Mechatronics Robot Laboratory", start/stop buttons, a power supply, an air filter-regulator, solenoid valves and linear/rodless pneumatic cylinders forming a moving arm with a vertical axis and gripper above a work table (a red block is the target object). One photo shows a pneumatics training panel with many tubes and a compressor; another shows a layout of pneumatic components (cylinders, valves, regulators, gauges). One of the Darth Vader videos also shows a "Camozzi" box in the same lab.

1. What does the robot do? (pick-and-place, sorting, demo for students?) How many axes? →
2. What did you personally build: frame, pneumatic circuit, electrical control, program — or all? Team members? →
3. What controls the valves: a PLC (which brand/model?), Arduino/microcontroller, relays, or a manual circuit? →
4. Which pneumatic brand (Camozzi, Festo, SMC, Airtac)? Cylinder types and strokes? →
5. Sensors: reed switches on cylinders, limit switches, object sensors? →
6. Operating pressure and power supply voltage (24 V DC?) →
7. Was the gripper pneumatic (vacuum or fingers)? →
8. Did you design the frame/mechanics in Fusion 360? →
9. Was this for teaching (is "Mechatronics Robot Laboratory" a school/course)? Was it used in classes? →
10. What did you build on the training panel in photo 4? →
11. Cycle time or other numbers? →
12. Year? Video of it working? →

---

## 7. RAIM — animatronic mannequin
Folder: `public/projects/raim-animatronic-mannequin/` (8 photos, 1 video + poster)

**What I see:** a black full-size female mannequin turned into an animatronic: both arms have new shoulder and elbow joints with aluminium brackets and servos, a metal ring at the neck (head rotation?), an Arduino-type board on the back, and a switching power supply mounted in the chest cavity plus a separate electronics box. The video shows it dressed (red plaid shirt, denim shorts) at a clothing-store entrance with a "Вход в магазин" (store entrance) sign, moving its arms — so it was used as an advertising / greeter mannequin. One photo shows two people in a car with the mannequin.

1. What does "RAIM" stand for? →
2. Goal: advertising greeter for a store? Was it a paid client project or your own idea? Which store/city (OK to name)? →
3. Which joints move (shoulders, elbows, neck, wrists)? How many servos and which models? →
4. How did you handle the weight of the arms — high-torque servos, gearing, counterweight? →
5. Controller and power (which Arduino/board, PSU voltage/current)? →
6. Does it react to people (PIR, ultrasonic, camera) or just repeat a loop of motions? →
7. Any sound, voice or lights? →
8. How did you design the joint brackets (Fusion 360, hand-made aluminium, 3D printed)? →
9. How long did it run in the store? Any results (people noticing, sales, attention)? →
10. Problems you solved (servo jitter, overheating, wiring through moving joints, power noise)? →
11. Who is in the car photo — you and a teammate? OK to show, or should I skip/blur it? →
12. Team and your role →
13. Year? →
14. The video switches from sideways to upright mid-recording — do you have another (better) video, or is a cropped/rotated version OK? →

---

## 8. 3D printer ventilation system
Folder: `public/projects/printer-ventilation/` (4 photos)

**What I see:** an enclosed 3D printer (looks like a QIDI) with an exhaust going through a green inline duct fan and a flexible black duct to the window. The window gap is sealed by a tall stack of 3D-printed interlocking panels in yellow and blue (Ukrainian flag colours?), with a slotted profile so they slide together. There's also a yellow/blue printed strip on top of the printer.

1. What was the problem you solved? (fumes from ABS/ASA, smell, temperature, renting rules?) →
2. Did you design the panels in Fusion 360? How do they connect (tongue-and-groove, slide-in)? How many parts, total print time, material? →
3. Is the panel height adjustable to different windows? →
4. The yellow/blue colours: deliberate (Ukrainian flag)? →
5. What's the fan model and airflow? Is it controlled (speed controller, thermostat, smart plug)? →
6. Any electronics/firmware here — e.g. automatic fan on/off when printing, VOC/temperature sensor, Home Assistant/OctoPrint/Klipper integration? (if not, that's fine — it's a good CAD/design project) →
7. What is the yellow/blue strip on top of the printer (vent, lid raiser, filament guide)? →
8. Is it airtight/insulated? Does it keep rain and cold out? →
9. Results: smell gone, temperature, noise? →
10. Did you publish the model (Printables/Thingiverse/MakerWorld)? →
11. Year? →

---

## 9. Bluetooth sound control device
Folder: `public/projects/bluetooth-sound-controller/` (1 photo)

**What I see:** a hand-soldered perfboard with 5 tactile buttons (grey, white, white, yellow, yellow), a blue latching power button, a red component (LED or fuse?), a small buck converter, two side connectors, a large ceramic power resistor, and a green Bluetooth audio module connected by wires.

1. What does the device do? (Bluetooth audio receiver/speaker, remote for a phone/PC, audio switch, car audio?) →
2. Which Bluetooth module (BK8000L, KCX_BT_EMITTER, ESP32, HC-05)? Is it a receiver or transmitter? →
3. Is there a microcontroller, or do the buttons go directly to the module (play/pause, next, prev, vol +/–)? What does each button do? →
4. What are the two side connectors (3.5 mm audio jacks, power)? →
5. Why the large power resistor? →
6. Power source and voltage? →
7. Did it have an amplifier and speaker, or line-out only? →
8. Did you make an enclosure? Any photos of the finished device? →
9. Who was it for / what problem did it solve? →
10. Year? →

---

## Part B — Anything I missed?

1. Are there projects without photos that should still be on the site (backend/IoT servers, firmware jobs, PCB designs, CAD-only models)? →
2. Any certificates, awards, competitions or publications related to robotics/embedded? →
3. Anything you're especially proud of that I didn't ask about? →
