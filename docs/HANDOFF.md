# Handoff — Embedded & Robotics Portfolio

Written 2026-12-20 at the end of the first build session (done in Claude chat, not Claude Code). This file is the source of truth for **what is known** about the user and every project, **where each fact came from**, and **what is still open**. `CLAUDE.md` has the working rules.

Legend for sources: **[U]** user answered in chat · **[Q]** user's answers to `PORTFOLIO_QUESTIONS.md` · **[R]** resume PDF the user attached (Dmytro_Slootskyi_Resume.docx.pdf, not stored in the repo) · **[OS]** old portfolio repo `/Users/d/Downloads/job/PET/dmytro-s-portfolio` · **[C]** code in another repo (path given) · **[S]** WeldFlow slide deck the user attached (Weldflow_project_2_organized.pdf, not in repo) · **[P]** visible in photos/videos (observation, not confirmed by the user unless marked).

---

## 1. What happened so far

1. User asked for a portfolio of his embedded/robotics projects, Next.js on Vercel free tier. Project folder: `/Users/d/Downloads/job/PET/dmytro-robot-portfolio`. Priority he stated: **precision**.
2. Photos/videos were in `photos of projects/<9 folders>` (no text descriptions). They were reviewed one by one, organised into `public/projects/<slug>/` (renamed, duplicates dropped, sideways RAIM photos rotated, video posters made), and a 10–20-question list per project was written to `PORTFOLIO_QUESTIONS.md`.
3. User answered in chat, attached his resume and the WeldFlow slides, and pointed to repos: old portfolio, CyberSixSeven (Bob), `container-device`, `server-database-operations`. All were read (read-only access).
4. A second round of questions was asked and answered (see §3).
5. The site was built in a cloud workspace, checked (build, lint, all routes 200, screenshots at 1440px and 390px), and extracted into the project folder. Videos were compressed. Not yet deployed, not yet in git.
6. 2026-12-20, Claude Code on the user's Mac: ran and debugged the site (`npm run build`/`lint`/`tsc`, `next start` and `next dev`, all routes, all 551 internal assets, headless Chrome at 1440px and 390px, lightbox/menu/anchor/video interaction). Fixed: (a) 404 page was Next's default white page → added `app/not-found.tsx` in the site style; (b) project-hero blurred backdrop was lazy-loaded and is the LCP element on portrait covers (Bob) → `loading="eager"`; deprecated `priority` → `preload` (Next 16) on both hero images; (c) gallery lightbox did not move or trap keyboard focus → focus goes to Close, Tab stays inside, focus returns to the thumbnail; arrow keys no longer switch slides while the video is focused. Moved `public/projects/manifest.json` → `docs/media-originals.json` (kept, no longer deployed). Next 16.5's `next dev` writes `AGENTS.md` to the repo root on every run — expected.
7. Same day, user's design decisions [U] — don't undo: profile photo is the full portrait in a tall oval like the full-stack site (320×478 on desktop), **not** a cropped circle; hero has **no** "mqtt · tls 8883 · connected" badge, **no** Student Olympiad / TryHackMe stat tiles (the user later also commented out "Hardware builds" and the second summary line), and **no** "Download CV/Resume" or "Full-stack portfolio" buttons (only "View projects"). The header (desktop + mobile menu) and footer have **no** CV/Resume or full-stack-portfolio links either. The user commented out `phone`, `github` and `website` in `content/profile.ts` and the GitHub icons in the header/footer; the privacy page's contact line now gives the email instead of the phone. The old hero summary sounded wrong to him; new text is in `content/profile.ts` `summary`. On project pages the gallery comes right after Overview/Stack. Project **years are not shown** anywhere (removed from the photo cards, the project-page facts and the "Robots & devices" intro line); the `year` values stay in `content/projects.ts` in case he wants them back.

---

## 2. The user

