/**
 * Single source of truth for your entire portfolio.
 * Updated with Nalam Aditya's resume and live GitHub projects.
 */
window.portfolioData = {
  profile: {
    initials: "NA",
    name: "Nalam Aditya",
    greeting: "Hi, my name is",
    role: "CSE Student · AI Explorer · Problem Solver",
    tagline:
      "I explore AI, build practical web apps, and create interactive tools to solve real-world problems.",
    availability: "Open to internships & collaborations",
    statusCaption: "Available for Internships / Collaborations",
    location: "Hyderabad, India",
    email: "nalamaditya2008@gmail.com",
    phone: "+91 9550435398",
    resumeUrl: "#",
    avatarImage: "", // Optional: path or URL to your headshot (e.g., "assets/photo.jpg")
  },

  socials: [
    { label: "GitHub", url: "https://github.com/nalamaditya" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nalam-bala-aditya-yaswanth-532976416/" },
    { label: "LeetCode", url: "https://leetcode.com/u/adityanalam/" },
    { label: "Email", url: "mailto:nalamaditya2008@gmail.com" },
  ],

  about: {
    paragraphs: [
      "I'm Nalam Bala Aditya Yaswanth, a second-year B.Tech Computer Science and Engineering student at CVR College of Engineering, Hyderabad, with a CGPA of 9.29/10. I focus strongly on algorithmic problem-solving, competitive programming, and AI-driven applications.",
      "I actively participate in national-level hackathons including Smart India Hackathon 2026, DP World National Hackathon, PRISMTECH 2026, and HackDevengers 1.0 — turning real-world ideas into working, deployed products.",
    ],
    quickFacts: [
      { label: "Location", value: "Hyderabad, India" },
      { label: "Education", value: "2nd Year B.Tech CSE" },
      { label: "Focus", value: "AI, DSA & Problem Solving" },
      { label: "Languages", value: "Telugu, Hindi, English" },
    ],
    stats: [
      { value: "5+", label: "Live Projects" },
      { value: "9.29", label: "B.Tech CGPA" },
      { value: "4+", label: "Hackathons" },
      { value: "10.0", label: "Class X GPA" },
    ],
  },

  skills: [
    {
      category: "Languages",
      items: ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3", "SQL"],
    },
    {
      category: "Frameworks & Libraries",
      items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "FastAPI"],
    },
    {
      category: "Cloud, Data & Tools",
      items: ["Git", "Docker", "PostgreSQL", "MongoDB", "AWS", "Vercel"],
    },
    {
      category: "Design & Soft Skills",
      items: ["UI/UX Design", "Figma", "System Design", "Agile", "Communication"],
    },
  ],

  projects: [
    {
      title: "Recallio — Multimodal RAG Chatbot",
      category: "AI / ML",
      gradient: "linear-gradient(135deg, #4e6ef2, #7c5cff)",
      shortDescription:
        "Universal multimodal RAG chatbot supporting YouTube videos, playlists, PDFs, Office docs, images, web links, and voice input with hybrid vector + keyword search.",
      highlights: [
        "Hybrid search with Gemini embeddings & SQLite FTS5 BM25 (RRF)",
        "KaTeX math rendering, voice-to-text mic input, and task modes",
        "Responsive light/dark UI with smooth circular theme transition",
      ],
      tags: ["Python", "FastAPI", "React", "Gemini API", "RAG"],
      liveUrl: "https://recallio-ounm.onrender.com/",
      repoUrl: "https://github.com/nalamaditya/RagChatBot",
    },
    {
      title: "StreetLens — Civic Issue Platform",
      category: "Web App",
      gradient: "linear-gradient(135deg, #0ea5e9, #2563eb)",
      shortDescription:
        "AI-powered civic-tech platform designed to simplify civic issue reporting and tracking, connecting citizens with technology-driven solutions for community problems.",
      highlights: [
        "Streamlined civic issue reporting and status tracking",
        "AI-assisted categorization for community problems",
        "Clean, accessible interface built for everyday citizens",
      ],
      tags: ["TypeScript", "AI", "Civic-Tech", "Web App"],
      liveUrl: "https://street-lens-seven.vercel.app",
      repoUrl: "https://github.com/nalamaditya/StreetLens",
    },
    {
      title: "FlowSafe-AI — Crowd Management",
      category: "AI / ML",
      gradient: "linear-gradient(135deg, #10b981, #0d9488)",
      shortDescription:
        "Intelligent crowd management platform using real-time conditions and historical patterns to predict crowd density, waiting times, and congestion.",
      highlights: [
        "Real-time and future crowd-level predictions",
        "Smart recommendations to avoid overcrowding",
        "Adaptable for campuses, stadiums, hospitals, and malls",
      ],
      tags: ["JavaScript", "AI / ML", "Predictive Analytics"],
      liveUrl: "https://flow-safe-ai.vercel.app",
      repoUrl: "https://github.com/nalamaditya/FlowSafe-AI",
    },
    {
      title: "StreakBoard — Habit & Productivity",
      category: "Web App",
      gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
      shortDescription:
        "All-in-one habit and productivity dashboard to track daily streaks, flexible schedules, monthly heatmaps, Boss tasks, energy/mood logs, budgets, and XP levels.",
      highlights: [
        "Daily streaks, flexible scheduling, and monthly progress heatmaps",
        "Big 3 priorities, yearly milestones, and XP consistency leveling",
        "Clean dashboard with energy, focus, mood, and budget tracking",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Productivity"],
      liveUrl: "https://streak-board-mauve.vercel.app",
      repoUrl: "https://github.com/nalamaditya/StreakBoard",
    },
    {
      title: "RESQ-X",
      category: "Full-Stack",
      gradient: "linear-gradient(135deg, #ec4899, #8b5cf6)",
      shortDescription:
        "Emergency response and rescue platform deployed on Vercel, designed to deliver fast, accessible assistance when it matters most.",
      highlights: [
        "Rapid-access emergency response web interface",
        "Deployed live on Vercel for instant availability",
      ],
      tags: ["Web App", "Vercel", "Emergency Tech"],
      liveUrl: "https://resq-x-blond.vercel.app",
      repoUrl: "https://github.com/nalamaditya/RESQ-X",
    },
  ],

  experience: [
    {
      period: "Dec 2026",
      role: "Launched Recallio — Multimodal RAG Chatbot",
      organization: "Personal AI Project · Live on Render",
      description:
        "Built and deployed a universal multimodal RAG chatbot powered by FastAPI, React, hybrid vector + BM25 search, and Gemini API.",
      bullets: [
        "Supports YouTube videos/playlists, PDFs, Office docs, images, web links, and voice input.",
        "Added KaTeX math rendering, RAG evaluation metrics, and responsive light/dark themes.",
      ],
    },
    {
      period: "2026",
      role: "Smart India Hackathon (SIH) 2026",
      organization: "National Hackathon — SIH26032 & SIH26043",
      description:
        "Competed and developed comprehensive web and mobile system architectures.",
      bullets: [
        "Designed mandi wait-time tracking, slot booking, crop quality verification, transport management, and NPCI Aadhaar bank-seeding alerts (SIH26032).",
        "Researched AI-driven challenge-matching platform architectures (SIH26043).",
      ],
    },
    {
      period: "2026",
      role: "PRISMTECH 2026 — 24-Hour Hackathon",
      organization: "KLH University",
      description:
        "Built and pitched a rapid prototype during an intensive 24-hour national-level hackathon.",
      bullets: [
        "Earned Certificate of Participation for end-to-end teamwork and delivery.",
      ],
    },
    {
      period: "2026",
      role: "DP World National Hackathon",
      organization: "National-Level Competition",
      description:
        "Collaborated on practical problem-solving and system design under national-level competition constraints.",
      bullets: [
        "Explored scalable engineering approaches and rapid prototyping.",
      ],
    },
    {
      period: "2026",
      role: "HackDevengers 1.0 — 8-Hour Online Hackathon",
      organization: "Devengers",
      description:
        "Designed and built a functional solution in an 8-hour sprint.",
      bullets: [
        "Awarded Certificate of Appreciation by Devengers.",
      ],
    },
    {
      period: "2026",
      role: "Gen AI / ML Workshop",
      organization: "IIT Hyderabad (IncuxAI)",
      description:
        "Attended hands-on sessions on generative AI, machine learning workflows, and modern AI applications.",
      bullets: [
        "Applied workshop concepts toward AI projects like Recallio, FlowSafe-AI, and StreetLens.",
      ],
    },
    {
      period: "2025 — Present",
      role: "DSA 30X Bootcamp & Competitive Programming",
      organization: "Syntax Error Academy · LeetCode · Codeforces",
      description:
        "Consistently sharpening algorithmic thinking and problem-solving skills.",
      bullets: [
        "Completed DSA 30X Bootcamp (Certificate of Completion, Syntax Error Academy).",
        "Active participant in algorithmic challenges on LeetCode and Codeforces.",
      ],
    },
  ],

  education: [
    {
      period: "2025 — 2029",
      role: "B.Tech in Computer Science and Engineering",
      organization: "CVR College of Engineering, Hyderabad",
      description:
        "Second Year, Section CSE-E. Focusing on Data Structures & Algorithms, OOP, DBMS, System Architecture, and AI-driven applications.",
      bullets: [
        "CGPA: 9.29 / 10",
        "Areas of interest: DSA, Competitive Programming, AI-Driven Applications.",
      ],
    },
    {
      period: "2023 — 2025",
      role: "Intermediate (Class XI–XII)",
      organization: "Nine Education, Kothapet",
      description:
        "Completed higher secondary education with strong academic performance.",
      bullets: [
        "Marks: 974 / 1000",
      ],
    },
    {
      period: "Till 2023",
      role: "Secondary School (up to Class X)",
      organization: "Bhashyam High School, Vanasthalipuram",
      description:
        "Graduated with a perfect score in Class X.",
      bullets: [
        "GPA: 10.0 / 10",
      ],
    },
  ],

  certifications: [
    {
      title: "Python Basics for Beginners — Certificate of Completion",
      issuer: "E-Box (Amphisoft) · CVR",
      date: "Mar – Jun 2026",
    },
    {
      title: "DSA 30X Bootcamp — Certificate of Completion",
      issuer: "Syntax Error Academy",
      date: "2026",
      file: "assets/certificates/dsa-30x-bootcamp.jpg",
    },
    {
      title: "PRISMTECH 2026 — 24-Hour National Level Hackathon",
      issuer: "KLH Aziznagar (IEEE SB & Photonics Society)",
      date: "Sep 19–20, 2026",
      file: "assets/certificates/prismtech-2026.jpg",
    },
    {
      title: "Ideathon 2K26 — Certificate of Participation",
      issuer: "CVR College of Engineering, IIC & AICTE",
      date: "Aug 31 – Sep 1, 2026",
      file: "assets/certificates/ideathon-2k26.jpg",
    },
    {
      title: "HackDavengers 1.0 — Certificate of Appreciation",
      issuer: "Devengers & Unstop (8HR Online Hackathon)",
      date: "Aug 2026",
      file: "assets/certificates/hackdavengers-1-0.jpg",
    },
    {
      title: "Gen AI / ML Workshop",
      issuer: "IIT Hyderabad (IncuxAI)",
      date: "2026",
    },
  ],

  testimonials: [
    {
      quote:
        "Reliable, detail-oriented, and great at turning vague ideas into polished products quickly.",
      author: "Peer Feedback",
      role: "Hackathon Teammate",
    },
    {
      quote:
        "Strong foundation in problem-solving and always eager to explore new AI tools and architectures.",
      author: "Collaborator",
      role: "CSE-E, CVR College of Engineering",
    },
  ],

  writing: [],

  contact: {
    subtitle:
      "Have a project, internship opportunity, or hackathon idea? Send me a message and I'll get back to you soon.",
  },
};
