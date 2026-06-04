export const profile = {
  name: "Anjai S",
  role: "eJPT-Certified Penetration Tester",
  location: "Kanyakumari, Tamil Nadu, India",
  education: "B.E. Computer Science and Engineering, Expected 2027",
  college: "Stella Mary's College of Engineering",
  cgpa: "7.92 / 10",
  tagline:
    "eJPT-certified CSE student focused on practical web and network penetration testing, Linux-first workflows, and client-ready reporting.",
  about:
    "I work through full attack paths from recon and enumeration to exploitation, privilege escalation, evidence collection, and remediation. My portfolio is built around hands-on labs, published reports, and security tooling projects that show how I think during an assessment.",
  status: "eJPT Certified - open to VAPT / AppSec internships",
  email: "anjai0600@gmail.com",
  phone: "+91 7339090319",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/anjai-s/",
  github: "https://github.com/Anjai7",
  tryHackMe: "https://tryhackme.com/p/AnjaiS",
  hackTheBox: "https://app.hackthebox.com/users/1924437",
  resume: "/Anjai_S_Cybersecurity_Intern_Resume.pdf",
  ejpt:
    "https://www.credential.net/5b29e9d6-6b58-42ae-a595-c2b78398b803#acc.1KqHc6OT",
  reports: "https://github.com/Anjai7/pentest-reports",
  notionPortfolio:
    "https://meadow-mustang-e54.notion.site/Anjai-S-Portfolio-2ce38b1243aa8018a197f21b999f1d85",
  shortPortfolio: "https://bit.ly/AnjaiPortfolio",
};

export const highlights = [
  {
    label: "Credential",
    value: "eJPT Certified",
    detail: "INE / eLearnSecurity, Jun 2026",
  },
  {
    label: "TryHackMe Standing",
    value: "Top 2%",
    detail: "198+ practical labs completed",
  },
  {
    label: "Security Reports",
    value: "Client-style writeups",
    detail: "Findings, impact, evidence, remediation",
  },
  {
    label: "Education",
    value: "B.E. CSE - 2027",
    detail: "CGPA 7.92 / 10",
  },
];

export const testingStyle = [
  "Recon and enumeration before exploitation",
  "Evidence-first reporting with clear business impact",
  "Linux, web, and network attack paths across lab environments",
  "Remediation notes that are practical for developers and admins",
];

export const skills = [
  {
    category: "Offensive Security",
    items: [
      "Penetration Testing",
      "Web App Security",
      "VAPT",
      "Privilege Escalation",
      "Network Enumeration",
      "OWASP Top 10",
      "SQL Injection",
      "XSS",
      "IDOR",
      "SSTI",
      "Path Traversal",
      "File Upload Flaws",
      "OSINT",
      "PCAP Analysis",
    ],
  },
  {
    category: "Security Tools",
    items: [
      "Nmap",
      "Burp Suite",
      "Metasploit",
      "Wireshark",
      "sqlmap",
      "Hydra",
      "Gobuster",
      "FFUF",
      "Nikto",
      "Netcat",
      "John the Ripper",
      "Hashcat",
    ],
  },
  {
    category: "Systems & Code",
    items: [
      "Python",
      "Bash",
      "Linux - Kali and Ubuntu",
      "Windows",
      "Docker",
      "TCP/IP",
      "DNS",
      "HTTP/S",
      "SMB",
      "SSH",
      "FTP",
      "Git",
      "Technical Documentation",
    ],
  },
];

export const experiences = [
  {
    title: "Independent Security Researcher",
    org: "Self-Initiated",
    period: "Apr 2024 - Present",
    points: [
      "Maintained top 2% TryHackMe profile standing with 198+ completed practical security labs.",
      "Executed end-to-end attack chains across Linux and Windows targets: recon, enumeration, exploitation, privilege escalation, and reporting.",
      "Published client-style penetration test reports with documented findings, impact analysis, evidence, and remediation recommendations.",
      "Built hands-on experience with common web vulnerabilities including SQL injection, XSS, IDOR, SSTI, path traversal, and file upload flaws.",
    ],
  },
  {
    title: "Project Intern",
    org: "Darrels AM Research & Reverse Engineering Labs",
    period: "Oct 2024 - Mar 2025",
    points: [
      "Built an AI-assisted navigation prototype for visually impaired users with Raspberry Pi 5, Hailo-8 TPU, YOLO object detection, and real-time TTS feedback.",
      "Configured embedded Linux systems and automated startup sequences with cron jobs to reduce manual intervention.",
      "Strengthened Python scripting, edge AI deployment, and hardware-software integration skills on resource-constrained systems.",
    ],
  },
];

export const projects = [
  {
    title: "Pentest Reports & CTF Write-ups",
    stack: "Security documentation, methodology, remediation",
    repo: links.reports,
    challenge:
      "Turn lab compromises into professional assessment narratives that are useful beyond the flag.",
    approach:
      "Documented enumeration, exploit reasoning, screenshots, impact, and fixes in a repeatable report format.",
    outcome:
      "Created a public body of work that demonstrates assessment discipline, communication, and remediation thinking.",
  },
  {
    title: "Anonymous P2P Chat",
    stack: "JavaScript, WebRTC, peer-to-peer communication",
    repo: "https://github.com/Anjai7/Anonymous_p2p_chaT",
    challenge:
      "Build a privacy-minded chat flow with minimal centralized dependencies.",
    approach:
      "Used WebRTC data channels for direct browser-to-browser communication and kept the architecture lightweight.",
    outcome:
      "Demonstrated secure-by-design thinking around communication flows, anonymity, and data minimization.",
  },
];

export const reports = [
  {
    title: "Injectics - SQLi to SSTI to RCE",
    summary:
      "Web app compromise chain moving from credential exposure to SQL injection and template injection-based remote code execution.",
    link: "https://meadow-mustang-e54.notion.site/Injectcs-Penetration-Test-Report-2c438b1243aa80c6aa4bc19f735bced3",
  },
  {
    title: "Overpass 2 - PCAP Reconstruction and Persistence",
    summary:
      "Incident reconstruction from network captures leading to persistence discovery and privilege escalation findings.",
    link: "https://meadow-mustang-e54.notion.site/Overpass2-Penetration-Test-Report-2c538b1243aa807d90ebe66e2e77b9c9",
  },
  {
    title: "Mr. Robot - CMS Misconfiguration to Root",
    summary:
      "Web-to-host attack path including weak auth controls, CMS abuse, and local privilege escalation.",
    link: "https://meadow-mustang-e54.notion.site/Mr-Robot-Penetration-Test-Report-2c238b1243aa801f8aa5e9c94a30b787",
  },
  {
    title: "React2Shell - CVE-2025-55182",
    summary:
      "Research-focused write-up on a Next.js RSC prototype-chain condition leading to potential server-side code execution.",
    link: "https://meadow-mustang-e54.notion.site/React2Shell-CVE-2025-55182-2c438b1243aa800a8323e25f609a2c7a",
  },
];

export const certifications = [
  {
    name: "eLearnSecurity Junior Penetration Tester (eJPT)",
    issuer: "INE / eLearnSecurity",
    detail: "Completed Jun 2026",
    link: links.ejpt,
  },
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
    detail: "Completed Apr 2025",
    link: "https://www.credly.com/badges/26f2fc77-fac7-46ec-83fd-0b51172b0af3",
  },
  {
    name: "AWS Academy Graduate - Cloud Foundations",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/badges/77d99666-06fd-4ebb-8bcc-9678d8d932a6",
  },
];
