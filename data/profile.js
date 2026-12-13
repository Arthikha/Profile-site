// "" - buttons that need it stay hidden instead of showing a broken link.
const GITHUB_USERNAME = "Arthikha";

function repo(name) {
  return GITHUB_USERNAME ? `https://github.com/${GITHUB_USERNAME}/${name}` : "Arthikha_Profile";
}

export const site = {
  name: "Arthikha Sooriyakumar",
  shortName: "Arthikha S.",
  headline:
    "Computer engineering undergraduate at the University of Moratuwa, working where hardware meets vision: FPGAs, embedded devices and robots that can see.",
  now: "Researching on digital-twin navigation for drones.",
  email: "arthikha02@gmail.com",
  github: GITHUB_USERNAME ? `https://github.com/${GITHUB_USERNAME}` : "",
  linkedin: "https://www.linkedin.com/in/arthikhasooriyakumar",
  location: "Colombo, Sri Lanka",
};

export const about = {
  paragraphs: [
    "I'm a curious, motivated undergraduate drawn to embedded systems, IoT, computer vision and robotics. What I enjoy most is building practical things where hardware and software integrate together.",
    "I like solving problems, independant research, and working in teams. I want to keep growing through R&D and contribute to projects in robotics, embedded systems and computer vision.",
  ],
  interests: [
    { title: "Robotics & automation", text: "Localization, navigation and ROS-based systems." },
    { title: "Computer vision", text: "Detection, tracking, optical flow and point clouds." },
    { title: "Embedded systems", text: "Microcontrollers, FPGAs and real-time interfacing." },
    { title: "IoT", text: "Connected sensors, MQTT and cloud dashboards." },
  ],
  hobbies: ["music and violin", "photography", "photo and video editing"],
};

export const experience = [
  {
    role: "Teaching Assistant, Computer Architecture",
    org: "University of Moratuwa",
    period: "Jun 2026 – Oct 2026",
    current: true,
  },
  {
    role: "Intern",
    org: "Limecode Labs",
    period: "Dec 2025 – May 2026",
  },
];

export const education = [
  {
    title: "BSc (Hons) in Computer Science and Engineering",
    detail: "Specialising in Integrated Computer Engineering",
    org: "University of Moratuwa",
    period: "2023 – 2027",
  },
  {
    title: "G.C.E. Advanced Level and Ordinary Level",
    org: "J/Vembadi Girls' High School",
    period: "2013 – 2022",
    note: "A/L 2021 (2022): 3A · O/L 2018: 9A",
  },
];

// Project categories used by the filter buttons.
export const categories = [
  { id: "robotics", label: "Robotics" },
  { id: "vision", label: "Computer vision" },
  { id: "embedded", label: "Embedded & IoT" },
  { id: "hardware", label: "FPGA & hardware" },
  { id: "web", label: "Web" },
];

