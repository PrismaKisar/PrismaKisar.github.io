export const personalInfo = {
  name: "Alessandro Sarchi",
  title: "MSc CS Student · ML/AI",
  summary:
    "MSc Computer Science student specializing in Machine Learning and AI with strong software engineering foundation. Experience building production backends with Python and FastAPI, implementing ML algorithms from scratch, and developing scalable solutions. Seeking ML/AI internship in an international environment.",
  location: "Milan, Italy",
  email: "alessandro.sarchi02@gmail.com",
  github: "https://github.com/PrismaKisar",
  linkedin: "https://linkedin.com/in/alessandrosarchi",
  languages: [
    { name: "Italian", level: "Native" },
    { name: "English", level: "Proficient" },
  ],
};

export const experience = [
  {
    company: "Compath",
    role: "Software Engineer",
    type: "Startup",
    period: "Nov 2025 – Present",
    location: "Milan, Italy",
    current: true,
    bullets: [
      "Developed backend for travel matching platform using Python, FastAPI, and PostgreSQL",
      "Built real-time messaging system with WebSocket and matching algorithm using Haversine formula",
      "Implemented secure authentication with JWT and Argon2id password hashing (RFC 9106)",
      "Created test suite with pytest and deployed with Docker",
    ],
  },
  {
    company: "Università degli Studi di Milano",
    role: "Teaching Assistant",
    type: "Internship",
    period: "Sep 2025 – Mar 2026",
    location: "Milan, Italy",
    current: false,
    bullets: [
      "Lab tutor for Programming I course (Golang), supporting students during practical exercises",
      "Clarified complex concepts and collaborated with the professor to improve the teaching experience",
    ],
  },
  {
    company: "ALTEN",
    role: "Software Engineer",
    type: "Internship",
    period: "Jun 2024 – Dec 2024",
    location: "Milan, Italy",
    current: false,
    bullets: [
      "Developed on-board software for KPS satellites processing telemetry data in C",
      "Built Python automation tool for test analysis with data visualization and statistical calculations",
    ],
  },
  {
    company: "LIM (University Lab)",
    role: "Software Engineer",
    type: "Internship",
    period: "Mar 2024 – Sep 2024",
    location: "Milan, Italy",
    current: false,
    bullets: [
      "Developed sample-based synthesizer using HISE (JavaScript) and JUCE (C++) with custom UI in Figma",
      "Implemented real-time audio signal processing algorithms for sound synthesis",
    ],
  },
];

export const projects = [
  {
    title: "Compath",
    name: "Full-Stack Mobile App: Urban Commuter Matching",
    description:
      "Designing and building the full-stack architecture of Compath from scratch — a mobile app that makes city life more accessible for young people by matching commuters with similar routes and enabling community-driven citizen reporting.",
    tech: ["Python", "FastAPI", "PostgreSQL", "WebSocket", "Docker"],
    comment: "Probably the project I'm most proud of. I'm the sole developer — full ownership from system design to implementation. It's not just a side project: I genuinely believe this can improve people's daily lives.",
    year: 2026,
  },
  {
    title: "Exploring ML Algos",
    name: "ML: SVM & Logistic Regression from Scratch",
    description:
      "Implemented SVM and Logistic Regression from scratch with kernelized versions (RBF, polynomial). Applied to Wine Quality dataset with feature engineering and model evaluation.",
    tech: ["Python", "NumPy", "Scikit-learn"],
    github: "https://github.com/PrismaKisar/SVM-Logistic-Regression-for-Wine-Quality-Prediction",
    comment: "Super fun to build — kernels nearly broke me, but the grade made it worth every debugging session.",
    year: 2025,
  },
  {
    title: "New Realm",
    name: "Bachelor Thesis: Sample-Based Synthesizer",
    description:
      "Built a sample-based synthesizer using HISE (JavaScript) and C++ with custom audio engine and UI in Figma.",
    tech: ["JavaScript", "HISE", "Figma"],
    github: "https://github.com/PrismaKisar/New-Realm",
    image: "/projects/new-realm.png",
    comment: "Probably the most unique synth plugin you've never heard of. Weeks of Figma iterations to get the design right — really proud of how it turned out.",
    year: 2024,
  },
  {
    title: "Ralph",
    name: "Audio DSP: Bit-Crusher & Downsampler Plugin",
    description:
      "Developed audio distortion VST/AU plugin using JUCE in C++ with bit-depth and sample rate manipulation.",
    tech: ["C++", "JUCE", "DSP"],
    github: "https://github.com/PrismaKisar/Ralph",
    image: "/projects/ralph.png",
    comment: "First DSP project — the algorithm is genuinely cool. The UI? Let's call it 'character-building'. Still a win for a first dive into audio engineering.",
    year: 2024,
  },
  {
    title: "Bloonci",
    name: "Web Dev: Facebook Clone",
    description:
      "Built a Facebook-like social network from scratch — database design, PHP backend, and vanilla JS frontend. Features include posts, friendships, messaging, and user profiles.",
    tech: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
    github: "https://github.com/PrismaKisar/Bloonci",
    image: "/projects/bloonci.png",
    comment: "Year 2 uni assignment: recreate Facebook. We suffered. The result is respectable for ~1 year of coding experience — PHP was painful, security was clearly not in the spec, and the commit history is anything but professional.",
    year: 2023,
  },
];

export const education = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Università degli Studi di Milano",
    period: "Oct 2024 – Present",
    location: "Milan, Italy",
    current: true,
    highlights: [
      "Focus: Machine Learning, Artificial Intelligence, NLP, Algorithm Theory",
      "Merit-based scholarship (2025)",
    ],
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Università degli Studi di Milano",
    period: "Oct 2021 – Oct 2024",
    location: "Milan, Italy",
    current: false,
    highlights: [
      "Graduated with Honors (cum laude) · GPA equivalent: 4.0/4.0",
      "Merit-based scholarships: 2022, 2023, 2024",
      "Excellence grant 2023 (top 5% of department)",
    ],
  },
];
