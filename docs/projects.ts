export type FlowNode = { label: string; detail: string };

export type Project = {
  slug: string;
  /** Folder name under public/projects */
  media: string;
  title: string;
  subtitle: string;
  summary: string;
  featured?: boolean;
  year?: string;
  role: string;
  context?: string;
  /** Index of the photo used as the card/hero image */
  cover?: number;
  overview: string[];
  built: string[];
  architecture?: { title: string; nodes: FlowNode[]; note?: string };
  stack: string[];
  recognition?: { label: string; text: string }[];
  links?: { label: string; href: string }[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "bob-companion-robot",
    media: "bob-desk-robot",
    title: "Bob — Education robot",
    subtitle: "ESP32 companion robot on an event-driven learning platform",
    summary:
      "A 3D-printed desk robot that reacts when a student answers a question. Behind it: a secure MQTT link, Spring Boot and Kotlin services, an AWS pipeline and two Next.js apps.",
    featured: true,
    role: "Hardware · Firmware · Backend · Cloud · Web",
    cover: 0,
    overview: [
      "Students answer questions in a web app. The server scores each attempt — the browser never sends a score — and publishes an event. Within seconds Bob reacts on the desk: his eyes squint and sparkle with a short tune for a correct answer, or he sways and blinks encouragingly for a wrong one. No red, no X, no frown.",
      "Bob is the physical end of the educational platform. The same event also triggers a service that generates a personal 3D-printable accessory (an STL file) for the result.",
    ],
    built: [
      "ESP32 firmware in C++ (PlatformIO): Wi-Fi, NTP time sync, then MQTT over mutual TLS with client certificates — no insecure fallback.",
      "Own display drivers with no third-party graphics library: 1.54\" ST7789 240×240 IPS over SPI, plus SSD1306 OLED and 16×2 LCD variants chosen at compile time.",
      "Animated face: idle look-around and blinking, reactions for correct and incorrect answers, heavier eyelids when the connection drops.",
      "Non-blocking effects: LED, buzzer melodies and motor pulses sequenced with millis(), scaled by an intensity level of 1–5.",
      "Reliability: QoS 1 commands deduplicated by commandId in a 64-entry ring stored in flash (NVS), so a repeat after a reboot is acknowledged but not replayed; reconnect backoff from 1 s to 30 s.",
      "Finds the broker by itself on a new network (e.g. a phone hotspot) by scanning the subnet and checking the TLS certificate name.",
      "Backend: Spring Boot API with PostgreSQL and Redis, an outbox → SNS → SQS fan-out, a device-command service (gRPC / protobuf) publishing to MQTT, a Kotlin reward service and a FastAPI model generator writing STL files to private S3.",
      "Next.js student and admin apps, Terraform for AWS (VPC, RDS, ElastiCache, ECS, ALB, Route 53), GitHub Actions CI, Playwright end-to-end tests and OpenTelemetry tracing.",
    ],
    architecture: {
      title: "How an answer reaches the desk",
      nodes: [
        { label: "Student app", detail: "Next.js" },
        { label: "Platform API", detail: "Spring Boot · Postgres · Redis" },
        { label: "Event fan-out", detail: "SNS → SQS" },
        { label: "Device command", detail: "Spring Boot · gRPC" },
        { label: "MQTT broker", detail: "mutual TLS" },
        { label: "Bob", detail: "ESP32 · ST7789 · buzzer · motor" },
      ],
      note: "Targets: submission p95 under 300 ms (checked by an automated test), SNS-to-MQTT p95 under 2 s. Bob acknowledges every command on a status topic.",
    },
    stack: [
      "ESP32",
      "C++",
      "PlatformIO",
      "ST7789 / SPI",
      "MQTT + mTLS",
      "Spring Boot",
      "Kotlin",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "AWS SNS / SQS / S3",
      "Terraform",
      "Next.js",
      "3D printing",
    ],
    // links: [{ label: "Source on GitHub", href: "https://github.com/yuppi711699/Education robot" }],
  },
  {
    slug: "container-device-system",
    media: "smart-container",
    title: "Container Device System",
    subtitle: "Cloud-controlled tool & consumables container for WeldFlow — ProBuy Inc.",
    summary:
      "A steel shipping container turned into a self-service station where welders take and return tools. An ESP32 controller unlocks compartments on commands from AWS IoT; the WeldFlow platform decides who may open what.",
    featured: true,
    year: "2025",
    role: "Electronics · Firmware · Backend (Lead Software Engineer)",
    context: "ProBuy Inc. — WeldFlow platform",
    cover: 0,
    overview: [
      "WeldFlow is a platform for welding companies: employee licences and CWB tickets, expiry reminders, reports, rented equipment and costs. The Container Device System brings it into the physical world — a container on the job site where employees take and return equipment such as drills and check out consumables.",
      "Access was designed around face ID, barcode, PIN or GPS checks, with every action logged with photos and video for traceability. The system is designed to scale up to 250 locker cells per site, with a tablet for platform access and real-time door activity.",
    ],
    built: [
      "Prototype controller: ESP32 with an external antenna for a reliable signal from inside a steel container, a buck converter and 4 relay channels for compartment locks, on a perforated board with status LEDs.",
      "Firmware connects to AWS IoT Core over MQTT on port 8883 with X.509 device certificates (mutual TLS).",
      "JSON command protocol: the cloud sets each relay (lock) and status LED; the device reports its full state every 2 seconds and reconnects automatically. Dedicated LEDs show Wi-Fi and cloud connection status.",
      "WeldFlow backend in TypeScript/Express with MongoDB: companies, employees, welding tickets and supervisors, safety tickets, equipment rental tracking, document history and subscriptions.",
      "Security built in: JWT auth, bcrypt, Helmet, rate limiting, input sanitisation, structured logging; automated email reminders 21 and 7 days before a licence expires.",
      "Deployed with Docker, pm2 and Nginx.",
      "Physical build: compartments with clear acrylic doors in aluminium frames, shelving and OSB lining inside a steel container, delivered by truck.",
    ],
    architecture: {
      title: "From the app to a lock",
      nodes: [
        { label: "Employee", detail: "face ID · barcode · PIN · GPS" },
        { label: "WeldFlow API", detail: "TypeScript · Express · MongoDB" },
        { label: "AWS IoT Core", detail: "MQTT · X.509 mTLS" },
        { label: "ESP32 controller", detail: "external antenna" },
        { label: "Relays → locks", detail: "compartment doors" },
      ],
      note: "The device publishes its relay and LED state back to the cloud every 2 seconds, so the platform always knows what is open.",
    },
    stack: [
      "ESP32",
      "Arduino C++",
      "AWS IoT Core",
      "MQTT + mTLS",
      "Relays",
      "TypeScript",
      "Express",
      "MongoDB",
      "JWT",
      "Docker",
      "Nginx",
    ],
  },
  {
    slug: "star-wars-greeter",
    media: "darth-vader-robot",
    title: "Star Wars–themed greeter robot",
    subtitle: "STM32 exhibition robot that turns its head to visitors",
    summary:
      "A Darth Vader–style head that notices people walking up, turns toward them on a servo and plays the Imperial March or an advertising message from an SD card.",
    year: "2018",
    role: "Design · Electronics · Firmware",
    context: "Exhibition piece",
    cover: 1,
    overview: [
      "Built as an exhibition piece to catch visitors' attention. Two ultrasonic distance sensors detect when someone approaches; the head turns toward them on a servo and the robot starts playing audio.",
      "It works on the same principle as Bob, years earlier: the controller, speaker, SD card with audio tracks, MP3 player module, battery and servo all live inside the body, with the distance sensors on the outside.",
    ],
    built: [
      "Head and body designed from scratch in Fusion 360 and 3D-printed.",
      "STM32 firmware reading two ultrasonic sensors and driving the head servo toward the visitor.",
      "Audio from an MP3 player module and SD card: the Imperial March plus advertising tracks, triggered when a visitor comes close.",
      "Battery-powered with a buck converter, so it can stand anywhere at an event.",
    ],
    stack: ["STM32", "Ultrasonic sensors", "Servo", "MP3 module + SD card", "Fusion 360", "3D printing"],
    note: "Fan-made build. Star Wars and Darth Vader are trademarks of Lucasfilm.",
  },
  {
    slug: "autonomous-racing-robots",
    media: "mobile-robot-platforms",
    title: "Autonomous racing robots",
    subtitle: "Two self-driving platforms — First Place, All-Ukrainian Student Olympiad 2016",
    summary:
      "A tracked platform and a 4WD car that drive a walled track with no human control, steering with five distance sensors and PID control.",
    year: "2016",
    role: "Design · Electronics · Firmware",
    cover: 0,
    overview: [
      "Built for a student contest in autonomous robot racing: the robot must pass a track with borders on its own, as fast as possible.",
      "One project, two platforms — a tank-style tracked chassis and a car with servo steering — sharing the same sensing and control approach.",
    ],
    built: [
      "Five distance sensors measure the gap to the track walls at different angles.",
      "PID speed control and steering control keep the robot centred and driving straight; the car steers with a servo.",
      "TFT display for live telemetry while tuning.",
      "Bumpers, deck and mounting plate designed in Fusion 360.",
      "Motor drivers, power regulation and wiring assembled and soldered by hand on Arduino Mega / Uno (ATmega) controllers.",
    ],
    recognition: [
      {
        label: "Award",
        text: "First Place, FreeCode Program — All-Ukrainian Student Olympiad, Kharkiv, Ukraine (May 2016)",
      },
    ],
    stack: ["ATmega / Arduino", "C++", "PID control", "Distance sensors", "Motor drivers", "TFT telemetry", "Fusion 360"],
  },
  {
    slug: "raim-animatronic-mannequin",
    media: "raim-animatronic-mannequin",
    title: "RAIM — animatronic mannequin",
    subtitle: "A store mannequin that moves and dances to attract customers",
    summary:
      "A full-size retail mannequin with motorised shoulders, elbows and neck, controlled by custom firmware and dance software, tested at a real clothing-store entrance.",
    year: "2016–2017",
    role: "Electronics · Firmware · Software",
    context: "MiRONAFT — Laboratory of Mechatronics and Robotics, Odesa",
    cover: 0,
    overview: [
      "RAIM (Robotic Artificial Intelligence Mind) started at MiRONAFT, the mechatronics and robotics lab and FabLab at Odesa National Academy of Food Technologies. The idea: animated mannequins for storefronts that move and dance to draw foot traffic.",
      "I built the electronics and firmware, then the software for programming dance moves. The project later grew into the startup RAIM Solutions.",
    ],
    built: [
      "Servo-driven joints with aluminium brackets in both arms (shoulder and elbow) and at the neck, fitted into a standard mannequin shell.",
      "Power supply and wiring routed inside the torso; Arduino / ATmega controller on the back.",
      "Firmware for smooth, coordinated multi-servo motion.",
      "Software to create and play dance routines.",
      "Field test at a clothing-store entrance, dressed and running in front of real shoppers.",
    ],
    stack: ["ATmega / Arduino", "Servos", "C++", "Motion software", "Power electronics"],
    links: [
      { label: "RAIM on Facebook", href: "https://www.facebook.com/RaimUkraine/" },
      { label: "FabLab MIRONAFT", href: "https://www.fablabs.io/labs/mironaft" },
    ],
  },
  {
    slug: "pneumatic-manipulator",
    media: "pneumatic-robot",
    title: "Pneumatic manipulator",
    subtitle: "Camozzi student contest — picking up soft objects without crushing them",
    summary:
      "A two-cylinder pneumatic robot in an aluminium frame that can grip something as delicate as a strawberry, with a sensor that stops the stroke at the right moment.",
    year: "2015",
    role: "Mechanical design · Pneumatics · Control",
    context: "Camozzi student contest",
    cover: 0,
    overview: [
      "Built for a student contest by Camozzi, one of the largest pneumatics manufacturers. The task: move and handle something soft, like a berry, without damaging it.",
      "The robot was also used to teach other students how pneumatic systems work, and the project was presented at a scientific conference.",
    ],
    built: [
      "Frame and mechanics designed in Fusion 360; aluminium frame with an acrylic top and start/stop controls.",
      "Two pneumatic cylinders position the gripper; 24 V solenoid valves switched by a controller.",
      "A sensor at the end of the second cylinder detects contact and stops the stroke before the object is crushed.",
      "Air preparation with a filter-regulator; complete pneumatic circuit assembled and tuned.",
    ],
    recognition: [
      {
        label: "Publication",
        text: "Yehorov V.B., Holubkov P.S., Slutskyi D.V. Camozzi project: movement using two pneumatic cylinders. Proceedings of the VIII International Scientific and Practical Conference “Information Technologies and Automation – 2015”, Odesa, 2015, p. 47.",
      },
    ],
    stack: ["Pneumatics", "Solenoid valves", "24 V control", "Sensors", "Fusion 360", "Aluminium frame"],
  },
  {
    slug: "multispectral-analyzer",
    media: "multispectral-analyzer",
    title: "Multispectral grain analyzer",
    subtitle: "Embedded control for a grain and seed imaging system",
    summary:
      "Electronics and embedded software for an analyzer that photographs grain and seeds under light of specific wavelengths to estimate their quality.",
    role: "Electronics · Embedded software · PC side",
    context: "Client project — details under NDA",
    cover: 0,
    overview: [
      "Multispectral analysis photographs a sample several times, each time lit by a light source of a specific wavelength. Comparing the images against reference tables reveals properties like moisture, protein and seed quality.",
      "The team had the analysis algorithm and software; I was brought in to make the hardware work — capture the images, move the sample and keep the device and the Windows PC in sync.",
    ],
    built: [
      "Electronics: microcontrollers, stepper motor driver, power regulation and camera wiring.",
      "Embedded software to trigger image capture, run the motors, send data to the computer and receive commands from it.",
      "PC and server-side software that receives the images on the Windows machine.",
      "Housing designed in Fusion 360 and 3D-printed. The device reached a working state.",
    ],
    stack: ["ATmega", "Stepper motors", "Camera capture", "Serial protocol", "PC software", "Fusion 360"],
    note: "Specific components, light sources, results and the client are under NDA.",
  },
  {
    slug: "printer-ventilation",
    media: "printer-ventilation",
    title: "3D printer ventilation",
    subtitle: "Custom window exhaust for a QIDI Q2",
    summary:
      "Window panels modelled to the exact size of the frame, so ABS fumes from the printer go outside while the house stays warm.",
    role: "Design · 3D printing · Electronics",
    cover: 0,
    overview: [
      "Printing ABS releases fumes you should not breathe. I built a permanent exhaust from the enclosed printer to the window.",
      "It stays installed all year: no smell in the house, and the window seal keeps the heat in.",
    ],
    built: [
      "Window insert panels modelled in Fusion 360 to the exact dimensions of the window frame; interlocking profiles slide together into one seal.",
      "Inline duct fan with a flexible duct from the printer enclosure.",
      "Simple fan control electronics.",
    ],
    stack: ["Fusion 360", "3D printing", "Fan control"],
  },
  {
    slug: "bluetooth-music-remote",
    media: "bluetooth-sound-controller",
    title: "Bluetooth music remote",
    subtitle: "Buttons that let café guests control the music",
    summary:
      "A hand-soldered Bluetooth remote: anyone in the café could press a button to play/pause or change the volume.",
    year: "2014–2015",
    role: "Electronics",
    context: "Built for friends' café",
    cover: 0,
    overview: [
      "A small early project, made for fun for friends. It let visitors control the music playing in a café without touching the phone or computer.",
    ],
    built: [
      "Bluetooth module with push buttons for play/pause, volume up and volume down.",
      "Hand-soldered perfboard with a power switch and voltage regulation.",
    ],
    stack: ["Bluetooth", "Soldering", "Perfboard"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
