export const profile = {
  name: "Anjai S",
  title: "Application Security & VAPT",
  intro:
    "I’m Anjai, a final-year B.E. CSE student (2027) looking for AppSec and VAPT roles. I break lab targets and write up the fixes, and I’ve tested web and mobile builds for security bugs as a QA intern.",
  availability: "Open to internships and full-time roles · India or remote",
  location: "Nagercoil, Tamil Nadu, India",
  email: "anjai0600@gmail.com",
  phone: "+91 7339090319",
  links: {
    linkedin: "https://www.linkedin.com/in/anjai-s/",
    github: "https://github.com/Anjai7",
    reportsRepo: "https://github.com/Anjai7/pentest-reports",
    tryhackme: "https://tryhackme.com/p/AnjaiS",
    htb: "https://app.hackthebox.com/users/1924437",
    vaptResume: "/Anjai_S_VAPT_Resume.pdf",
    appsecResume: "/Anjai_S_AppSec_Resume.pdf",
  },
  education: {
    degree: "B.E. Computer Science and Engineering",
    school: "Stella Mary’s College of Engineering",
    period: "2023 – 2027",
    cgpa: "7.92 / 10",
  },
};

export interface ReportItem {
  id: string;
  title: string;
  type: "Lab Report" | "CVE Analysis" | "CTF Write-up";
  platform: string;
  chain: string[];
  summary: string;
  href: string;
  featured?: boolean;
}

export const reports: ReportItem[] = [
  {
    id: "01",
    title: "Injectics: leaked credentials to remote code execution",
    type: "Lab Report",
    platform: "TryHackMe",
    chain: ["credential leak", "SQLi", "Twig SSTI", "RCE"],
    summary:
      "Chained exposed credentials, a client-side-only SQL injection filter, and Twig template injection to reach code execution. Includes CVSS ratings and remediation.",
    href: "https://meadow-mustang-e54.notion.site/Injectcs-Penetration-Test-Report-2c438b1243aa80c6aa4bc19f735bced3",
    featured: true,
  },
  {
    id: "02",
    title: "Overpass 2: reconstructing a break-in from a packet capture",
    type: "Lab Report",
    platform: "TryHackMe",
    chain: ["file upload", "reverse shell", "hash cracking", "SSH persistence"],
    summary:
      "Analysed a provided packet capture to trace initial access, credential dumping, and a persistent SSH backdoor, then documented recovery steps.",
    href: "https://meadow-mustang-e54.notion.site/Overpass2-Penetration-Test-Report-2c538b1243aa807d90ebe66e2e77b9c9",
    featured: true,
  },
  {
    id: "03",
    title: "Mr. Robot: misconfigured CMS to root",
    type: "Lab Report",
    platform: "TryHackMe",
    chain: ["weak auth", "WordPress abuse", "reverse shell", "root"],
    summary:
      "Documented the path from exposed WordPress credentials and web-shell upload to local privilege escalation, with proof-of-concept steps and fixes.",
    href: "https://meadow-mustang-e54.notion.site/Mr-Robot-Penetration-Test-Report-2c238b1243aa801f8aa5e9c94a30b787",
    featured: true,
  },
  {
    id: "04",
    title: "React2Shell (CVE-2025-55182) in a Next.js lab",
    type: "CVE Analysis",
    platform: "Next.js Lab",
    chain: ["RSC Flight", "unsafe deserialization", "code execution"],
    summary:
      "Analysed unsafe deserialization in React Server Components leading to code execution risk in a controlled Next.js lab.",
    href: "https://meadow-mustang-e54.notion.site/React2Shell-CVE-2025-55182-2c438b1243aa800a8323e25f609a2c7a",
    featured: true,
  },
  {
    id: "05",
    title: "Brooklyn Nine-Nine",
    type: "Lab Report",
    platform: "TryHackMe",
    chain: ["enumeration", "credential abuse", "privesc"],
    summary: "Short lab report covering service enumeration, access, and local escalation.",
    href: "https://meadow-mustang-e54.notion.site/Brooklyn-Nine-Nine-THM-29938b1243aa80c5a9e7cbb66ba4b410",
  },
  {
    id: "06",
    title: "Overpass",
    type: "Lab Report",
    platform: "TryHackMe",
    chain: ["auth bypass", "SSH key", "cron privesc"],
    summary: "Bypassed login validation, recovered an SSH key, and abused a root cron task.",
    href: "https://meadow-mustang-e54.notion.site/Overpass-THM-29c38b1243aa80fe9c3ad7269b2e8262",
  },
  {
    id: "07",
    title: "Team",
    type: "Lab Report",
    platform: "TryHackMe",
    chain: ["vhosts", "LFI", "privesc"],
    summary: "Virtual host discovery, local file inclusion, and privilege escalation notes.",
    href: "https://meadow-mustang-e54.notion.site/Team-THM-36a38b1243aa80fda783e4fb7df985e4",
  },
  {
    id: "08",
    title: "Startup",
    type: "Lab Report",
    platform: "TryHackMe",
    chain: ["anonymous FTP", "web shell", "PCAP"],
    summary: "Uploaded a shell over anonymous FTP and escalated using traffic analysis.",
    href: "https://meadow-mustang-e54.notion.site/Startup-37038b1243aa80c18b07e8a750d60d0d",
  },
  {
    id: "09",
    title: "Cap",
    type: "Lab Report",
    platform: "Hack The Box",
    chain: ["IDOR", "PCAP", "Linux capabilities"],
    summary: "Used an IDOR to retrieve packet captures, reused exposed credentials, and escalated via Python capabilities.",
    href: "https://meadow-mustang-e54.notion.site/Cap-HTB-33338b1243aa80e0b16afe1c5f65ff33",
  },
];