- **Name:** Dmytro Slootskyi [Q] · **Location:** Canada [Q] · **Languages:** English, Russian, Ukrainian [Q]
- **Headline chosen:** "From device to cloud" [U]. Site headline: "Embedded & Full-Stack Engineer". He did not know which job title to target [Q]; rotating roles in the hero: Embedded Systems Engineer, Firmware & IoT Developer, Robotics Prototyper, Full-Stack & Cloud Engineer.
- **Audience:** recruiters and freelance clients [Q].
- **Contacts** (same as old site [Q]/[OS]): phone +1 (778) 522-6547 · dmytroslootskyi@gmail.com · linkedin.com/in/dmytro-slootskyi · GitHub github.com/yuppi711699 (from Bob repo link) · old site https://dmytro-s-portfolio.vercel.app. (Resume lists `dmytro-s-portfolio-fullstack.vercel.app`; user said not to worry about addresses [U].)
- **Resume PDF on the site:** `public/Dmytro_S_Resume.pdf`, copied from the old site (security-focused version). The newer resume he attached in chat ("Senior Full-Stack Software Engineer") is not in the repo — ask if he wants to swap it.
- **"mbed"** in his request means *embedded systems in general*, not Arm Mbed OS [Q].
- Wants backend / cloud / security work mentioned too [Q]. No timeline section [Q]. Visual style and site language "don't matter" [Q] → kept the old site's dark/emerald look, English.
- Knows **basics** of Fusion 360 [Q] — don't overstate CAD skills. Has schematics but **will not show them** [Q]. No GitHub code to publish except Bob [Q].
- Older-project venue: he said don't add lab/location info [Q], **except** RAIM where he supplied the MiRONAFT lab text himself.
- Not a teacher/mentor per [Q]; but resume [R] lists "Coach, Computer Science and Robotics, CTRS" and the pneumatic robot was used to teach students [U]. Both are on the site as stated.

### Resume facts [R] (used on the site)
Experience:
- AstroNatal Bot — Full-Stack Software Engineer, Dec 2025–Present: AI SaaS (React/TS, Python, Node.js, AWS, Docker); 1,263 MAU, 99%+ availability; 10+ h/week automated.
- ProBuy Inc. — Lead Software Engineer, Sep 2024–Nov 2025: 100+ REST APIs (NestJS/TS); JWT + RBAC per OWASP; −30% latency with Redis; AWS hardening; Snyk in CI/CD; led 3 devs; 99.9% availability.
- CTDI — Hardware Test Engineer, Networking, Nov 2023–Apr 2024: firmware tested/updated on 20,000+ units; 180+ devices/shift; proposed a 3D-printed fixture.
- Deca4 Advisory — Full-Stack Developer & IT Analyst, Dec 2021–Nov 2023: incident recovery, 100,000+ records; research for Sphera World, Tejouri, DIFC.
- Ug Auto Trans — Software Engineer, Feb 2020–Nov 2021: customs CRM; ~2,000+ h saved across 3,000+ vehicles; IMAP/SMTP automation.
- CTRS, Odesa — Coach, CS & Robotics, Apr 2017–Jan 2020: 5,000+ sessions, 99.5% satisfaction.
- Odesa National Academy — Mechatronics and Robotics Engineer, Apr 2015–Mar 2017: 3 autonomous robots; 2 pneumatic robots; ESP32-based control for lab measurement accuracy.

Hardware skills line: ESP, STM, ATMega; I2C, NFC/RFID, SPI, UART, CAN bus, LoRaWAN; sensors, actuators, pneumatics; 3D printing, Fusion 360, soldering, PCB design, multimeter/oscilloscope.

Certifications (user: show all [U]): TryHackMe Penetration Tester (THM-FEBJO1TGTD) · Web Fundamentals (THM-9BZDMIE0UT) · Cyber Security 101/SEC1 (6a8f441244750350b4eab4bc) · Microsoft Azure AI Fundamentals · IBM Data Analyst · Google Project Management (VEVKDHMIK92D) · Hillel Front-end Pro · Hillel Back-end Pro · Festo PLC211: Siemens S7 Workshop.
Note: the old site [OS] lists Cyber Security 101 with code THM-REKMTVLFXK; the resume code was used.

