/**
 * Centralized Portfolio Data for Khushi Pandey
 * Single source of truth for Skills, Experience, Education, Projects,
 * Earlier Academic Work, Highlights, and Certifications.
 */

const PORTFOLIO_DATA = {
    profile: {
        name: "Khushi Pandey",
        title: "Software Engineer | Full Stack Developer | AI & Automation Engineer",
        location: "Hyderabad, Telangana, India",
        email: "pandeykhushi1231@gmail.com",
        github: "https://github.com/pandey23khushi",
        linkedin: "https://www.linkedin.com/in/khushi-pandey-dev/",
        resumePath: "assets/resume/Khushi_Pandey_Resume.pdf?v=20261127",
        liveUrl: "https://khushipandey-portfolio.vercel.app/",
        typedRoles: [
            "Software Engineer",
            "Full Stack Developer",
            "AI & Automation Engineer",
            "Python Backend Developer"
        ]
    },

    aboutHighlights: [
        { icon: "fas fa-graduation-cap", label: "BCA Graduate" },
        { icon: "fas fa-award", label: "First Class with Distinction" },
        { icon: "fas fa-chart-line", label: "71.6% Academic Score" },
        { icon: "fas fa-layer-group", label: "Full Stack Development" },
        { icon: "fas fa-robot", label: "AI & Automation" },
        { icon: "fas fa-laptop-code", label: "Software Development Experience" }
    ],

    stats: [
        { value: "71.6%", label: "BCA Distinction", accent: "cyan" },
        { value: "6", label: "Featured Projects", accent: "purple" },
        { value: "12", label: "Verified Credentials", accent: "cyan" },
        { value: "2", label: "Industry Roles", accent: "purple" }
    ],

    professionalHighlights: [
        {
            icon: "fas fa-award",
            title: "BCA First Class with Distinction – 71.6%",
            description: "Graduated from CIMAGE Group of Institutions, Patna (April 2023 – April 2026) with strong foundations in software engineering and databases."
        },
        {
            icon: "fas fa-globe",
            title: "Developed and Deployed StayRoot",
            description: "Built and deployed a production full-stack farmhouse and villa booking platform (stayroot.in) with Flask, MySQL, Nginx, Gunicorn, and HTTPS."
        },
        {
            icon: "fas fa-wand-magic-sparkles",
            title: "Built AI-Powered Lead Generation Automation",
            description: "Engineered automated company research and lead qualification workflows integrating n8n, Groq API, Tavily Search, SERP API, and Google Sheets."
        },
        {
            icon: "fas fa-code-branch",
            title: "Practical Experience in Full-Stack Development",
            description: "Hands-on delivery across frontend interfaces, Python/Flask backends, PHP web systems, and responsive user experiences."
        },
        {
            icon: "fas fa-database",
            title: "Backend Systems & Database Integration",
            description: "Designed relational schemas, REST APIs, CRUD operations, and data validation workflows backed by MySQL and tested with Postman."
        },
        {
            icon: "fas fa-briefcase",
            title: "Professional Software Development Experience",
            description: "Contributing to software engineering, debugging, testing, and AI-assisted process automation in real production environments."
        }
    ],

    skillCategories: [
        {
            id: "languages",
            title: "Programming Languages",
            icon: "fas fa-terminal",
            skills: [
                { name: "Python", level: "practical" },
                { name: "JavaScript", level: "practical" },
                { name: "PHP", level: "practical" },
                { name: "SQL", level: "practical" }
            ]
        },
        {
            id: "backend",
            title: "Backend Development",
            icon: "fas fa-server",
            skills: [
                { name: "Flask", level: "practical" },
                { name: "FastAPI", level: "practical" },
                { name: "REST APIs", level: "practical" },
                { name: "API Integration", level: "practical" },
                { name: "JSON", level: "practical" },
                { name: "CRUD Operations", level: "practical" },
                { name: "Backend Development", level: "practical" }
            ]
        },
        {
            id: "database",
            title: "Database Management",
            icon: "fas fa-database",
            skills: [
                { name: "MySQL", level: "practical" },
                { name: "PostgreSQL", level: "learning", note: "Currently Learning (Training 85%)" },
                { name: "SQL", level: "practical" },
                { name: "Database Design", level: "practical" },
                { name: "Database Management", level: "practical" },
                { name: "Data Validation", level: "practical" }
            ]
        },
        {
            id: "frontend",
            title: "Frontend Development",
            icon: "fas fa-laptop-code",
            skills: [
                { name: "HTML5", level: "practical" },
                { name: "CSS3", level: "practical" },
                { name: "JavaScript", level: "practical" },
                { name: "Responsive Web Design", level: "practical" }
            ]
        },
        {
            id: "ai-automation",
            title: "AI & Automation",
            icon: "fas fa-brain",
            skills: [
                { name: "Generative AI", level: "practical" },
                { name: "GPT-based Applications", level: "practical" },
                { name: "AI Agents", level: "practical" },
                { name: "n8n Workflow Automation", level: "practical" },
                { name: "AI Calling Agents", level: "practical" },
                { name: "API-based Automation", level: "practical" },
                { name: "VAPI", level: "practical" },
                { name: "Twilio", level: "practical" },
                { name: "Groq API", level: "practical" },
                { name: "Tavily Search API", level: "practical" },
                { name: "SERP API", level: "practical" }
            ]
        },
        {
            id: "cloud-devops",
            title: "Cloud & DevOps",
            icon: "fas fa-cloud",
            skills: [
                { name: "AWS EC2", level: "fundamentals" },
                { name: "AWS S3", level: "fundamentals" },
                { name: "Docker Fundamentals", level: "fundamentals" },
                { name: "Linux", level: "practical" },
                { name: "Nginx", level: "practical" },
                { name: "Gunicorn", level: "practical" },
                { name: "CI/CD Concepts", level: "fundamentals" },
                { name: "Deployment & Hosting", level: "practical" },
                { name: "DevOps Fundamentals", level: "fundamentals" }
            ]
        },
        {
            id: "networking",
            title: "Networking & IT Fundamentals",
            icon: "fas fa-network-wired",
            note: "Foundational & workshop knowledge (not official CompTIA certification)",
            skills: [
                { name: "Computer Networking", level: "fundamentals" },
                { name: "Network Troubleshooting", level: "fundamentals" },
                { name: "TCP/IP Fundamentals", level: "fundamentals" },
                { name: "DNS", level: "fundamentals" },
                { name: "HTTP / HTTPS", level: "fundamentals" },
                { name: "Network Security Fundamentals", level: "fundamentals" },
                { name: "CompTIA A+ & Network+ Fundamentals", level: "fundamentals", note: "Workshop Fundamentals" }
            ]
        },
        {
            id: "tools",
            title: "Tools & Platforms",
            icon: "fas fa-tools",
            skills: [
                { name: "Git", level: "practical" },
                { name: "GitHub", level: "practical" },
                { name: "Postman", level: "practical" },
                { name: "VS Code", level: "practical" },
                { name: "Git Bash", level: "practical" },
                { name: "XAMPP", level: "practical" }
            ]
        }
    ],

    experience: [
        {
            role: "Junior Software Engineer",
            company: "Spacion Business Centre Pvt. Ltd.",
            location: "Hyderabad, India",
            duration: "June 2026 – Present",
            current: true,
            responsibilities: [
                "Supporting software development and application maintenance.",
                "Assisting with debugging, testing, and resolving application issues.",
                "Working on application development and process automation.",
                "Contributing to improved application workflows and functionality.",
                "Working with AI-powered tools and automation techniques."
            ]
        },
        {
            role: "Full Stack Developer Intern",
            company: "Sikati Enterprises",
            location: "Ara, Bihar",
            duration: "April 2025 – September 2025",
            current: false,
            responsibilities: [
                "Developed database-driven web applications.",
                "Worked with Python, MySQL, HTML, CSS, and JavaScript.",
                "Implemented CRUD operations and database integration.",
                "Tested application features and resolved technical issues.",
                "Supported backend development and application improvements."
            ]
        }
    ],

    education: [
        {
            degree: "Bachelor of Computer Applications (BCA)",
            institution: "CIMAGE Group of Institutions, Patna",
            duration: "April 2023 – April 2026",
            status: "COMPLETED",
            achievement: "First Class with Distinction – 71.6%",
            icon: "fas fa-university",
            description: "Completed undergraduate degree in Computer Applications with First Class with Distinction (71.6%), building strong foundations in Python, full-stack web development, database systems, networking, and AI automation."
        },
        {
            degree: "Intermediate (12th)",
            institution: "Jyoti Kunwar Balika Inter College, Patna",
            duration: "2020 – 2022",
            status: "COMPLETED",
            achievement: "Science Stream (PCM)",
            icon: "fas fa-school",
            description: "Completed Senior Secondary (12th) education in the Science stream, strengthening analytical thinking, quantitative reasoning, and problem-solving skills."
        },
        {
            degree: "Matriculation (10th)",
            institution: "D.K. Carmel Residential High School, Bhojpur",
            duration: "2019 – 2020",
            status: "COMPLETED",
            achievement: "Secondary Education",
            icon: "fas fa-book-reader",
            description: "Built a strong academic foundation and developed an early interest in computers, logic, and technology."
        }
    ],

    projects: [
        {
            id: "stayroot",
            number: "01",
            title: "StayRoot – Farm Booking Platform",
            category: "Full Stack Web Development",
            filterKey: "fullstack",
            themeClass: "stayroot-theme",
            icon: "fas fa-house-chimney",
            status: "Live",
            technologies: [
                "Python",
                "Flask",
                "MySQL",
                "SQLAlchemy",
                "REST APIs",
                "HTML",
                "CSS",
                "JavaScript",
                "Nginx",
                "Gunicorn",
                "Linux"
            ],
            description: "Developed and deployed a full-stack farmhouse and villa booking platform.",
            features: [
                "User authentication and role-based workflows",
                "Property and farmhouse booking with booking management",
                "Reviews and approval workflows",
                "REST API integration with MySQL database management",
                "Production deployment on Linux using Nginx, Gunicorn, and HTTPS"
            ],
            liveUrl: "https://stayroot.in/",
            githubUrl: null
        },
        {
            id: "ai-lead-agent",
            number: "02",
            title: "AI Lead Generation Agent",
            category: "AI & Automation",
            filterKey: "ai",
            themeClass: "ai-theme",
            icon: "fas fa-robot",
            status: "Completed",
            technologies: [
                "n8n",
                "Groq API",
                "Tavily Search API",
                "SERP API",
                "Google Sheets"
            ],
            description: "Developed an AI-powered lead generation and data enrichment automation system organizing 50+ qualified leads.",
            features: [
                "Automated company research and data collection",
                "Lead discovery and AI-powered qualification",
                "AI-powered information processing via Groq API",
                "Google Sheets integration for structured lead management"
            ],
            liveUrl: null,
            githubUrl: null
        },
        {
            id: "quantum-leaf",
            number: "03",
            title: "Quantum Leaf Global School Website",
            category: "Web Development",
            filterKey: "web",
            themeClass: "school-theme",
            icon: "fas fa-graduation-cap",
            status: "Completed",
            technologies: [
                "Responsive Web Design",
                "Frontend UI",
                "Navigation Architecture"
            ],
            description: "Designed and developed a responsive school website with professional navigation and user-friendly interfaces.",
            features: [
                "Responsive layout adaptable across desktop, tablet, and mobile",
                "Structured institutional navigation for parents and students",
                "Clean, accessible, user-friendly interface"
            ],
            liveUrl: null,
            githubUrl: null
        },
        {
            id: "automation-workflows",
            number: "04",
            title: "Automation Workflows",
            category: "Workflow Automation",
            filterKey: "ai",
            themeClass: "workflow-theme",
            icon: "fas fa-project-diagram",
            status: "Completed",
            technologies: [
                "n8n",
                "REST APIs",
                "Google Sheets",
                "JSON",
                "Third-party Integrations"
            ],
            description: "Developed automated workflows connecting different applications and APIs to reduce repetitive manual tasks and streamline information transfer.",
            features: [
                "Multi-application API orchestration using n8n",
                "JSON payload handling and data transformation",
                "Automated synchronization with Google Sheets and external services",
                "Eliminated repetitive manual data-transfer tasks"
            ],
            liveUrl: null,
            githubUrl: null
        },
        {
            id: "spacion-crm",
            number: "05",
            title: "Spacion CRM – Lead & Site Visit Management",
            category: "Business Software / CRM",
            filterKey: "business",
            themeClass: "crm-theme",
            icon: "fas fa-building-user",
            status: "Production Contribution",
            technologies: [
                "CRM Workflows",
                "Lead & Visit Tracking",
                "Database Operations",
                "Web Application"
            ],
            description: "A CRM and business management solution designed to support coworking-space operations and client management.",
            features: [
                "Lead Management and Site Visit Tracking",
                "Client Management and Occupancy Tracking",
                "User Management and Admin Management",
                "Business operations workflow support"
            ],
            liveUrl: null,
            githubUrl: null
        },
        {
            id: "workpoint-saas",
            number: "06",
            title: "WorkPoint – Coworking Space Management Platform",
            category: "SaaS Product Development",
            filterKey: "business",
            themeClass: "saas-theme",
            icon: "fas fa-cubes",
            status: "IN PROGRESS",
            inProgress: true,
            technologies: [
                "SaaS Architecture",
                "Multi-Department Workflows",
                "Workspace Operations"
            ],
            description: "A planned SaaS-based coworking-space management platform designed to streamline workspace operations, centralized administration, client management, departments, users, and customizable business workflows.",
            features: [
                "Planned centralized workspace administration",
                "Client, department, and user management architecture",
                "Customizable business workflow design (In Progress)"
            ],
            liveUrl: null,
            githubUrl: null
        }
    ],

    earlierProjects: [
        {
            title: "AI Calling Agent (CIMI)",
            category: "Voice AI Automation",
            stack: ["VAPI", "Twilio", "GPT", "n8n"],
            summary: "Automated inbound and outbound AI voice-calling workflow tested across 20+ calls with outcome review and prompt/flow refinement."
        },
        {
            title: "Airline Management System",
            category: "Academic Full Stack Project",
            stack: ["Python", "MySQL", "HTML", "CSS", "JavaScript"],
            summary: "Flight booking and passenger management web application featuring CRUD operations, role-based authentication, input validation, and responsive interfaces."
        },
        {
            title: "Online Voting System",
            category: "Academic Web Security Project",
            stack: ["PHP", "MySQL", "HTML", "JavaScript"],
            summary: "Secure web-based voting system implementing user authentication, vote validation, result calculation, and data integrity controls."
        }
    ],

    certifications: [
        {
            id: "01",
            title: "Python Programming",
            issuer: "CIMAGE Group of Institutions",
            date: "2024",
            category: "Programming",
            type: "Certification",
            badge: "Grade A",
            icon: "fab fa-python",
            description: "Completed Python Programming certification with Grade A at CIMAGE Group of Institutions."
        },
        {
            id: "02",
            title: "CompTIA A+ & N+ Workshop",
            issuer: "CIMAGE Group of Institutions",
            date: "17 February 2024",
            category: "IT Fundamentals & Networking",
            type: "Workshop Participation",
            badge: "Workshop Only",
            icon: "fas fa-network-wired",
            description: "Participated in the CompTIA A+ & Network+ fundamentals workshop. Note: This is a workshop participation certificate, not an official CompTIA certification."
        },
        {
            id: "03",
            title: "Robotics & IoT Workshop",
            issuer: "CIMAGE Group of Institutions",
            date: "12 April 2025",
            category: "Robotics & IoT",
            type: "Workshop Participation",
            icon: "fas fa-microchip",
            description: "Participated in hands-on Robotics and Internet of Things (IoT) workshop exploring hardware-software integration."
        },
        {
            id: "04",
            title: "Machine Learning & Artificial Intelligence Workshop",
            issuer: "CIMAGE Group of Institutions",
            date: "28 April 2025",
            category: "Artificial Intelligence",
            type: "Workshop Participation",
            icon: "fas fa-brain",
            description: "Participated in a focused workshop on Machine Learning and Artificial Intelligence concepts and applications."
        },
        {
            id: "05",
            title: "Agentic AI Workshop with Live Project",
            issuer: "CIMAGE Group of Institutions",
            date: "21 May 2025",
            category: "Artificial Intelligence",
            type: "Workshop Participation",
            icon: "fas fa-robot",
            description: "Participated in an Agentic AI workshop with a live project focused on building AI agents."
        },
        {
            id: "06",
            title: "Cybersecurity Fundamentals",
            issuer: "IBM SkillsBuild",
            date: "21 October 2025",
            category: "Cybersecurity",
            type: "Professional Learning Certificate",
            icon: "fas fa-shield-halved",
            description: "Earned the Cybersecurity Fundamentals professional learning credential from IBM SkillsBuild covering security principles and threat awareness."
        },
        {
            id: "07",
            title: "Agentic AI Demonstration – Career Mahakumbh 2.0",
            issuer: "CIMAGE Group of Institutions",
            date: "13 November 2025",
            category: "Artificial Intelligence",
            type: "Recognition / Participation",
            icon: "fas fa-trophy",
            description: "Recognized for presenting an insightful live demonstration of Agentic AI during Career Mahakumbh 2.0."
        },
        {
            id: "08",
            title: "RDBMS PostgreSQL Training",
            issuer: "SWAYAM Plus, EduPyramids, SINE, IIT Bombay",
            date: "8 April 2026",
            category: "Database Management",
            type: "Training Completion Certificate",
            badge: "Score: 85%",
            icon: "fas fa-database",
            description: "Completed RDBMS PostgreSQL Training through SWAYAM Plus, EduPyramids, SINE, IIT Bombay with a verified score of 85%."
        },
        {
            id: "09",
            title: "Full Stack Development Internship Program",
            issuer: "Edureka at Veranda Enterprise",
            date: "Demo Session",
            category: "Full Stack Development",
            type: "Certificate of Attendance",
            badge: "Attendance",
            icon: "fas fa-laptop-code",
            description: "Attended the Full Stack Development Internship Program demo session organized by Edureka at Veranda Enterprise (Certificate of Attendance)."
        },
        {
            id: "10",
            title: "DevOps Workshop",
            issuer: "CIMAGE Group of Institutions",
            date: "2025",
            category: "DevOps & Cloud",
            type: "6-Day Workshop",
            icon: "fas fa-gears",
            description: "Completed a 6-day hands-on DevOps workshop covering deployment concepts, version control, and workflow fundamentals."
        },
        {
            id: "11",
            title: "Docker Training",
            issuer: "SWAYAM Plus, EduPyramids, SINE, IIT Bombay",
            date: "2026",
            category: "DevOps & Cloud",
            type: "Training",
            badge: "Score: 94%",
            icon: "fab fa-docker",
            description: "Completed Docker Training via SWAYAM Plus, EduPyramids, SINE, IIT Bombay covering containerization fundamentals."
        },
        {
            id: "12",
            title: "JavaScript",
            issuer: "Spoken Tutorial, IIT Bombay",
            date: "Completed",
            category: "Programming",
            type: "Certification / Training",
            icon: "fab fa-js",
            description: "Completed JavaScript programming training and assessment through Spoken Tutorial, IIT Bombay."
        }
    ]
};
