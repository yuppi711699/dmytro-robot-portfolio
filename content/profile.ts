export type TechnologyItem = { name: string; icon: string };
export type TechnologyCategory = { label: string; items: TechnologyItem[] };

export type ProfileExperience = {
  company: string;
  position: string;
  period: string;
  highlights: string[];
};

export const profile = {
  name: "Dmytro Slootskyi",
  headline: "Embedded & Full-Stack Engineer",
  tagline: "From device to cloud",
  location: "Canada",
  languages: ["English", "Ukrainian", "Russian"],
  // phone: "+1 (778) 522-6547",
  email: "dmytroslootskyi@gmail.com",
  linkedin: "https://linkedin.com/in/dmytro-slootskyi",
  // github: "https://github.com/yuppi711699",
  // The full-stack / security portfolio. Linked from the header and footer.
  // website: "https://dmytro-s-portfolio.vercel.app",
  resume: "/Dmytro_S_Resume.pdf",

  roles: [
    "Embedded Systems Engineer",
    "Firmware & IoT Developer",
    "Robotics Prototyper",
    "Full-Stack & Cloud Engineer",
  ],

  summary: [
    "I design and build robots and connected devices — and write the firmware and cloud software behind them.",
    // "I started in robotics and embedded systems, and since 2020 I've also worked as a full-stack software engineer.",
  ],

  stats: [
    { label: "Years building", value: "10+" },
    // { label: "Hardware builds", value: "9" },
  ],

  // Layers of a connected device, shown as the "device to cloud" pipeline on the home page.
  pipeline: [
    {
      id: "mechanics",
      title: "Mechanics",
      icon: "Box",
      text: "Enclosures, frames and brackets modelled in Fusion 360 and 3D-printed to fit.",
      tools: ["Fusion 360", "3D printing", "Aluminium frames", "Pneumatics"],
    },
    {
      id: "electronics",
      title: "Electronics",
      icon: "CircuitBoard",
      text: "Sensors, actuators, relays, motor drivers and power stages, hand-soldered and debugged.",
      tools: ["Sensors", "Servos & steppers", "Relays", "Soldering", "Oscilloscope"],
    },
    {
      id: "firmware",
      title: "Firmware",
      icon: "Cpu",
      text: "Non-blocking C/C++ on ESP32, STM32 and ATmega — drivers, control loops, state machines.",
      tools: ["ESP32", "STM32", "ATmega", "PlatformIO", "I2C / SPI / UART"],
    },
    {
      id: "link",
      title: "Secure link",
      icon: "ShieldCheck",
      text: "Devices authenticate with X.509 certificates and talk MQTT over mutual TLS.",
      tools: ["MQTT", "mTLS", "AWS IoT Core", "X.509"],
    },
    {
      id: "cloud",
      title: "Cloud & web",
      icon: "Cloud",
      text: "Event-driven services, APIs and dashboards that turn device data into a product.",
      tools: ["Spring Boot", "NestJS / Express", "AWS", "Next.js"],
    },
  ],

  technologies: [
    {
      label: "Embedded & Hardware",
      items: [
        { name: "ESP32", icon: "SiEspressif" },
        { name: "STM32", icon: "SiStmicroelectronics" },
        { name: "Arduino / ATmega", icon: "SiArduino" },
        { name: "C / C++", icon: "SiCplusplus" },
        { name: "PlatformIO", icon: "SiPlatformio" },
        { name: "MQTT", icon: "SiMqtt" },
        { name: "Fusion 360", icon: "SiAutodesk" },
        { name: "PCB design", icon: "SiKicad" },
        { name: "Siemens S7 PLC", icon: "SiSiemens" },
      ],
    },
    {
      label: "Backend & Web",
      items: [
        { name: "TypeScript", icon: "SiTypescript" },
        { name: "Node.js", icon: "SiNodedotjs" },
        { name: "NestJS", icon: "SiNestjs" },
        { name: "Express.js", icon: "SiExpress" },
        { name: "Spring Boot", icon: "SiSpringboot" },
        { name: "Kotlin", icon: "SiKotlin" },
        { name: "Python", icon: "SiPython" },
        { name: "FastAPI", icon: "SiFastapi" },
        { name: "React", icon: "SiReact" },
        { name: "Next.js", icon: "SiNextdotjs" },
      ],
    },
    {
      label: "Cloud & DevOps",
      items: [
        { name: "AWS", icon: "Cloud" },
        { name: "Docker", icon: "SiDocker" },
        { name: "Kubernetes", icon: "SiKubernetes" },
        { name: "Terraform", icon: "SiTerraform" },
        { name: "GitHub Actions", icon: "SiGithubactions" },
        { name: "OpenTelemetry", icon: "SiOpentelemetry" },
        { name: "Nginx", icon: "SiNginx" },
        { name: "Linux", icon: "SiLinux" },
      ],
    },
    {
      label: "Data & Messaging",
      items: [
        { name: "PostgreSQL", icon: "SiPostgresql" },
        { name: "MongoDB", icon: "SiMongodb" },
        { name: "Redis", icon: "SiRedis" },
        { name: "RabbitMQ", icon: "SiRabbitmq" },
      ],
    },
    {
      label: "Security",
      items: [
        { name: "OWASP", icon: "SiOwasp" },
        { name: "JWT / RBAC", icon: "SiJsonwebtokens" },
        { name: "Burp Suite", icon: "SiBurpsuite" },
        { name: "Kali Linux", icon: "SiKalilinux" },
        { name: "Wireshark", icon: "SiWireshark" },
        { name: "Snyk", icon: "SiSnyk" },
        { name: "TryHackMe", icon: "SiTryhackme" },
      ],
    },
  ] satisfies TechnologyCategory[],

  hardwareSkills: [
    "I2C",
    "SPI",
    "UART",
    "CAN bus",
    "LoRaWAN",
    "NFC / RFID",
    "Sensors & actuators",
    "Pneumatics",
    "3D printing",
    "Soldering",
    "Multimeter / oscilloscope",
  ],

  experience: [
    {
      company: "AstroNatal Bot",
      position: "Full-Stack Software Engineer",
      period: "Dec 2025 — Present",
      highlights: [
        "Built an AI SaaS platform end to end: React/TypeScript front end, Python and Node.js services, AWS and Docker.",
        "API and data layer supporting 1,263 MAU at 99%+ availability.",
      ],
    },
    {
      company: "ProBuy Inc.",
      position: "Lead Software Engineer",
      period: "Sep 2024 — Nov 2025",
      highlights: [
        "Led WeldFlow, a compliance and equipment platform for welding companies, including the Container Device System.",
        "Shipped 100+ REST APIs, JWT auth and RBAC following OWASP; cut API latency 30% with Redis.",
        "Led a team of 3 developers at 99.9% production availability.",
      ],
    },
    {
      company: "CTDI",
      position: "Hardware Test Engineer, Networking",
      period: "Nov 2023 — Apr 2024",
      highlights: [
        "Tested and updated firmware across 20,000+ networking units; 180+ devices per shift.",
        "Proposed a 3D-printed fixture to cut manual setup time during device testing.",
      ],
    },
    {
      company: "Deca4 Advisory",
      position: "Full-Stack Developer & IT Analyst",
      period: "Dec 2021 — Nov 2023",
      highlights: [
        "Led technical recovery after a cybersecurity incident, restoring 100,000+ records.",
      ],
    },
    {
      company: "Ug Auto Trans",
      position: "Software Engineer",
      period: "Feb 2020 — Nov 2021",
      highlights: [
        "Built a CRM for a customs broker with document generation and email automation — 2,000+ hours saved across 3,000+ vehicles.",
      ],
    },
    {
      company: "CTRS",
      position: "Coach, Computer Science and Robotics",
      period: "Apr 2017 — Jan 2020",
      highlights: [
        "Designed and taught programming and robotics programs — 5,000+ sessions, 99.5% satisfaction.",
      ],
    },
    {
      company: "Odesa National Academy",
      position: "Mechatronics and Robotics Engineer",
      period: "Apr 2015 — Mar 2017",
      highlights: [
        "Led design of autonomous robotic systems (3 robots) and built pneumatic robots from concept to implementation (2 robots).",
        "Implemented ESP32-based control to improve laboratory measurement accuracy.",
      ],
    },
  ] satisfies ProfileExperience[],

  recognition: [
    {
      title: "First Place — FreeCode Program",
      detail: "All-Ukrainian Student Olympiad, Kharkiv, Ukraine · May 2016",
      href: "/projects/autonomous-racing-robots",
    },
    {
      title: "Conference paper — Camozzi pneumatic manipulator",
      detail: "Information Technologies and Automation – 2015, Odesa · p. 47",
      href: "/projects/pneumatic-manipulator",
    },
    {
      title: "Contributed to founding FabLab MIRONAFT",
      detail: "First FabLab in southern Ukraine · 2015–2017",
      href: "https://www.fablabs.io/labs/mironaft",
    },
  ],

  certifications: [
    { name: "TryHackMe: Jr Penetration Tester", code: "THM-FEBJO1TGTD" },
    { name: "TryHackMe: Web Fundamentals", code: "THM-9BZDMIE0UT" },
    { name: "TryHackMe: Cyber Security 101 / SEC1", code: "6a8f441244750350b4eab4bc" },
    { name: "Festo PLC211: Siemens S7 Workshop", code: "" },
    { name: "Microsoft Azure AI Fundamentals", code: "" },
    { name: "IBM Data Analyst", code: "" },
    { name: "Google Project Management", code: "VEVKDHMIK92D" },
    { name: "Hillel IT School: Front-end Pro", code: "" },
    { name: "Hillel IT School: Back-end Pro", code: "" },
  ],

  education: "Master's, Automation and Computer-Integrated Technologies — Odesa National Academy",
} as const;