export const githubWriteups = [
  {
    title: "TryHack3M Bricks Heist",
    platform: "TryHackMe",
    summary: "WordPress RCE (CVE-2024-25600), crypto-miner analysis, and ransomware notes.",
    href: "https://github.com/Anjai7/TryHack3M-Bricks-Heist",
  },
  {
    title: "Bounty Hacker",
    platform: "TryHackMe",
    summary: "FTP enumeration, SSH brute-force with Hydra, and tar GTFOBins escalation.",
    href: "https://github.com/Anjai7/BountyHacker-THM",
  },
  {
    title: "Basic Pentesting",
    platform: "TryHackMe",
    summary: "SMB enumeration, SSH brute-force, LinPEAS, and private key cracking.",
    href: "https://github.com/Anjai7/BasicPentesting-THM",
  },
  {
    title: "Agent Sudo",
    platform: "TryHackMe",
    summary: "Burp Suite user-agent manipulation, steganography, and sudo CVE exploit.",
    href: "https://github.com/Anjai7/Agent-Sudo-THM",
  },
  {
    title: "RootMe",
    platform: "TryHackMe",
    summary: "File upload bypass, directory fuzzing, and SUID Python escalation.",
    href: "https://github.com/Anjai7/TryHackMe-RootMe",
  },
  {
    title: "Simple CTF",
    platform: "TryHackMe",
    summary: "Service enumeration, web exploitation, and basic Linux escalation.",
    href: "https://github.com/Anjai7/Tryhackme_SimpleCTF",
  },
];

export const experience = [
  {
    role: "Quality Assurance Engineer Intern",
    company: "Dofiq",
    meta: "Kollam, India · E-learning platform (Web, PWA, Flutter)",
    period: "Jul – Sep 2026",
    points: [
      "Filed 59 bug tickets in Jira across web, PWA, and Flutter builds; verified 11+ fixes after developers patched them.",
      "Tested access control, session handling, and role permissions across user flows; reported security-relevant defects in Jira and verified patched fixes.",
      "Tested inputs with SQL injection and XSS payloads, and uploads with renamed extensions and unsupported files. Wrote manual test plans.",
    ],
  },
  {
    role: "Developer",
    company: "Byte-Bash Technologies",
    meta: "Remote · Full-stack (React Native, Node.js, SQL, Biometric APIs)",
    period: "Jul 2026 – Present",
    points: [
      "Built mobile features in React Native (member management, analytics, date-range reports, drafts) and Node.js REST APIs with pagination and consolidated dashboard endpoints.",
      "Integrated biometric attendance terminals over HTTP/HTTPS ISAPI with keep-alive pooling, strict 1-scan-per-day enforcement, and database-to-terminal deletion sync.",
      "Contributed to a multi-service mobile app v1 release (React Native/Expo, Node.js backend, web & admin dashboards, embedding service, Razorpay payments, and privacy/moderation flows).",
    ],
  },
  {
    role: "Project Intern",
    company: "Darrels AM Research & Reverse Engineering Labs",
    meta: "Nagercoil, India (Hybrid) · Embedded Linux & Hardware",
    period: "Oct 2024 – Mar 2025",
    points: [
      "Built a navigation aid prototype for visually impaired users using a Raspberry Pi 5, Hailo-8 TPU, YOLO object detection, and spoken guidance.",
      "Stripped an Android phone down to its motherboard and battery and removed bloatware over ADB to run GPS and navigation.",
      "Hardened SSH on the embedded Linux setup.",
    ],
  },
];

export const skillRows = [
  {
    group: "Web security",
    items:
      "OWASP Top 10, SQL injection, XSS, IDOR, SSTI, access control, session handling, race conditions, path traversal, file upload testing",
  },
  {
    group: "Tools",
    items:
      "Burp Suite, Nmap, sqlmap, FFUF, Gobuster, Metasploit, Wireshark, Hydra, Hashcat, Jira",
  },
  {
    group: "Systems & network",
    items:
      "Linux (Kali, Ubuntu), Windows, Docker, TCP/IP, DNS, HTTP/S, SMB, SSH, FTP, PCAP analysis, privilege escalation",
  },
  {
    group: "Programming & cloud",
    items:
      "Python, Bash, JavaScript, TypeScript, React Native, Node.js, SQL / Supabase, MongoDB, Git, manual test planning, AWS / Azure / GCP basics",
  },
];

export const credentials = [
  {
    name: "eLearnSecurity Junior Penetration Tester (eJPT)",
    issuer: "INE Security",
    date: "Jun 2026 – Jun 2029",
    ref: "Verify ↗",
    href: "https://www.credential.net/5b29e9d6-6b58-42ae-a595-c2b78398b803",
  },
  {
    name: "INE Certified Cloud Associate (ICCA)",
    issuer: "INE",
    date: "Oct 2026 – Oct 2029",
    ref: "Verify ↗",
    href: "https://www.credential.net/acc9626b-de21-44f7-8a33-bfe86b029183",
  },
  {
    name: "TryHackMe — Top 1% (198+ labs)",
    issuer: "TryHackMe",
    date: "Apr 2024 – Present",
    ref: "Profile ↗",
    href: "https://tryhackme.com/p/AnjaiS",
  },
  {
    name: "AWS Academy Graduate — Cloud Foundations",
    issuer: "AWS",
    date: "Aug 2024",
    ref: "Badge ↗",
    href: "https://www.credly.com/badges/77d99666-06fd-4ebb-8bcc-9678d8d932a6",
  },
];
