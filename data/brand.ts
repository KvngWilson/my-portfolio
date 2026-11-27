export const brand = {
  name: "Wilson Ezebuiro",
  title: "Software Developer | Full-Stack & Backend Engineering",
  description:
    "Explore Wilson Ezebuiro’s software development portfolio, covering enterprise applications, REST APIs, financial systems, application security, Linux, Docker and cloud-native technologies.",
  github: "https://github.com/KvngWilson",
  linkedin: "https://www.linkedin.com/in/ezebuiro-wilson-150467137/",
  competencies: [
    {
      title: "Software Development",
      description:
        "Maintainable web applications, object-oriented design and automated testing.",
      skills: ["Java", "C/C++", "Python", "TypeScript", "React", "Next.js"],
    },
    {
      title: "Backend & Data Engineering",
      description:
        "REST APIs, business logic, data modeling and transactional integrity.",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "SQL"],
    },
    {
      title: "Cloud & DevOps",
      description:
        "Containerized applications and ongoing development in infrastructure automation.",
      skills: [
        "Linux",
        "Docker",
        "Docker Compose",
        "NGINX",
        "Kubernetes",
        "GitHub Actions",
      ],
    },
    {
      title: "Application Security & Systems",
      description:
        "Secure development, access control and systems-level problem solving.",
      skills: [
        "IAM",
        "RBAC",
        "Authentication",
        "Networking",
        "Data Structures",
        "Algorithms",
      ],
    },
  ],
  projects: [
    {
      name: "FinOps Enterprise",
      category: "Financial technology",
      description:
        "Enterprise financial transaction management project exploring atomic transfers, idempotency, concurrency control and financial workflows.",
      skills: ["Next.js", "TypeScript", "Express", "MongoDB", "Docker"],
      url: "https://github.com/KvngWilson/finops-enterprise",
    },
    {
      name: "Northstar Insurance",
      category: "Secure enterprise applications",
      description:
        "Insurance management project exploring authentication, role-based access control and secure business workflows.",
      skills: ["Node.js", "REST APIs", "RBAC", "Application Security"],
      url: "https://github.com/KvngWilson/northstar-insurance",
    },
    {
      name: "Order Book & Matching Engine",
      category: "Systems programming",
      description:
        "Financial market simulation exploring bid-ask matching, order book management and object-oriented system design.",
      skills: ["C++", "Algorithms", "Data Structures", "FinTech"],
      url: "https://github.com/KvngWilson/Matching-Algorithm",
    },
    {
      name: "Network Detection System",
      category: "Network security",
      description:
        "Python project exploring computer networking and network detection concepts.",
      skills: ["Python", "Networking", "Cybersecurity"],
      url: "https://github.com/KvngWilson/network_detection_system",
    },
  ],
};

export type Project = (typeof brand.projects)[number];