// Each project's `id` is also the name of its picture folder:
//   public/images/projects/<id>/
export const projects = [
  {
    id: "digital-twin-uav",
    title: "Digital twin navigation for UAVs without GPS",
    period: "May 2026 – present",
    status: "ongoing",
    categories: ["robotics", "vision"],
    summary:
      "A navigation framework that corrects a drone's drift in GPS-denied environments by matching what it sees against a digital twin built from point clouds.",
    points: [
      "Developing a digital twin-based framework for UAV drift correction using point clouds.",
      "Running experiments on point cloud registration and initial pose estimation.",
    ],
    tech: ["ROS", "Ubuntu", "Python", "C++", "Open3D", "PCL", "RViz"],
    links: {},
  },
  {
    id: "optical-flow-fpga",
    title: "Optical flow engine for drift compensation",
    period: "Jul 2026 – Nov 2026",
    categories: ["hardware", "vision"],
    summary:
      "A hardware-accelerated optical flow engine on an FPGA that estimates motion between camera frames using Lucas–Kanade and Sobel edge detection.",
    points: [
      "Implemented Lucas–Kanade motion estimation with Sobel gradients in SystemVerilog.",
    ],
    contribution:
      "Hardware integration, real-time camera interfacing, UART data communication, and on-board validation on the Nexys A7 board.",
    tech: ["Nexys A7 FPGA", "SystemVerilog", "UART"],
    links: {},
  },
  {
    id: "illegal-overtaking",
    title: "Illegal overtaking detection",
    period: "Jan 2026 – Apr 2026",
    categories: ["vision"],
    summary:
      "A modular system that spots illegal overtaking and parking in road video and shows the results on an interactive dashboard.",
    points: ["Vehicle detection with YOLOv8n and tracking with ByteTrack."],
    contribution:
      "Built the zone-based detection logic, the calibration logic and the interactive dashboard. Helped refactor the code into modules and managed version control.",
    tech: ["Python", "YOLOv8n", "OpenCV", "supervision", "ByteTrack", "Gradio", "uv", "Ruff"],
    links: { code: repo("Double-line-crossing-detection") },
  },
  {
    id: "iotea",
    title: "IoTea: tea withering assistant",
    period: "Jan 2026 – Apr 2026",
    categories: ["embedded", "web"],
    summary:
      "An AIoT decision support system that helps tea factories during withering by monitoring environmental conditions in real time.",
    points: ["ESP32 sensor nodes publish over MQTT to AWS IoT Core, with live dashboards on the web."],
    contribution:
      "Carried out the literature review and helped design the system architecture. Worked on the MQTT connections and the responsive, cloud-connected dashboards.",
    tech: ["ESP32", "MQTT", "AWS IoT Core", "AWS Lambda", "API Gateway", "DynamoDB", "S3", "React (Vite)", "Next.js", "Tailwind CSS"],
    links: { code: repo("IoTea-project") },
  },
  {
    id: "cts-guard",
    title: "CTS-Guard: carpal tunnel syndrome prevention device",
    period: "Jul 2025 – Nov 2025",
    note: "Individual project, semester 5",
    categories: ["embedded"],
    summary:
      "A wearable IoT device that helps prevent carpal tunnel syndrome early by monitoring wrist and finger movements and warning the wearer.",
    points: [
      "ESP32-C3 wearable reading motion sensors over I2C, with a Flutter companion app over BLE and Wi-Fi.",
      "Published as a research paper at the ERU Symposium 2025.",
    ],
    tech: ["ESP32-C3", "C++", "BLE", "Wi-Fi", "I2C", "Flutter"],
    links: {
      code: repo("CTS-Guard"),
      paper: "https://doi.org/10.31705/ERU.2025.34",
    },
  },
  {
    id: "sportshive",
    title: "SportsHive: sports booking platform",
    period: "Apr 2025",
    categories: ["web"],
    summary:
      "A full-stack platform where people book grounds, register for academies, hire coaches and join sports communities.",
    points: [],
    contribution: "Built the web modules for academy registration, booking and online payment.",
    tech: ["React", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "JWT", "Cloudinary", "Stripe"],
    links: { code: "https://github.com/RahaviSiri/SpiritX_ImagineX" },
  },
  {
    id: "nano-processor",
    title: "Nano-processor design",
    period: "May 2024 – Jun 2024",
    categories: ["hardware"],
    summary: "A simple RISC-style nano-processor written in VHDL and running on a BASYS3 FPGA.",
    points: [],
    contribution:
      "Designed and implemented the core architecture, including how the units connect and the control flow, and added a 7-segment display interface.",
    tech: ["VHDL", "Xilinx Vivado", "BASYS3 FPGA"],
    links: { code: "https://github.com/suwasthi/Nano-Processor" },
  },
];

export const publications = [
  {
    title: "CTS-Guard: A Wearable Smart Device for Prevention of Carpal Tunnel Syndrome",
    venue: "ERU Symposium 2025, University of Moratuwa",
    date: "Dec 2025",
    doi: "10.31705/ERU.2025.34",
    project: "cts-guard",
  },
];

export const skills = [
  { group: "Programming languages", items: ["Python", "C++", "Java", "JavaScript", "TypeScript"] },
  { group: "Hardware description", items: ["VHDL", "SystemVerilog"] },
  { group: "Frameworks & platforms", items: ["ROS", "OpenCV", "Gradio", "React", "Next.js", "ESP32"] },
  { group: "Tools & services", items: ["GitHub", "Xilinx Vivado", "AWS", "Docker", "Google Colab", "Mosquitto"] },
  { group: "Working style", items: ["Teamwork", "Communication", "Problem solving", "Leadership", "Critical thinking"] },
];

export const awards = [
  { title: "SLIOT 2026, Open Category", detail: "Finalist, participation award", year: "2026" },
  { title: "SpiritX 2025, MoraSpirit", detail: "Most Popular Idea award, final round", year: "2025" },
  { title: "IEEEXtreme 19.0", detail: "Participation award", year: "2025" },
  { title: "MoraXtreme 9.0, IEEE", detail: "Participation award", year: "2024" },
  { title: "Hackelite 1.0, IEEE Women in Engineering", detail: "Participation award", year: "2024" },
];

export const certifications = [
  { title: "LSEG C++ Workshop", detail: "Workshop certificate", year: "2026" },
  { title: "SQL (Advanced)", detail: "HackerRank", year: "2024" },
];

export const volunteering = [
  { role: "Volunteer", org: "SLIOT 2026, school category workshop", period: "Feb 2026" },
  { role: "IoT workshop facilitator", org: "St. Bridget's Convent", period: "Aug 2025" },
  { role: "Company coordination and finance committee", org: "Rise Up Mora 2025, IEEE Student Branch", period: "May – Aug 2025" },
  { role: "Volunteer", org: "IESL RoboGames 2024", period: "Mar 2025" },
  { role: "Company coordination team", org: "CSE40 Career Fair", period: "Jan 2025" },
  { role: "Customer relations team, OGT and OGTe", org: "AIESEC", period: "Feb – Jul 2024" },
  { role: "Photography pillar member", org: "Mora Lenz", period: "Nov 2023 – Oct 2024" },
  { role: "Student member", org: "IESL and IEEE", period: "2025 – present" },
];