Education (light use only [U]): Master's (2016–2018) and Bachelor's (2012–2016), Automation and Computer-Integrated Technologies, Odesa National Academy. PhD CS at Odesa National Maritime University 2018–2022, not completed (not shown). NPower Canada, Hillel programs (not shown).

Awards [R]: First Place, FreeCode Program — All-Ukrainian Student Olympiad, Kharkiv, May 2016 (= the racing robots [Q]) · Second Place "Spring Up" startup competition, Odesa, May 2017 — **user said skip it** [U] · The Mechatronic Debut, Kyiv, Nov 2015 (not used) · Contributed to founding FabLab MIRONAFT, first FabLab in southern Ukraine, 2015–2017 (used).
**References: never show** [U]. TryHackMe: Top 3%, 150+ rooms, 260+ day streak [R] (old site says 140+/215+).

---

## 3. Projects — confirmed facts, media, open questions

Display order (in `content/projects.ts`): Bob ★, Container ★, Star Wars greeter, Racing robots, RAIM, Pneumatic, Multispectral, Ventilation, Bluetooth remote. ★ = featured; user named Bob and the container as the strongest [Q].

Media naming: `public/projects/<folder>/<folder>-NN.jpg` (sorted by file name = gallery order; `cover` in projects.ts is the 0-based index). Originals: `photos of projects/<original folder>/photo_2026-12-20_HH-MM-SS.jpg`.

### 3.1 Bob — CyberSixSeven (`bob-desk-robot`, slug `bob-companion-robot`)
Source repo: `/Users/d/Downloads/job/PET/CyberSixSeven` = https://github.com/yuppi711699/CyberSixSeven [U]. User said: read the repo, it answers the questions [Q].
Confirmed from code [C]:
- Students answer questions in a web app; the server scores (browser never sends a score); the platform drives the device and generates a downloadable 3D-printable accessory (STL) per result.
- Flow: student-web (Next.js :3000) → platform-api (Spring Boot :8080, Postgres, Redis, auth incl. Google OAuth, transactional outbox) → SNS `submission-events` → SQS `device-commands` → device-command-service (Spring Boot, HTTP :8081, gRPC :9090, protobuf contract) → MQTT → ESP32; and SQS `model-gen-jobs` → model-gen-service (FastAPI :8000) → STL in private S3. reward-service (Kotlin, :8082) picks intensity and voice line. admin-web (Next.js :3001).
- Infra: Docker Compose locally (Postgres, Redis, Mosquitto, LocalStack); Terraform for AWS (VPC, subnets, NAT, RDS, ElastiCache, ECS + ECR, ALB, ACM, Route 53, Secrets Manager, CloudWatch, IAM, IoT). CI: GitHub Actions; Playwright e2e (incl. a11y, keyboard); Vitest; pytest; OpenTelemetry/Jaeger.
- SLOs: submission p95 < 300 ms (enforced by `SubmissionSloTests`), SNS→MQTT p95 < 2 s target; physical ACK latency reported, not an SLO.
- Firmware `firmware/esp32` (PlatformIO, Arduino framework, espressif32@7.1.3, ArduinoJson 7.4.3, PubSubClient 2.8), board ESP32 DevKit V1 (ESP-WROOM-32). v0.3: Wi-Fi → NTP → MQTT over mTLS (port 8883, client certs, no `setInsecure`, no plaintext fallback) → subscribe `devices/{id}/commands` QoS 1 → run one effect per new `commandId` → ACK on `devices/{id}/status`. 64-entry NVS ring dedups commandIds across reboots (duplicate = ACK without effect). Backoff 1 s → 30 s. Broker discovery: tries configured host, then scans subnet for TCP 8883 and checks TLS name `mosquitto` (works on phone hotspots). Intensity 1–5 scales LED/motor.
- Display selectable at compile time (`C67_LCD_TYPE`): 1 = 0.96" SSD1306 OLED (I2C), 2 = 16×2 PCF8574 LCD, 3 = **1.54" ST7789 240×240 IPS over SPI** (the one in the photos [P]). Own drivers, no TFT_eSPI/Adafruit. Face: idle look-around + blink + "Hi, beautiful / My name is Bob" (name from `PROFILE_NAME`, default Bob); correct → squint, smile, sparkle, "NICE WORK!", Star Wars main-title phrase on buzzer; incorrect → soft sway, "almost there / try once more", Imperial March — never red/X/frown; MQTT down → heavier lids.
- GPIO: LED 2, passive buzzer 4 (PWM), vibration/DC motor 5 (MOSFET + flyback), ST7789 SCK18/MOSI23/RES25/DC26/CS27/BLK32.
Photos: 01 = full robot on desk, translucent printed body, blue LEDs in feet, rainbow ribbon cable [P]; 02 = screen close-up with eyes and text [P].
Open: (a) the photo shows what looks like a **blue micro servo at the neck**, but the firmware drives a "vibration / DC motor" on GPIO5 — site says "motor"; ask. (b) Year not known — site shows none. (c) Who designed the printed body / whether the user did it alone — site role says "Hardware · Firmware · Backend · Cloud · Web". (d) A short video of Bob would be the best possible hero clip — ask for one.

