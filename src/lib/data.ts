export type ProjectStatus = "Live" | "GitHub" | "Active";
export type ProjectCategory =
  | "All"
  | "Platforms"
  | "Full Stack"
  | "AI / ML"
  | "Mobile"
  | "Systems";

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  outcome: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  tags: string[];
  accentBg: string;
  accentText: string;
  previewType:
    | "shuleni"
    | "kazini"
    | "homenet"
    | "edvantage"
    | "mifi"
    | "neodesk"
    | "fcsd"
    | "inventory";
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
}

export const SITE = {
  name: "Alvin Mutie",
  role: "Software Developer",
  organization: "Hechlink Ventures",
  location: "Nairobi, Kenya",
  timezone: "Africa/Nairobi",
  // Existing repo contact email; update if you prefer another
  email: "alvinmutie.dev@gmail.com",
  github: "https://github.com/AlvinMutie",
  githubUsername: "AlvinMutie",
  // Add your real LinkedIn URL here when ready
  linkedin: "",
  bio: "Tech enthusiastic with the aim of learning more and developing problem solving tools and products in the tech world.",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "shuleni-advantage",
    number: "01",
    title: "Shuleni Advantage",
    outcome: "Security-first school management & campus administration",
    tagline: "Digital platform built for Kenyan institutions via Hechlink Ventures",
    description:
      "A cloud-based school management and campus administration platform built for Kenyan institutions. Features QR-backed student and staff ID cards, real-time gate security checks, automated attendance logging, fee management, and companion mobile apps for administrators and guards.",
    category: "Platforms",
    year: "Live",
    status: "Live",
    featured: true,
    tags: ["School Management", "QR ID Cards", "Gate Security", "Attendance", "Fees"],
    accentBg: "bg-[#E8F0FE] dark:bg-[#1A2438]",
    accentText: "text-[#1D4ED8] dark:text-[#93C5FD]",
    previewType: "shuleni",
    liveUrl: "https://shuleniadvantage.co.ke",
    highlights: [
      "QR-backed student and staff ID cards with real-time gate security checks",
      "Automated attendance logging and fee management workflows",
      "Companion mobile apps for school administrators and security guards",
      "Bridges traditional paper registries and modern institutional management",
    ],
  },
  {
    slug: "kazini-advantage",
    number: "02",
    title: "Kazini Advantage",
    outcome: "Hardware-free staff attendance & workforce management",
    tagline: "Verified QR + GPS geofence attendance built by Hechlink Ventures",
    description:
      "A digital staff attendance and workforce management platform for organizations in Kenya. Replaces paper registers and biometric terminals using printable branch QR posters, strict 5–40m GPS geofencing, device-binding anti-proxy checks, multi-branch controls, and payroll-ready PDF/CSV exports.",
    category: "Platforms",
    year: "Live",
    status: "Live",
    featured: true,
    tags: ["Workforce", "QR + GPS", "Geofencing", "Multi-Branch", "Payroll Exports"],
    accentBg: "bg-[#E6F4EE] dark:bg-[#14261F]",
    accentText: "text-[#0F766E] dark:text-[#6EE7B7]",
    previewType: "kazini",
    liveUrl: "https://kaziniadvantage.co.ke",
    highlights: [
      "Anti-proxy check-ins combining branch QR posters, 5–40m GPS geofence, and device binding",
      "Multi-branch operations with separate coordinates and admin controls",
      "Built-in Kenyan national holiday, leave/sick-day, and Islamic holiday tracking",
      "Real-time daily registers, audit logs, and payroll-ready PDF/CSV exports",
    ],
  },
  {
    slug: "homenet-manager",
    number: "03",
    title: "HomeNet Manager",
    outcome: "Real-time visibility for every device on your home Wi-Fi",
    tagline: "Full-stack home network & GPON fibre router dashboard",
    description:
      "A full-stack network monitoring and device management dashboard engineered for modern home networks and GPON Optical Network Terminals (such as Huawei HG8145V6). Uses passive discovery and multi-signal fingerprinting (mDNS, IP TTL, port probes, IEEE OUI lookups) so you know every connected device.",
    category: "Systems",
    year: "2026",
    status: "GitHub",
    featured: true,
    tags: ["React 19", "TypeScript", "Vite", "Tailwind", "Networking"],
    accentBg: "bg-[#EEEAF8] dark:bg-[#1F1A2E]",
    accentText: "text-[#4338CA] dark:text-[#A5B4FC]",
    previewType: "homenet",
    githubUrl: "https://github.com/AlvinMutie/HomeNet",
    highlights: [
      "Multi-signal device fingerprinting via mDNS hostnames, IP TTL, port probes & IEEE OUI lookups",
      "Persistent friendly naming and trust classifications without installing device agents",
      "Built for local home environments and Kali Linux with Recharts visualizations",
    ],
  },
  {
    slug: "edvantage",
    number: "04",
    title: "EdVantage",
    outcome: "Early risk detection & intervention for student success",
    tagline: "ML-powered student performance monitoring system",
    description:
      "An intelligent student performance tracking platform using a Random Forest ML model (91.7% accuracy on real student data) to identify at-risk students early and enable timely interventions through role-based dashboards.",
    category: "AI / ML",
    year: "2026",
    status: "GitHub",
    featured: false,
    tags: ["Python", "Flask 3", "PostgreSQL", "scikit-learn", "React 18"],
    accentBg: "bg-[#F3EEE4] dark:bg-[#241E18]",
    accentText: "text-[#8B4513] dark:text-[#FDBA74]",
    previewType: "edvantage",
    githubUrl: "https://github.com/AlvinMutie/Edvantage",
    highlights: [
      "Random Forest ML model predicting student risk (91.7% accuracy, 89.2% precision, 94.1% recall)",
      "JWT-authenticated REST API with Superadmin, Admin, Supervisor, and Student roles",
      "Hybrid ML + admin-configurable rule engine for intervention tracking",
    ],
  },
  {
    slug: "mifi-manager",
    number: "05",
    title: "MiFi Manager",
    outcome: "Mobile control for portable Wi-Fi hotspots over LAN",
    tagline: "React Native & Expo app with extensible Adapter Pattern",
    description:
      "A mobile application built with React Native and Expo to monitor, manage, and interact with portable Wi-Fi (MiFi) hotspot devices over local networks, implementing an Adapter Pattern architecture starting with Huawei HiLink.",
    category: "Mobile",
    year: "2026",
    status: "GitHub",
    featured: false,
    tags: ["React Native", "Expo", "JavaScript", "Adapter Pattern", "HiLink"],
    accentBg: "bg-[#E9EFF4] dark:bg-[#192026]",
    accentText: "text-[#334155] dark:text-[#CBD5E1]",
    previewType: "mifi",
    githubUrl: "https://github.com/AlvinMutie/mifi-manager",
    highlights: [
      "Extensible Adapter Pattern designed to support multiple router administrative APIs",
      "Router auto-detection and Huawei HiLink authentication flow",
      "Built for Expo Go testing and standalone Android APK builds",
    ],
  },
  {
    slug: "neodesk",
    number: "06",
    title: "NeoDesk (NBU Care)",
    outcome: "Precision clinical workflows for neonatal wards",
    tagline: "Neonatal clinical intelligence portal (Laravel + React)",
    description:
      "A clinical operating system designed to standardize neonatal care with weight-indexed medication dosing math, immutable audit trails, standardized SBAR shift handovers, and integrated clinical learning pathways.",
    category: "Full Stack",
    year: "2026",
    status: "GitHub",
    featured: false,
    tags: ["Laravel 11", "React 18", "TypeScript", "Tailwind 4", "Framer Motion"],
    accentBg: "bg-[#FCEEF0] dark:bg-[#29191D]",
    accentText: "text-[#BE123C] dark:text-[#FDA4AF]",
    previewType: "neodesk",
    githubUrl: "https://github.com/AlvinMutie/NBU_Care",
    highlights: [
      "Weight-indexed clinical math calculators for safer neonatal dosing",
      "Standardized SBAR handover protocols and immutable audit trails",
      "Unified Laravel 11+ API paired with a React 18 + TypeScript nurse portal",
    ],
  },
  {
    slug: "fcsd-mylife-os",
    number: "07",
    title: "FCSD (MyLife OS)",
    outcome: "Coordinated academic, skills & career OS for students",
    tagline: "Full-stack personal productivity platform for JKUAT SODeL students",
    description:
      "An integrated personal operating system combining academics, technical skills development, career growth, and job applications — featuring an adaptive scheduling engine, distinction tracker, and a Chrome extension for JKUAT SODeL integration.",
    category: "Full Stack",
    year: "2026",
    status: "GitHub",
    featured: false,
    tags: ["Python", "Flask 3", "React 19", "TypeScript", "Chrome Extension"],
    accentBg: "bg-[#EEF2FF] dark:bg-[#191E36]",
    accentText: "text-[#3730A3] dark:text-[#A5B4FC]",
    previewType: "fcsd",
    githubUrl: "https://github.com/AlvinMutie/FCSD",
    highlights: [
      "Adaptive scheduling engine balancing study deadlines and skill growth",
      "Academic distinction tracker and job application pipeline",
      "Companion Chrome extension for JKUAT SODeL integration",
    ],
  },
  {
    slug: "inventory-social-commerce",
    number: "08",
    title: "Inventory & Social-Commerce",
    outcome: "Physical stock meets 1-click WhatsApp checkout",
    tagline: "Catalog & stock system for Instagram, TikTok & WhatsApp sellers",
    description:
      "A physical inventory management system and mobile-first online catalog for small children's clothing businesses. Tracks single-piece stock per size and colour and replaces complex carts with a 1-click pre-filled WhatsApp order link in KSh.",
    category: "Full Stack",
    year: "2026",
    status: "GitHub",
    featured: false,
    tags: ["JavaScript", "Inventory", "WhatsApp Commerce", "Admin Panel"],
    accentBg: "bg-[#FBF1E3] dark:bg-[#292014]",
    accentText: "text-[#B45309] dark:text-[#FCD34D]",
    previewType: "inventory",
    githubUrl: "https://github.com/AlvinMutie/Inventory_syst",
    highlights: [
      "Tracks single-piece stock per size (2–3 through 11–12) and colour to stop overselling",
      "1-click WhatsApp order links pre-filled with product, size, colour, KSh price & SKU",
      "Mobile-friendly admin panel protected behind keyboard shortcut access (Ctrl+Shift+M)",
    ],
  },
];

// Tech stack derived strictly from Alvin's real repositories
export const REAL_STACK = [
  {
    title: "Frontend & Mobile",
    items: ["TypeScript", "React 18 / 19", "Next.js", "Vite", "Tailwind CSS", "React Native / Expo", "Framer Motion"],
  },
  {
    title: "Backend & Data",
    items: ["Python", "Flask 3", "Laravel 11 (PHP)", "PostgreSQL", "SQLite", "SQLAlchemy", "REST APIs"],
  },
  {
    title: "AI, Networking & Tooling",
    items: ["scikit-learn", "pandas / numpy", "QR + GPS Geofencing", "mDNS / OUI Fingerprinting", "Chrome Extensions", "Git & GitHub Actions"],
  },
];
