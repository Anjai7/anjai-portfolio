export const profile = {
  name: "Anjai S",
  role: "Aspiring Penetration Tester",
  location: "Nagercoil, Tamil Nadu, India",
  education: "B.E Computer Science Engineering (Class of 2027)",
  college: "Stella Mary's College of Engineering",
  tagline:
    "Pentester-focused CSE student building real-world VAPT skills through daily hands-on labs, structured reporting, and continuous learning.",
  about:
    "I focus on web and network security testing with clear attack reasoning and practical remediation. I regularly convert lab compromises into client-style reports and I am actively looking for VAPT / AppSec / Cybersecurity internships.",
  status: "Open to VAPT / AppSec / Cybersecurity internships",
  email: "anjai0600@gmail.com",
};

export const links = {
  linkedin: "https://linkedin.com/in/anjai-s",
  github: "https://github.com/Anjai7",
  tryHackMe: "https://tryhackme.com/p/AnjaiS",
  hackTheBox: "https://app.hackthebox.com/users/1924437",
  resume: "/Anjai_resume_mar2026.pdf",
  notionPortfolio:
    "https://meadow-mustang-e54.notion.site/Anjai-S-Portfolio-2ce38b1243aa8018a197f21b999f1d85",
  shortPortfolio: "https://bit.ly/AnjaiPortfolio",
};

export const highlights = [
  { label: "TryHackMe", value: "190+ rooms completed" },
  { label: "Global Standing", value: "Top 2% range on TryHackMe" },
  { label: "Certifications", value: "17 completed" },
  {
    label: "GitHub",
    value: "Actively building, experimenting, and learning in public",
  },
  { label: "Discipline", value: "260+ day learning streak" },
];

export const skills = [
  {
    category: "Offensive Security",
    items: [
      "Penetration Testing",
      "Web Application Security",
      "VAPT",
      "OWASP Top 10",
      "SQLi",
      "XSS",
      "IDOR",
      "SSTI",
      "Path Traversal",
      "Privilege Escalation",
      "OSINT",
      "PCAP Analysis",
    ],
  },
  {
    category: "Tools",
    items: [
      "Nmap",
      "Burp Suite",
      "Metasploit",
      "sqlmap",
      "Hydra",
      "John the Ripper",
      "Gobuster",
      "FFUF",
      "Nikto",
      "Wireshark",
      "Netcat",
    ],
  },
  {
    category: "Languages & Systems",
    items: [
      "Python",
      "C",
      "Bash",
      "Linux (daily driver)",
      "Docker",
      "AWS Cloud",
      "TCP/IP & Networking",
    ],
  },
];

export const experiences = [
  {
    title: "Independent Security Researcher",
    org: "Self-Initiated",
    period: "Apr 2024 – Present",
    points: [
      "Practice offensive security daily through TryHackMe and Hack The Box labs.",
      "Perform end-to-end attack chains: recon, exploitation, privilege escalation, and reporting.",
      "Write client-style pentest reports with impact and remediation recommendations.",
    ],
  },
  {
    title: "Project Intern",
    org: "Darrels AM Research & Reverse Engineering Labs Pvt. Ltd.",
    period: "Oct 2024 – Mar 2025",
    points: [
      "Built an AI assistive navigation prototype for visually impaired users.",
      "Used Raspberry Pi 5 + Hailo-8 TPU with YOLO and real-time TTS feedback.",
      "Strengthened embedded Python, edge AI, and R&D implementation skills.",
    ],
  },
];

export const projects = [
  {
    title: "Anonymous P2P Chat",
    stack: "WebRTC, P2P communication",
    repo: "https://github.com/Anjai7/Anonymous_p2p_chaT",
    challenge:
      "Build a privacy-first chat system with minimal centralized dependencies.",
    approach:
      "Implemented peer-to-peer communication flows and focused on anonymity and low data retention patterns.",
    outcome:
      "Delivered an active decentralized chat project demonstrating practical secure-by-design thinking.",
  },
  {
    title: "Browser Agent",
    stack: "Browser automation tooling",
    repo: "https://github.com/Anjai7/Browser-Agent",
    challenge:
      "Automate browser-driven workflows useful for web recon and repetitive testing tasks.",
    approach:
      "Developed programmable browser automation routines with reusable logic.",
    outcome:
      "Produced a practical security-tooling project that supports faster reconnaissance workflows.",
  },
  {
    title: "AFTP",
    stack: "C, Networking",
    repo: "https://github.com/Anjai7/AFTP",
    challenge:
      "Understand protocol-level file transfer implementation through low-level coding.",
    approach:
      "Implemented FTP-style communication using systems programming concepts.",
    outcome:
      "Demonstrated networking fundamentals and systems-level engineering depth.",
  },
];

export const reports = [
  {
    title: "Injectics — SQLi → SSTI → RCE",
    summary:
      "Web app compromise chain moving from credential exposure to SQL injection and template injection-based remote code execution.",
    link: "https://meadow-mustang-e54.notion.site/Injectcs-Penetration-Test-Report-2c438b1243aa80c6aa4bc19f735bced3",
  },
  {
    title: "Overpass 2 — PCAP Reconstruction + Persistence",
    summary:
      "Incident reconstruction from network captures leading to persistence discovery and privilege escalation findings.",
    link: "https://meadow-mustang-e54.notion.site/Overpass2-Penetration-Test-Report-2c538b1243aa807d90ebe66e2e77b9c9",
  },
  {
    title: "Mr. Robot — CMS Misconfiguration to Root",
    summary:
      "Web-to-host attack path including weak auth controls, CMS abuse, and local privilege escalation.",
    link: "https://meadow-mustang-e54.notion.site/Mr-Robot-Penetration-Test-Report-2c238b1243aa801f8aa5e9c94a30b787",
  },
  {
    title: "React2Shell — CVE-2025-55182",
    summary:
      "Research-focused write-up on a Next.js RSC prototype-chain condition leading to potential server-side code execution.",
    link: "https://meadow-mustang-e54.notion.site/React2Shell-CVE-2025-55182-2c438b1243aa800a8323e25f609a2c7a",
  },
];

export const certifications = [
  {
    name: "Jr Penetration Tester",
    issuer: "TryHackMe",
    link: "https://tryhackme.com/certificate/THM-FQEY5XYIPW",
  },
  {
    name: "Web Fundamentals",
    issuer: "TryHackMe",
    link: "https://tryhackme.com/certificate/THM-V6WVPDU5OV",
  },
  {
    name: "Cyber Security 101",
    issuer: "TryHackMe",
    link: "https://tryhackme.com/certificate/THM-ZVADVY7LEZ",
  },
  {
    name: "Google IT Support Professional Certificate",
    issuer: "Google / Coursera",
    link: "https://www.credly.com/badges/26f2fc77-fac7-46ec-83fd-0b51172b0af3",
  },
  {
    name: "AWS Academy Graduate — Cloud Foundations",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/badges/77d99666-06fd-4ebb-8bcc-9678d8d932a6",
  },
];