### 3.2 Container Device System — WeldFlow / ProBuy Inc. (`smart-container`, slug `container-device-system`)
Sources: slides 12–14 [S]; `/Users/d/Downloads/job/OLD/SERVER/container-device` (`sketch/sketch.ino`, `diagram.html`) [C]; `/Users/d/Downloads/job/OLD/SERVER/server-database-operations` [C]. Naming ProBuy/WeldFlow is OK [U]. Use real photos; the user also allowed a generated illustration *in addition* — not made yet [U].
- WeldFlow [S]: platform for welding companies — licence tracking, company & employee management, CWB reports & documents, equipment rental tracking (costs, late fees); in progress at the time: welding-schools portal & course management, employee time tracking (clock in/out, face recognition, GPS, offline sync, QuickBooks), tool & consumables management, **Container Device System**.
- DropBox – Tools & Consumables [S]: employees take/return equipment (e.g. drills); one-way checkout for consumables; access via face ID, barcode, PIN or GPS; activity logged with photos and videos.
- Container Device System [S]: tablet with platform access; supports up to **250 locker cells**; real-time door activity; continuous video recording. (Slides list these as features being implemented → site says "designed to".)
- `diagram.html` [C]: Mermaid architecture — auth (face recognition, barcode/PIN, password/2FA) → dashboard → company, employee, licence-expiry (emails at **21 and 7 days**), reporting, rental tracking, physical container (access = face/barcode/PIN + GPS + level verification; equipment, consumables, activity logging & media library), ClockShark-style time tracking.
- Firmware [C] (`sketch.ino`, Arduino on ESP32): Wi-Fi STA → AWS IoT Core endpoint, MQTT over TLS **port 8883** with CA + device cert + private key (X.509 mutual TLS), client id = THINGNAME. Subscribes `dropbox/<deviceId>/control`, publishes `dropbox/MVP/pub`. JSON commands `{"relays":{"0":"on",…},"status_leds":{"1":"on",…}}`. **4 relays** on GPIO 19, 21, 22, 23 (earlier 15/18/19/21; a 6-relay variant commented out); status LEDs GPIO 2, 4, 16, 17; Wi-Fi LED 27; AWS LED 18. Publishes full relay/LED state **every 2 s**; reconnects on drop. Serial 921600. Comments show it worked end to end with AWS on "02-Sept".
- Backend [C] `server-database-operations` (package "weld-database-operations", README title "server-weldflow"): TypeScript, Express, MongoDB/Mongoose, JWT, bcrypt, Helmet, express-rate-limit, DOMPurify sanitisation, validator, winston logging, MailerSend email templates, request-id middleware; Docker, pm2, Nginx. Models: User, company, employee, weldingSupervisor, safetyTicket, equipment, documentHistory, subscription, ticketScheduler. Routes for CWB tickets, safety tickets, equipment tracker (incl. bulk), company (general info, welding-engineer reports, by company code), employees (employment records), document history, subscriptions/trial, ticket scheduler, auth. (Resume says NestJS for ProBuy APIs; this particular server is Express.)
- Physical build [P]: steel containers (one raw, two finished grey with "PROBUY" lettering), OSB lining, wooden shelving, compartments with clear acrylic doors in aluminium frames; prototype board = ESP32 dev board with external antenna, buck converter, 4 single-channel 5 V relay modules labelled Relay 1–4, on perfboard with brass standoffs; container delivered on a truck.
- Role on site: "Electronics · Firmware · Backend (Lead Software Engineer)"; year shown 2025 (employment Sep 2024–Nov 2025 + Sept date in code).
Photos: 01 two finished containers (cover) · 02 controller board · 03 dev setup with laptop/monitors · 04 hand holding a small part at a compartment door · 05 interior shelving · 06 open steel shell · 07 raw steel container · 08 container on a truck. Dropped exact duplicates `13-09-22` (= 08-47) and `13-09-31` (= 08-48).
Open: what the small part in photo 04 is; how many cells were actually built/deployed; whether it reached customers. None of these are on the site.

