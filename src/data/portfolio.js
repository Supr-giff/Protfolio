export const personalInfo = {
    name: "Supreem Thapa",
    profession: "Software Developer",
    description: "Learning by doing.",
    location: "Berlin, Germany",
    availability: "Open to opportunities."
};

export const skills = [
    {
        id: 1,
        name: "JavaScript",
        level: "Intermediate",
        since: 2025,
        isLearning: true
    },
    {
        id: 2,
        name: "HTML",
        level: "Intermediate",
        since: 2024,
        isLearning: false
    },
    {
        id: 3,
        name: "CSS",
        level: "Intermediate",
        since: 2024,
        isLearning: true
    },
    {
        id: 4,
        name: "React",
        level: "Intermediate",
        since: 2026,
        isLearning: true
    }
];

export const navigationItems = [
    { id: 0, label: "Home", path: "/" },
    { id: 1, label: "Projects", path: "/projects" },
    { id: 2, label: "Experience", path: "/experience" },
    { id: 3, label: "About", path: "/about" },
    { id: 4, label: "Contact", path: "/contact" },
];

export const socialLinks = [
    {
        id: 1,
        label: "GitHub",
        url: "https://github.com/Supr-giff"
    },
    {
        id: 2,
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/supreem-thapa-886163293/"
    },
    {
        id: 3,
        label: "JavaScript",
        url: "https://onecompiler.com/@456s5uypj"
    },
    {
        id: 4,
        label: "Email",
        url: "mailto:supreemthapa22@gmail.com"
    }
];

export const projects = [
    {
        id: 1,
        name: "Personal Portfolio",
        description: "A personal portfolio built with React.",
        technologies: ["JavaScript", "React", "CSS", "Vite"],
        status: "In Development",
        githubUrl: "https://github.com/Supr-giff/Protfolio",
        liveUrl: null

    },
    {
        id: 2,
        name: "Falco web site",
        description: "Since 2018 Falco is a football team based in Berlin with total of 4 team which includes 1 Frauen team.",
        technologies: ["JavaScript", "React", "CSS", "Vite", "NestJS", "node.js", "Database"],
        status: "In Development",
        githubUrl: "https://github.com/Supr-giff/falco-website",
        liveUrl: null
    },
    {
        id: 3,
        name: "Weather App",
        description: "An application for displaying weather information.",
        technologies: ["JavaScript", "React", "CSS", "Vite", "NestJS", "node.js"],
        status: null,
        githubUrl: null,
        liveUrl: null
    }
];

export const experiences = [
    {
        id: 1,
        company: "YunaCloud",
        role: "Software Developer",
        location: "Wildau, Germany",
        startDate: "December 2025",
        endDate: "July 2026",
        project: "Chatbot",
        responsibilities: [
            "Developed and maintained backend applications using NestJS and Node.js within an Nx workspace.",
            "Designed and implemented REST API services.",
            "Integrated PostgreSQL databases using Prisma ORM.",
            "Developed and refined chatbot conversation flows based on business requirements."
        ],
        technologies: [
            "NestJS",
            "Node.js",
            "REST APIs",
            "PostgreSQL",
            "Prisma ORM",
            "Nx"
        ]
    }
];

export const aboutMe = {
    description: "Computer Science student in Berlin with professional backend software development experience. Experienced in building backend applications, APIs, chatbot automation and Retrieval-Augmented Generation (RAG) systems.",
    careerGoal: "Seeking a software engineering internship to contribute to real-world software development while expanding my technical experience."
};

export const education = [
    {
        id: 1,
        degree: "BSc Computer Science",
        university: "SRH University of Applied Sciences",
        location: "Berlin, Germany",
        expectedGraduation: "September 2027"
    }
];

export const technicalSkills = [
    {
        id: 1,
        category: "Programming Languages",
        technologies: ["JavaScript", "TypeScript"]
    },
    {
        id: 2,
        category: "Frontend",
        technologies: ["React"]
    },
    {
        id: 3,
        category: "Backend",
        technologies: ["Node.js", "NestJS", "REST APIs", "GraphQL"]
    },
    {
        id: 4,
        category: "Databases",
        technologies: ["PostgreSQL", "TimescaleDB", "ChromaDB"]
    },
    {
        id: 5,
        category: "ORM",
        technologies: ["Prisma ORM"]
    },
    {
        id: 6,
        category: "Developer Tools",
        technologies: ["Git", "Docker", "Nx", "npm"]
    },
    {
        id: 7,
        category: "Artificial Intelligence",
        technologies: ["LLMs", "RAG", "Ollama"]
    }
];

export const languages = [
    {
        id: 1,
        name: "English",
        proficiency: "Professional working proficiency"
    },
    {
        id: 2,
        name: "German",
        proficiency: "Basic conversational proficiency"
    },
    {
        id: 3,
        name: "Nepali",
        proficiency: "Native"
    }
];
