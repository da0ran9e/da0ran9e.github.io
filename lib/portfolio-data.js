export const profile = {
  name: "Vu Duc An",
  mark: "VA",
  title: "Research Assistant at HUST",
  location: "Hanoi, Vietnam",
  email: "vuducan.2502.emp@gmail.com",
  domain: "vuducan.qzz.io",
  intro:
    "Computer Science master's student and Research Assistant at HUST. I design network protocols for large IoT and sensor networks, and I build the software around them: embedded prototypes, simulations, and real-time web apps and games.",
  highlights: ["IEEE WCNC 2026 · accepted", "ICCE 2026 · accepted", "Ex-Gameloft game dev intern", "11 live web apps"],
  about:
    "I work close to the networking layer, where systems need to be measurable, resilient, and clear enough to debug under real constraints. My current research explores wireless sensor networks, SDN-based architectures, IoT communications, and simulation-based performance evaluation. Alongside research, I build software tools, embedded prototypes, and interactive web experiments that turn technical ideas into usable systems.",
  links: [
    { label: "GitHub", href: "https://github.com/da0ran9e" },
    { label: "Email", href: "mailto:vuducan.2502.emp@gmail.com" },
  ],
};

export const navItems = [
  { label: "Profile", href: "#profile" },
  { label: "Research", href: "#research" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Playground", href: "#apps" },
  { label: "Contact", href: "#contact" },
];

export const education = [
  {
    degree: "Master of Science in Computer Science",
    school: "Hanoi University of Science and Technology",
    period: "Present",
  },
  {
    degree: "Bachelor's Degree in Information and Communication Technology",
    school: "School of Information and Communications Technology, HUST",
    period: "2021 - 2025",
  },
];

export const experience = [
  {
    role: "Research Assistant",
    company: "Hanoi University of Science and Technology",
    period: "2023 - Present",
    logo: "https://hust.edu.vn/uploads/sys/logo-dhbk-1-02_130_191.png",
    fallback: "HU",
    summary:
      "Assist research on network protocol design, SDN-based architectures, IoT communication systems, and simulation-based performance evaluation.",
  },
  {
    role: "Game Developer Intern",
    company: "GAMELOFT Hanoi (HAN-Studio)",
    period: "Mar - May 2024",
    logo: "https://www.google.com/s2/favicons?sz=64&domain=gameloft.com",
    fallback: "GL",
    summary:
      "Completed training in game development workflows, C/C++ development, UI/UX practice, and team-based production.",
  },
  {
    role: "Software Developer Intern",
    company: "BRAVO Software Joint Stock Company",
    period: "Aug - Sep 2023",
    logo: "https://www.google.com/s2/favicons?sz=64&domain=bravo.com.vn",
    fallback: "BR",
    summary:
      "Built a Windows Forms C# desktop application integrating REST APIs, Python, and SQL Server.",
  },
];

export const publications = [
  {
    title:
      "An Elastic Clustering Framework for Large-Scale WSNs Maximizing Network Lifetime",
    venue: "IEEE WCNC 2026",
    authors: "Quan A. Le, An D. Vu, and Khanh-Van Nguyen",
    status: "Accepted",
  },
  {
    title:
      "Joint Fragment Dissemination and Edge Fusion for Fast Target Detection in UAV-Assisted Urban IoT",
    venue: "ICCE 2026",
    authors: "An D. Vu and Khanh-Van Nguyen",
    status: "Accepted",
  },
];

export const skillGroups = [
  {
    title: "Networks & research",
    items: [
      { name: "Wireless Sensor Networks" },
      { name: "SDN" },
      { name: "TCP/IP" },
      { name: "Sockets" },
      { name: "MQTT" },
      { name: "Network simulation" },
    ],
  },
  {
    title: "Systems & embedded",
    items: [
      { name: "C", icon: "devicon-c-plain" },
      { name: "C++", icon: "devicon-cplusplus-plain" },
      { name: "C Embedded" },
      { name: "Arduino", icon: "devicon-arduino-plain" },
      { name: "ESP8266" },
    ],
  },
  {
    title: "Software & web",
    items: [
      { name: "JavaScript", icon: "devicon-javascript-plain" },
      { name: "Node.js", icon: "devicon-nodejs-plain" },
      { name: "Next.js / React", icon: "devicon-react-original" },
      { name: "Three.js", icon: "devicon-threejs-original" },
      { name: "C#", icon: "devicon-csharp-plain" },
      { name: ".NET / ASP.NET", icon: "devicon-dotnetcore-plain" },
      { name: "Windows Forms", icon: "devicon-windows8-original" },
      { name: "Java", icon: "devicon-java-plain" },
      { name: "Python", icon: "devicon-python-plain" },
      { name: "Django", icon: "devicon-django-plain" },
      { name: "Svelte", icon: "devicon-svelte-plain" },
      { name: "REST APIs" },
      { name: "Cloudflare" },
    ],
  },
  {
    title: "Data",
    items: [
      { name: "SQL Server", icon: "devicon-microsoftsqlserver-plain" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "SQLite", icon: "devicon-sqlite-plain" },
      { name: "Pandas", icon: "devicon-pandas-plain" },
    ],
  },
];

export const projects = [
  {
    title: "Network Formation for Large-Scale WSNs",
    href: "https://github.com/da0ran9e/Net-Formation",
    category: "Network research",
    image: "/shots/wsn-formation.jpg",
    summary:
      "A routing-layer protocol for large wireless sensor networks: how nodes discover neighbours, form a connected topology and keep communication efficient. Simulated and visualised on generated sensor maps.",
    tags: ["WSN", "Routing", "C", "Simulation"],
    linkLabel: "Code on GitHub",
  },
  {
    title: "Trại Gà: a chicken-breeding game with a real-time server",
    href: "/apps/chicken-farm/game.html",
    category: "Game + backend",
    image: "/shots/chicken-farm.jpg",
    summary:
      "Every chicken carries real genes that decide its looks and its strengths in minigames. One rules engine runs both in the browser and on an authoritative Node.js server with a SQLite action log and replay, so offline and online play follow exactly the same rules.",
    tags: ["JavaScript", "Node.js", "SQLite", "Game design"],
    linkLabel: "Play in the browser",
  },
  {
    title: "My Album: a private photo library",
    href: "/apps/my-album/",
    category: "Offline web app",
    image: "/shots/my-album.jpg",
    note: "Private app · screenshot uses sample images",
    summary:
      "An offline-capable photo library for about 13,000 photos and videos. It reads a pre-built metadata index behind Cloudflare Access, decodes HEIC, filters by camera settings and places photos on a map from their GPS data.",
    tags: ["PWA", "Cloudflare Access", "EXIF", "Maps"],
    linkLabel: "Invite-only",
  },
  {
    title: "Capital Circuit: 3D board game",
    href: "/apps/forge-circuit/",
    category: "3D game",
    image: "/shots/capital-circuit.jpg",
    summary:
      "A 3D hot-seat property-trading board game with dice, purchases, rent, cards, taxes and jail rules, rendered in Three.js.",
    tags: ["Three.js", "Game logic"],
    linkLabel: "Play in the browser",
  },
  {
    title: "TCP/IP Chat Application",
    href: "https://github.com/da0ran9e/Chat-Application",
    category: "Network software",
    image: "/shots/chat-app.jpg",
    summary:
      "A multithreaded TCP/IP chat server and client that handles many concurrent users, with group conversations and a desktop interface.",
    tags: ["TCP/IP", "Sockets", "Threads"],
    linkLabel: "Code on GitHub",
  },
  {
    title: "Dig It Up: 2D top-down survival game",
    href: "https://github.com/da0ran9e/Dig-It-Up-2D-Topdown",
    category: "Game development",
    image: "/shots/dig-it-up.jpg",
    summary:
      "A 2D open-world survival game built in C++ with SDL2, with adventure and maze modes, applying software design, UI/UX and project management practice.",
    tags: ["C++", "SDL2", "Game"],
    linkLabel: "Code on GitHub",
  },
  {
    title: "Smart Terrarium / Garden IoT",
    href: "https://github.com/da0ran9e/Smart-Terrarium-IoT-Project",
    category: "Embedded IoT",
    visual: "sensor-grid",
    summary:
      "An IoT automation system that reads soil moisture, temperature and humidity and drives pumps and fans over MQTT.",
    tags: ["ESP8266", "MQTT", "Arduino"],
    linkLabel: "Code on GitHub",
  },
];

export const apps = [
  { title: "Studio", href: "/studio/", stack: "Three.js gallery", image: "/shots/app-studio.jpg", private: true },
  { title: "Gravity Box", href: "/box/", stack: "Three.js + Cannon physics", image: "/shots/app-box.jpg", private: true },
  { title: "Basketball Court", href: "/court/", stack: "Three.js / glTF / PBR", image: "/shots/app-court.jpg" },
  { title: "Pink Stage", href: "/stage/", stack: "Three.js showcase", image: "/shots/app-stage.jpg" },
  { title: "Terrain Map", href: "/map/", stack: "Procedural shader terrain", image: "/shots/app-map.jpg" },
  { title: "Earth Globe", href: "/globe/", stack: "NASA Blue Marble", image: "/shots/app-globe.jpg", private: true },
  { title: "Atlas", href: "/atlas/", stack: "MapLibre + 3D terrain", image: "/shots/app-atlas.jpg", private: true },
  { title: "Demo 3D", href: "https://next-js-vcuc.onrender.com", stack: "Next.js on Render" },
];