### 3.3 Star Wars–themed greeter robot (`darth-vader-robot`, slug `star-wars-greeter`)
Confirmed [Q]: detects a person and turns the head toward them on a **servo**; **2** ultrasonic sensors; controller **STM32**; audio = Imperial March plus advertising tracks from an **SD card**, via a **DFPlayer Mini "if I'm not mistaken"** (site says "MP3 player module + SD card"); body holds controller, speaker, SD card, player, battery, servo — "a little bit familiar to Bob by the principle"; head and body **designed by him in Fusion 360**; **exhibition piece**; **2018**; cross-talk "just keep it"; battery/charging: skip; videos: just leave them in the gallery.
Observed [P]: red 3D-printed head on an octagonal red base with ultrasonic sensor "eyes" around it; buck converter, 2×18650 holder, round speaker, red cup-shaped printed case with a small display; one video shows an **Arduino Uno** on the table.
Media: 01 = table with parts; 02 = still from video 1 at 3 s showing the assembled robot (**cover**); videos 01–04 (originals `video_2026-12-20_13-09-44/-09-55/-10-03/-10-07.mp4`; 01 is 320×240, others 1280×720). Dropped `photo 13-14-05` (duplicate of 13-10-15).
Open: STM32 vs the Uno seen in the video (Uno only for testing?).

### 3.4 Autonomous racing robots (`mobile-robot-platforms`, slug `autonomous-racing-robots`)
Confirmed [Q]: **one project, two platforms** — tank (tracked) and car; both fully autonomous, pass a track with borders without human control; **5 distance sensors**; algorithm controls motors and servo to drive straight; **PID speed control and steering control**; 2.2" TFT used for **telemetry**; green bumpers, black deck and blue plate **designed in Fusion 360**; **First Place, FreeCode Program — All-Ukrainian Student Olympiad, Kharkiv, Ukraine (May 2016)**. Radio modules, breakout boards, sensors beyond ultrasonic, numbers, plate lettering, per-robot years: "doesn't matter".
Observed [P]: RC 4WD chassis with ESC/receiver and steering servo; Arduino Mega; HC-SR04 sensors; tracked chassis; blue printed plate with aluminium rails, Arduino Uno, red VNH-style motor driver, two small buck converters; parts layout with TFT, TP4056, radio module; an 18 V power-tool battery in one photo.
Media: 01–09 (01 = cover, RC car). He said videos are "in the folder" — **there are none**; ask for them.

