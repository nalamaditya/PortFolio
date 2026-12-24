/**
 * Single source of truth for your entire portfolio.
 * Replace the sample values below with your real details anytime!
 */
window.portfolioData = {
  profile: {
    initials: "YN",
    name: "Your Name",
    greeting: "Hi, my name is",
    role: "Full-Stack Developer & Designer",
    tagline:
      "I build fast, accessible, and user-focused digital products from idea to production.",
    availability: "Open to opportunities",
    statusCaption: "Available for Freelance / Full-time",
    location: "City, Country",
    email: "you@example.com",
    phone: "+00 12345 67890",
    resumeUrl: "#",
    avatarImage: "", // Optional: path or URL to your headshot (e.g., "assets/photo.jpg")
  },

  socials: [
    { label: "GitHub", url: "https://github.com/yourusername" },
    { label: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
    { label: "X / Twitter", url: "https://x.com/yourusername" },
    { label: "Email", url: "mailto:you@example.com" },
  ],

  about: {
    paragraphs: [
      "I'm a passionate developer who loves turning complex problems into clean, intuitive web applications. With a strong foundation in both frontend and backend engineering, I focus on performance, maintainability, and thoughtful user experiences.",
      "This is a sample bio paragraph. When you share your background, interests, and goals, I'll replace all of this with your real story.",
    ],
    quickFacts: [
      { label: "Location", value: "City, Country" },
      { label: "Experience", value: "3+ Years" },
      { label: "Focus", value: "Web & Product Engineering" },
      { label: "Languages", value: "English" },
    ],
    stats: [
      { value: "15+", label: "Projects Completed" },
      { value: "3+", label: "Years Experience" },
      { value: "10+", label: "Happy Clients / Teams" },
      { value: "99%", label: "On-Time Delivery" },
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
      title: "Project Alpha — Task & Workflow App",
      category: "Web App",
      gradient: "linear-gradient(135deg, #4e6ef2, #7c5cff)",
      shortDescription:
        "A collaborative workspace for teams to plan sprints, track tasks, and visualize progress in real time.",
      highlights: [
        "Real-time updates with WebSockets",
        "Role-based access control and workspaces",
        "Responsive drag-and-drop Kanban board",
      ],
      tags: ["React", "Node.js", "PostgreSQL", "WebSockets"],
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      title: "Project Beta — AI Notes Assistant",
      category: "AI / ML",
      gradient: "linear-gradient(135deg, #0ea5e9, #2563eb)",
      shortDescription:
        "Smart note-taking tool that summarizes long documents, extracts action items, and enables semantic search.",
      highlights: [
        "Vector-powered semantic search across notes",
        "One-click executive summaries",
        "Clean markdown editor with keyboard shortcuts",
      ],
      tags: ["Python", "FastAPI", "Next.js", "Vector DB"],
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      title: "Project Gamma — E-Commerce Storefront",
      category: "Full-Stack",
      gradient: "linear-gradient(135deg, #10b981, #0d9488)",
      shortDescription:
        "High-performance online store with product filtering, cart persistence, checkout flow, and admin dashboard.",
      highlights: [
        "Server-side rendering for fast SEO performance",
        "Inventory and order management dashboard",
        "Mobile-first responsive shopping experience",
      ],
      tags: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      title: "Project Delta — Personal Finance Tracker",
      category: "Web App",
      gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
      shortDescription:
        "Track expenses, monthly budgets, and savings goals with clear visual breakdowns and CSV export.",
      highlights: [
        "Interactive spending charts by category",
        "Recurring transaction reminders",
        "Local-first privacy mode",
      ],
      tags: ["JavaScript", "HTML/CSS", "Chart.js"],
      liveUrl: "#",
      repoUrl: "#",
    },
  ],

  experience: [
    {
      period: "2024 — Present",
      role: "Senior Software Engineer",
      organization: "Sample Tech Company",
      description:
        "Leading frontend architecture and delivering full-stack features for high-traffic web applications.",
      bullets: [
        "Improved core page load speed by 40% through code splitting and caching.",
        "Mentored junior developers and established component library standards.",
      ],
    },
    {
      period: "2022 — 2024",
      role: "Software Developer",
      organization: "Sample Studio / Startup",
      description:
        "Built customer-facing web apps, REST APIs, and automated testing pipelines in a fast-paced team.",
      bullets: [
        "Shipped 8+ production features from design mockup to deployment.",
        "Integrated third-party analytics and payment providers.",
      ],
    },
  ],

  education: [
    {
      period: "2018 — 2022",
      role: "B.Tech / B.Sc. in Computer Science",
      organization: "Sample University",
      description:
        "Focused on software engineering, data structures, databases, and web technologies.",
      bullets: [
        "GPA: 8.8 / 10 (replace with yours)",
        "Led the university coding club / hackathon team.",
      ],
    },
  ],

  certifications: [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2025",
    },
    {
      title: "Full-Stack Web Development Certificate",
      issuer: "Sample Platform",
      date: "2024",
    },
    {
      title: "Hackathon Winner — Best UI/UX",
      issuer: "Sample Annual Hackathon",
      date: "2023",
    },
  ],

  testimonials: [
    {
      quote:
        "Reliable, detail-oriented, and great at turning vague ideas into polished products quickly.",
      author: "Alex Morgan",
      role: "Product Manager, Sample Co.",
    },
    {
      quote:
        "One of the most thoughtful developers I've worked with — strong both technically and in communication.",
      author: "Samira Patel",
      role: "Engineering Lead, Sample Studio",
    },
  ],

  writing: [
    {
      title: "Building Fast, Maintainable Web Apps Without Over-Engineering",
      date: "Oct 2026",
      readTime: "5 min read",
      summary:
        "Lessons learned on keeping frontend architecture simple, accessible, and easy for teams to evolve.",
      url: "#",
    },
    {
      title: "A Practical Guide to Clean Component Design",
      date: "Jul 2026",
      readTime: "4 min read",
      summary:
        "How to structure reusable UI components so they stay flexible without becoming bloated.",
      url: "#",
    },
  ],

  contact: {
    subtitle:
      "Have a project, role, or idea in mind? Send me a message and I'll get back to you soon.",
  },
};