### 3.5 RAIM — animatronic mannequin (`raim-animatronic-mannequin`, slug `raim-animatronic-mannequin`)
Confirmed [U]: RAIM = Robotic Artificial Intelligence Mind; developed at **MiRONAFT**, Laboratory of Mechatronics and Robotics / FabLab at Odesa National Academy of Food Technologies (now Odesa National University of Technology), est. 2014; Arduino/ATmega-based; evolved into **RAIM Solutions Corp.** — animated eco-plastic mannequins for retail storefronts that move, dance and attract foot traffic (the company later added anonymised customer analytics — **not his work, he had left**). His role: **electronics, firmware, then software** (software for making the robot dance). Years **2016–2017**, then he left. Faces/car selfie OK to show. Spring Up award: skip. Links he gave: https://www.fablabs.io/labs/mironaft, https://www.facebook.com/RaimUkraine/, https://www.instagram.com/p/BaKIHFEjdGp/.
Observed [P]: black full-size female mannequin; servo joints with aluminium brackets at shoulders and elbows (both arms) and a metal ring at the neck; Arduino-type board on the back; switching PSU on a board in the chest; separate electronics box; video at a clothing-store entrance (sign "Вход в магазин"), dressed in red plaid shirt and denim shorts.
Media: 01, 02, 04 were rotated 90° clockwise from originals `13-15-29`, `13-15-30`, `13-15-25`; 08 = car selfie (`13-15-20`). Video 01 (`13-15-21`, 320×240, 53 s) is sideways for the first half and upright later; **poster = frame at 35 s** (upright).

### 3.6 Pneumatic manipulator (`pneumatic-robot`, slug `pneumatic-manipulator`)
Confirmed [U]: robot manipulator for a **Camozzi student contest** (he wrote "commodity"/"Komatsu" by speech-to-text; the publication says Camozzi); task = handle something gentle like a strawberry/berry without smashing it; **two pneumatic cylinders**; a sensor at the end of the second cylinder detects when to stop; very little electronics — a few solenoids driven by a commercial controller (**he doesn't remember which**; "let it be STM32" — site deliberately says just "a controller"); **24 V**; **Fusion 360**; also used **to teach other students**.
Publication [U]: Егоров В.Б., Голубков П.С., Слуцький Д.В. «Проект Camozzi перемещение при помощи 2-ух пневмоцилиндров» — Тези VIII Международной научно-практической конференции «Информационные технологии и автоматизация – 2015». Одесса, 2015. С. 47. (Site uses an English transliteration/translation.) → year 2015.
Observed [P]: aluminium cube frame, acrylic top printed "MECHATRONICS ROBOT LABORATORY", "Fabricator" sticker, start/stop buttons, DIN PSU, filter-regulator, solenoid valves, rodless/linear cylinders, vertical arm above a work table with a red block; pneumatics training panel and compressor; layout of components.
Media: 01 frame (cover) · 02 on table · 03 next to training panel · 04 components layout.

### 3.7 Multispectral grain analyzer (`multispectral-analyzer`, slug `multispectral-analyzer`) — **NDA**
Confirmed [U]: he joined because the algorithm/software team wasn't strong in electronics; he set up the camera so it takes photos and leaves them on a **Windows machine**; multispectral = photograph grain/seed lit by light of specific wavelengths, compare with reference tables → moisture, protein, plant health, seed quality; he built the **electronics and embedded software** to take pictures, run the motors, send information to the computer and receive signals from it; wrote **PC/server-side software** too; housing designed in **Fusion 360**; reached a **working state**.
NDA [Q]: sensors/camera model, light source, wavelengths, purpose of foil, the power board and manual, client, year, duration, outcomes, plots. Doesn't remember why two Nanos. Photos may be shown, including the one with the manual [U].
Observed [P]: black printed housing with orange cap, foil wrap, tube; perfboard with two Arduino Nanos, purple stepper driver, buck converter; camera/sensor board on ribbon; 2×18650 holder; auger; industrial power board; printed manual.

### 3.8 3D printer ventilation (`printer-ventilation`, slug `printer-ventilation`)
Confirmed [U]: custom ventilation for his **QIDI Q2**, so he doesn't breathe ABS fumes; modelled in **Fusion 360** and printed parts to the exact size of his window frame; basic electronics to control the fan; no sensors, "no politics" (colours aren't a statement); installed permanently, keeps the house warm, no smell.
Observed [P]: inline green duct fan, flexible black duct, tall stack of interlocking yellow/blue printed panels with slotted profile, yellow/blue strip on top of the printer.
Media: 01 printer + fan + duct (cover) · 02 panel stack in window · 03 single panel profile · 04 duct from above.

### 3.9 Bluetooth music remote (`bluetooth-sound-controller`, slug `bluetooth-music-remote`)
Confirmed [U]: basic early project, ~**2014–2015**, for fun for friends; in a **café** anyone could press a button to control the music; remote for phone/PC audio; buttons = **play/pause, volume up, volume down**; doesn't remember the Bluetooth module; only one photo.
Observed [P]: perfboard, 5 tactile buttons, blue latching switch, small buck converter, ceramic power resistor, green Bluetooth module.

---

## 4. Media pipeline (how `public/projects` was made)

- Duplicates removed by MD5; RAIM photos rotated with PIL `rotate(-90, expand=True)`.
- Videos re-encoded (39 MB → 18 MB): `ffmpeg -i in.mp4 -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart out.mp4` (RAIM used CRF 26). Posters: `ffmpeg -ss 3 -i in.mp4 -frames:v 1 -q:v 3 poster.jpg` (RAIM: `-ss 35`).
- The map from each web file to its original (`photos of projects/...`) is in `docs/media-originals.json` (moved out of `public/` so it isn't deployed). It is not regenerated — update it by hand if files change.
- Regenerate `content/media.ts` after adding/removing files (run from repo root):

```python
import os, json
from PIL import Image
root = 'public/projects'; out = {}
for slug in sorted(os.listdir(root)):
    p = os.path.join(root, slug)
    if not os.path.isdir(p): continue
    photos, videos = [], []
    for f in sorted(os.listdir(p)):
        if f.endswith('.jpg') and '-video-' not in f:
            w, h = Image.open(os.path.join(p, f)).size
            photos.append({"src": f"/projects/{slug}/{f}", "w": w, "h": h})
        if f.endswith('.mp4'):
            poster = f.replace('.mp4', '-poster.jpg')
            w, h = Image.open(os.path.join(p, poster)).size
            videos.append({"src": f"/projects/{slug}/{f}", "poster": f"/projects/{slug}/{poster}", "w": w, "h": h})
    out[slug] = {"photos": photos, "videos": videos}
open('content/media.ts', 'w').write(
    "// Generated from public/projects — image sizes for next/image.\n"
    "export type Photo = { src: string; w: number; h: number };\n"
    "export type Video = { src: string; poster: string; w: number; h: number };\n\n"
    "export const media: Record<string, { photos: Photo[]; videos: Video[] }> = "
    + json.dumps(out, indent=2) + ";\n")
```
Adding a photo changes the sort order → check each project's `cover` index afterwards.

---

## 5. Open items / next steps

1. **Ask the user:** Bob neck servo vs "motor" (§3.1a); Bob year; Vader STM32 vs Uno (§3.3); racing-robot videos (§3.4); whether to swap in the newer resume PDF (§2); whether he wants a generated illustration for the container (allowed in addition to real photos).
2. **Clean-up still open:** delete `.check/` (temporary tars, ~33 MB, gitignored). Optional: the unused copies in `app/` (`site.webmanifest` with placeholder "MyWebSite" text, `favicon.svg`, `logo.svg`, `android-chrome-*.png`, `apple-touch-icon.png`, `favicon-96x96.png`) are not Next.js file conventions, so they are never served; only `app/favicon.ico` is used.
3. **Deploy:** `git init`, commit, push to a new GitHub repo, import on vercel.com (framework Next.js, no env vars). Project name decides the `*.vercel.app` address. `metadataBase` uses `VERCEL_PROJECT_PRODUCTION_URL` automatically.
4. **Old portfolio:** user said **no** to editing it to add a link back [U] — don't touch that repo.
5. Nice-to-haves (only if the user asks): OG image per project, a Bob demo video in the hero, 3D model viewer (user has only basic Fusion files — ask first), the lone last card in "More builds" (7 cards in a 3-column grid).

Don't run `npm install` from a Linux VM inside the user's folder and leave `node_modules` there — native packages (Next SWC, lightningcss) would be the wrong platform for his Mac.
