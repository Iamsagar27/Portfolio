/**
 * ==========================================================
 * PORTFOLIO CONFIGURATION
 * Single Source of Truth
 * Author: Sagar Gawade
 * ==========================================================
 */

const portfolio = {

    /* ======================================================
       SEO
    ====================================================== */

    seo: {

        title:
            "Sagar Gawade | Frontend Engineer | UI/UX Designer",

        description:
            "Frontend Engineer with 4+ years of experience building enterprise Angular applications. Passionate about UI/UX design and AI-powered web applications.",

        keywords: [

            "Frontend Engineer",

            "Angular Developer",

            "UI/UX Designer",

            "TypeScript",

            "Generative AI",

            "Portfolio"

        ]

    },

    /* ======================================================
       THEME
    ====================================================== */

    theme: {

        primaryColor: "#3B82F6",

        secondaryColor: "#60A5FA",

        background: "#0F172A",

        surface: "#1E293B",

        text: "#F8FAFC",

        mutedText: "#94A3B8"

    },

    /* ======================================================
       NAVIGATION
    ====================================================== */

    navigation: [

        {
            label: "Home",
            href: "#hero"
        },

        {
            label: "About",
            href: "#about"
        },

        {
            label: "Skills",
            href: "#skills"
        },

        {
            label: "Experience",
            href: "#experience"
        },

        {
            label: "Projects",
            href: "#projects"
        },

        {
            label: "Contact",
            href: "#contact"
        }

    ],

    /* ======================================================
       PERSONAL
    ====================================================== */

    personal: {

        firstName:
            "Sagar",

        lastName:
            "Gawade",

        fullName:
            "Sagar Gawade",

        greeting:
            "Hello, I'm",

        location:
            "Pune, Maharashtra, India",

        profileImage:
            "assets/profile/profile.jpg",

        resume:
            "assets/Sagar-Gawade-Resume.pdf"

    },

    /* ======================================================
       SOCIAL
    ====================================================== */

    social: {

        github:
            "https://github.com/Iamsagar27",

        linkedin:
            "https://www.linkedin.com/in/sagar-gawade-450743200",

        email:
            "mailto:sagartg4040@gmail.com",

        instagram:
            "",

        twitter:
            "",

        behance:
            "https://www.behance.net/sagargawade3",

        dribbble:
            ""

    },

    /* ======================================================
       HERO
    ====================================================== */

hero: {

    badge: "🟢 Available for Frontend Engineering Opportunities",

    titles: [

        "Frontend Engineer",

        "Angular Specialist",

        "UI/UX Designer",

        "Building AI-powered Applications",

        "Performance Focused Frontend Developer"

    ],

    heading:
        "Building Scalable Enterprise Web Applications",

    description: "Frontend Engineer with 4+ years of experience building enterprise Angular applications. Passionate about crafting intuitive user experiences through UI/UX design and expanding into AI-powered application development through hands-on projects.",

    highlights: [
        "4+ Years Industry Experience",

        "Enterprise Development",

        "UI/UX Design",

        "AI-powered Projects",

        "REST API Integration"

    ],




    statistics: [

        {

            number: "4+",

            label: "Years Experience"

        },

        {

            number: "20+",

            label: "Enterprise Modules"

        },

        {

            number: "12+",

            label: "Technologies"

        },

        {

            number: "100%",

            label: "Responsive Design"

        }

    ]

},

        /* ======================================================
       ABOUT
    ====================================================== */

    about: {

        title:
            "Frontend Engineer & UI/UX Designer",

        subtitle:
            "Building scalable enterprise applications, intuitive user experiences, and AI-powered solutions through continuous learning.",

        paragraphs: [

            "I am a Frontend Engineer with 4+ years of experience building enterprise web applications using Angular, TypeScript, JavaScript, HTML5 and CSS3. I specialize in developing scalable, maintainable and high-performance applications that deliver exceptional user experiences.",

            "Beyond frontend engineering, I have a strong passion for UI/UX design. Using Figma, I create intuitive interfaces, user flows and interactive prototypes that transform complex ideas into user-centered digital experiences.",

            "I continuously expand my technical expertise by exploring modern AI technologies and building AI-powered applications through personal projects, hands-on experimentation and continuous learning. While my professional experience is centered on frontend engineering, I actively apply AI to solve real-world problems and enhance user experiences."

        ],

        technologies: [

            "Angular",
            "TypeScript",
            "RxJS",
            "C#",
            "Node.js",
            "Figma",
            "UI/UX Design",
            "Generative AI"

        ],

        cards: [

            {

                icon: "fa-solid fa-briefcase",

                title: "Professional Snapshot",

                items: [

                    "4+ Years Professional Experience",

                    "Enterprise Web Applications",

                    "UI/UX Design Projects"

                ]

            },

            {

                icon: "fa-solid fa-graduation-cap",

                title: "Education",

                items: [

                    "Master of Science (Computer Science)",

                    "UI/UX Design Bootcamp (upGrad)"

                ]

            }

        ],

    },

    /* ======================================================
       EXPERIENCE
    ====================================================== */

    experience: [

        {

            company:
                "Wyse Biometrics Systems Pvt. Ltd.",

             duration: 
                "July 2021 – Present",

            role:
                "Software Developer",

            description:
                "Developing enterprise web applications using Angular while modernizing legacy systems and delivering responsive, scalable solutions for enterprise clients.",

            achievements: [

                "Migrated legacy PHP applications to Angular.",

                "Developed reusable Angular components.",

                "Integrated REST APIs with backend services.",

                "Improved application performance and maintainability."

            ],

            technologies: [

                "Angular",

                "TypeScript",

                "HTML",

                "CSS",

                "REST API"

            ]

        }

    ],

    /* ======================================================
       EDUCATION
    ====================================================== */

    education: [

        {

            degree:
                "Master of Science (Computer Science)",

            specialization:
                "Computer Science",

            institute:
                "University",

            year:
                "Completed"

        },

        {

            degree:
                "UI/UX Design Bootcamp (upGrad)",

            specialization:
                "User Experience & Interface Design",

            institute:
                "upGrad",

            year:
                "2024"

        }

    ],

    /* ======================================================
       CERTIFICATIONS
    ====================================================== */

    certifications: [

        {

            title:
                "UI/UX Design Bootcamp",

            organization:
                "upGrad"

        }

    ],

        /* ======================================================
       SKILLS
    ====================================================== */

    skills: {

        frontend: [

            {
                icon: "fab fa-angular",
                name: "Angular",
                level: 95,
                description: "Enterprise SPA Development"
            },

            {
                icon: "fa-solid fa-code",
                name: "TypeScript",
                level: 92,
                description: "Strongly Typed JavaScript"
            },

            {
                icon: "fab fa-js",
                name: "JavaScript",
                level: 90,
                description: "Modern ES6+ Development"
            },

            {
                icon: "fab fa-html5",
                name: "HTML5",
                level: 95,
                description: "Semantic & Accessible Markup"
            },

            {
                icon: "fab fa-css3-alt",
                name: "CSS3",
                level: 92,
                description: "Responsive UI & Animations"
            },

            {
                icon: "fa-solid fa-repeat",
                name: "RxJS",
                level: 85,
                description: "Reactive Programming"
            },

            {
                icon: "fa-solid fa-diagram-project",
                name: "NgRx",
                level: 80,
                description: "State Management"
            },

            {
                icon: "fa-solid fa-layer-group",
                name: "Angular Material",
                level: 90,
                description: "Material UI Components"
            },

            {
                icon: "fa-solid fa-table-cells",
                name: "PrimeNG",
                level: 88,
                description: "Enterprise UI Components"
            }

        ],

        backend: [

            {
                icon: "fa-solid fa-code",
                name: "C#",
                level: 80,
                description: ".NET API Development"
            },

            {
                icon: "fab fa-node-js",
                name: "Node.js",
                level: 75,
                description: "REST API Development"
            },

            {
                icon: "fab fa-git-alt",
                name: "Git",
                level: 90,
                description: "Version Control"
            },

            {
                icon: "fab fa-github",
                name: "GitHub",
                level: 90,
                description: "Source Code Management"
            },

            {
                icon: "fa-solid fa-code",
                name: "VS Code",
                level: 95,
                description: "Primary Development IDE"
            },

            {
                icon: "fa-solid fa-paper-plane",
                name: "Postman",
                level: 85,
                description: "API Testing"
            },

            {
                icon: "fa-brands fa-microsoft",
                name: "Azure",
                level: 70,
                description: "Cloud Platform"
            }

        ],

        design: [

            {
                icon: "fab fa-figma",
                name: "Figma",
                level: 90,
                description: "UI Design & Prototyping"
            },

            {
                icon: "fa-solid fa-users",
                name: "User Research",
                level: 85,
                description: "Research & User Insights"
            },

            {
                icon: "fa-solid fa-sitemap",
                name: "Information Architecture",
                level: 85,
                description: "User Flows & Content Structure"
            },

            {
                icon: "fa-solid fa-object-group",
                name: "Wireframing",
                level: 90,
                description: "Low & High Fidelity Wireframes"
            },

            {
                icon: "fa-solid fa-mobile-screen",
                name: "Prototyping",
                level: 90,
                description: "Interactive Prototypes"
            },

            {
                icon: "fa-solid fa-globe",
                name: "Webflow",
                level: 75,
                description: "No-Code Website Builder"
            }

        ],

        ai: [

            {
                icon: "fa-solid fa-robot",
                name: "Generative AI",
                level: 75,
                description: "Built AI-powered portfolio projects"
            },

            {
                icon: "fa-solid fa-comments",
                name: "Prompt Engineering",
                level: 80,
                description: "Designing effective LLM prompts"
            },

            {
                icon: "fa-solid fa-link",
                name: "LangChain",
                level: 70,
                description: "Building LLM workflows"
            },

            {
                icon: "fa-solid fa-database",
                name: "Vector Databases",
                level: 68,
                description: "Embeddings & Semantic Search"
            },

            {
                icon: "fa-solid fa-brain",
                name: "Machine Learning",
                level: 70,
                description: "Academic projects & experimentation"
            }

        ],

    },

    /* ======================================================
       PROJECTS
    ====================================================== */

    projects: {

        items: {

            "vms-prime": {

            id: "vms-prime",

            title: "VMS Prime",

            subtitle: "Enterprise Visitor Management System",

            category: "Enterprise Application",

            type: "Frontend Engineering",

            status: "Completed",

            featured: true,

            overview:
                "Migrated the legacy SmartVMS platform from PHP to Angular and C#, delivering a modern enterprise Visitor Management System. Developed responsive web interfaces, implemented Progressive Web App (PWA) capabilities, and built the Meeting Room Management module based on Figma designs. Improved usability, scalability, and maintainability while supporting enterprise clients across multiple locations.",

            highlights: [

                "Migrated legacy PHP application to Angular and C#",

                "Developed responsive web interfaces and Progressive Web App (PWA)",

                "Designed and implemented Meeting Room Management module",

                "Integrated REST APIs with enterprise backend services",

                "Improved application usability and frontend performance"

            ],

            technologies: [

                "Angular",

                "TypeScript",

                "HTML5",

                "CSS3",

                "PWA",

                "C#",

                "REST API",

                "SQL Server",

                "Figma"

            ],

            github: "",

            live: "",

            image: "assets/projects/vms-prime.webp"

        },
        "etam-prime": {

            id: "etam-prime",

            title: "ETAM Prime",

            subtitle: "Employee Time & Attendance Management System",

            category: "Enterprise Application",

            type: "Frontend Engineering",

            status: "Completed",

            featured: true,

            overview:
                "Modernized the Employee Time & Attendance Management System by migrating the legacy PHP application to Angular and C#. Developed responsive dashboards, optimized report rendering, and integrated enterprise APIs to improve user experience, maintainability, and overall frontend performance for large-scale deployments.",

            highlights: [

                "Migrated legacy PHP application to Angular and C#",

                "Developed responsive attendance dashboards",

                "Integrated enterprise REST APIs",

                "Optimized report generation and frontend rendering",

                "Enhanced application performance and maintainability"

            ],

            technologies: [

                "Angular",

                "TypeScript",

                "HTML5",

                "CSS3",

                "PrimeNG",

                "C#",

                "REST API",

                "SQL Server"

            ],

            github: "",

            live: "",

            image: "assets/projects/etam-prime.webp"

        },
        "smartmuster-plus": {

            id: "smartmuster-plus",

            title: "SmartMuster Plus",

            subtitle: "Cross-Platform Mobile Attendance Application",

            category: "Mobile Application",

            type: "Frontend Engineering",

            status: "Completed",

            featured: false,

            overview:
                "Developed a cross-platform employee attendance application using Angular and Ionic Framework. Built reusable UI components, integrated REST APIs, and optimized the application for Android smartphones and tablets, ensuring a consistent and responsive user experience.",

            highlights: [

                "Developed cross-platform mobile application using Angular and Ionic",

                "Built reusable and responsive UI components",

                "Integrated REST APIs for attendance operations",

                "Optimized application for Android phones and tablets",

                "Improved consistency across multiple device sizes"

            ],

            technologies: [

                "Angular",

                "Ionic",

                "TypeScript",

                "HTML5",

                "CSS3",

                "REST API",

                "Android"

            ],

            github: "",

            live: "",

            image: "assets/projects/smartmuster-plus.webp"

        },
        "smartmuster-ui": {

            id: "smartmuster-ui",

            title: "Smart Muster Plus",

            subtitle: "Enterprise Attendance App Redesign",

            category: "UX Case Study",

            type: "UI/UX Design",

            status: "In Progress",

            featured: true,

            overview:
                "Redesigned the existing Smart Muster Plus mobile attendance application with a modern, user-centric interface. Focused on improving usability, simplifying navigation, establishing a consistent design system, and enhancing the overall user experience for daily attendance operations across multiple devices.",

            highlights: [

                "Redesigned the complete mobile user experience",

                "Improved navigation and information hierarchy",

                "Created a consistent design system",

                "Designed reusable mobile UI components",

                "Enhanced usability through modern UI principles"

            ],

            technologies: [

                "Figma",

                "Design System",

                "Wireframing",

                "Prototyping",

                "Mobile UI",

                "User Experience"

            ],

            github: "",

            live: "",

            image: "assets/projects/smartmuster-ui.webp"

        },

        "splitbuddy": {

            id: "splitbuddy",

            title: "SplitBuddy",

            subtitle: "Expense Splitting Mobile Application",

            category: "UX Case Study",

            type: "UI/UX Design",

            status: "Completed",

            featured: true,

            overview:
                "Designed a complete mobile application that simplifies group expense management through intuitive user experiences. The project covered the entire UX process from user research to high-fidelity prototyping, focusing on fair expense splitting, settlements, reminders, notifications, and seamless group collaboration.",

            highlights: [

                "Conducted user research and competitive analysis",

                "Created user personas, empathy maps and user journeys",

                "Designed information architecture and user flows",

                "Built low-fidelity and high-fidelity prototypes",

                "Performed usability testing and design iterations",

                "Developed a scalable design system with reusable components"

            ],

            technologies: [

                "Figma",

                "User Research",

                "Competitive Analysis",

                "Affinity Mapping",

                "User Persona",

                "Empathy Mapping",

                "User Journey",

                "User Flow",

                "Card Sorting",

                "Wireframing",

                "Prototyping",

                "Usability Testing"

            ],

            github: "",

            live: "",

            image: "assets/projects/splitbuddy.webp"

        },
        "crunchyroll": {

            id: "crunchyroll",

            title: "Crunchyroll",

            subtitle: "Anime Streaming App UI Redesign",

            category: "UI Replication",

            type: "UI/UX Design",

            status: "Completed",

            featured: false,

            overview:
                "Redesigned the Crunchyroll mobile application as a UI replication project to strengthen visual design skills and improve user experience. Focused on creating a modern interface with enhanced navigation, improved content discovery, better readability, and a consistent design language while preserving the core functionality of an anime streaming platform.",

            highlights: [

                "Replicated and redesigned a popular streaming application",

                "Improved visual hierarchy and user interface consistency",

                "Designed modern home, browse and content screens",

                "Enhanced navigation and content discovery experience",

                "Created reusable UI components following a design system"

            ],

            technologies: [

                "Figma",

                "UI Design",

                "Mobile Design",

                "Visual Design",

                "Wireframing",

                "Prototyping",

                "Design System"

            ],

            github: "",

            live: "",

            image: "assets/projects/crunchyroll.webp"

        },

        "automation-suite": {

            id: "automation-suite",

            title: "Python Automation Suite",

            subtitle: "System Automation & Administrative Utilities",

            category: "Automation",

            type: "Artificial Intelligence",

            status: "Completed",

            featured: false,

            overview:
                "Developed a collection of Python automation utilities focused on reducing repetitive administrative tasks through intelligent scheduling, file management, process monitoring, system surveillance, backup automation, and email reporting. These projects demonstrate practical automation techniques commonly used in system administration and enterprise environments.",

            highlights: [

                "Developed Duplicate File Cleaner using MD5 checksum comparison",

                "Built automated backup and file synchronization utilities",

                "Implemented system and process monitoring using psutil",

                "Created scheduled log generation with timestamp-based reports",

                "Integrated automated email notifications using SMTP",

                "Developed reusable command-line automation tools"

            ],

            projects: [

                "Duplicate File Cleaner & Log Automation",

                "Marvellous Data Shield",

                "Marvellous Platform Surveillance System",

                "System Process Logger with Scheduling",

                "Automated Process Logger & Scheduling System"

            ],

            technologies: [

                "Python",

                "Automation Scripting",

                "Hashlib",

                "psutil",

                "Schedule",

                "OS Module",

                "shutil",

                "smtplib",

                "Logging",

                "Command Line Interface"

            ],

            github: "",

            live: "",

            image: "assets/projects/python-automation-suite.webp"

        },

        "ml-suite": {

            id: "ml-suite",

            title: "Machine Learning Collection",

            subtitle: "Industrial Machine Learning Projects",

            category: "Machine Learning",

            type: "Artificial Intelligence",

            status: "Completed",

            featured: false,

            overview:
                "Designed and implemented a comprehensive collection of real-world Machine Learning projects covering classification, regression, clustering, recommendation systems, predictive analytics, and complete end-to-end ML pipelines. The projects demonstrate practical experience in data preprocessing, feature engineering, model training, evaluation, visualization, and prediction using industry-standard Python libraries.",

            highlights: [

                "Built end-to-end Machine Learning pipelines",

                "Implemented Classification, Regression and Clustering algorithms",

                "Performed Exploratory Data Analysis (EDA) and Feature Engineering",

                "Compared multiple ML models for performance optimization",

                "Visualized insights using statistical and graphical analysis",

                "Worked with real-world datasets across multiple business domains"

            ],

            projects: [

                "Titanic Survival Predictor",

                "Diabetes Detection System",

                "Breast Cancer Detection",

                "House Price Prediction",

                "Ad Click Prediction",

                "Customer Segmentation",

                "Movie Recommendation System",

                "Loan Default Prediction",

                "Sentiment Analysis",

                "Wine & Iris Classification",

                "Head Brain Analysis Case Study"

            ],

            technologies: [

                "Python",

                "Pandas",

                "NumPy",

                "Scikit-learn",

                "Matplotlib",

                "Seaborn",

                "Classification",

                "Regression",

                "Clustering",

                "Recommendation Systems",

                "EDA",

                "Feature Engineering"

            ],

            github: "",

            live: "",

            image: "assets/projects/ml-collection.webp"

        },

        "dl-suite": {

            id: "dl-suite",

            title: "Deep Learning Collection",

            subtitle: "Computer Vision & Sequence Learning Projects",

            category: "Deep Learning",

            type: "Artificial Intelligence",

            status: "Completed",

            featured: false,

            overview:
                "Developed multiple Deep Learning applications using Convolutional Neural Networks (CNNs) and Long Short-Term Memory (LSTM) networks for computer vision, image classification, facial emotion recognition, time-series forecasting, defect detection, and natural language processing. These projects demonstrate practical implementation of modern deep learning techniques on real-world datasets.",

            highlights: [

                "Developed CNN-based image classification models",

                "Built real-time facial emotion detection using OpenCV",

                "Implemented LSTM models for stock price forecasting",

                "Designed surface crack detection using CNN",

                "Built sentiment analysis using RNN/LSTM",

                "Applied image preprocessing, augmentation and model optimization"

            ],

            projects: [

                "Real-Time Image Classification using CNN",

                "Real-Time Emotion Detection",

                "AI-Based Financial Time Series Forecasting",

                "Surface Crack Detection",

                "Text Sentiment Analysis using RNN/LSTM"

            ],

            technologies: [

                "Python",

                "TensorFlow",

                "Keras",

                "OpenCV",

                "NumPy",

                "Matplotlib",

                "CNN",

                "RNN",

                "LSTM",

                "Computer Vision",

                "Deep Learning"

            ],

            github: "",

            live: ""

        },

        "rag-document-qa": {

            id: "rag-document-qa",

            title: "Intelligent Document Question Answering System",

            subtitle: "RAG-Based Generative AI Application",

            category: "Generative AI",

            type: "Artificial Intelligence",

            status: "Completed",

            featured: true,

            overview:
                "Developed a Retrieval-Augmented Generation (RAG) application capable of answering user queries from uploaded PDF documents using semantic search and Large Language Models. Implemented an end-to-end pipeline including document parsing, text chunking, embedding generation, vector search, and context-aware response generation through an interactive Streamlit interface.",

            highlights: [

                "Built complete RAG pipeline for document question answering",

                "Implemented PDF parsing and intelligent text chunking",

                "Generated semantic embeddings using Sentence Transformers",

                "Integrated FAISS for high-performance vector similarity search",

                "Connected Ollama with Llama 3 for context-aware answer generation",

                "Developed interactive Streamlit interface for document upload and querying"

            ],

            projects: [

                "PDF Processing",

                "Semantic Search",

                "Vector Database",

                "LLM Response Generation",

                "Interactive Document Chat"

            ],

            technologies: [

                "Python",

                "Streamlit",

                "FAISS",

                "Sentence Transformers",

                "Ollama",

                "Llama 3",

                "PyPDF2",

                "NumPy",

                "Generative AI",

                "Retrieval-Augmented Generation (RAG)",

                "Vector Embeddings"

            ],

            github: "",

            live: ""

        },

        "smarthire": {

            id: "smarthire",

            title: "Marvellous SmartHire",

            subtitle: "AI-Powered Mock Interview Agent",

            category: "Generative AI",

            type: "Artificial Intelligence",

            status: "Completed",

            featured: true,

            overview:
                "Developed an AI-powered mock interview platform that simulates real technical interviews using Large Language Models. The application intelligently generates interview questions, evaluates candidate responses, provides detailed feedback with scoring, and helps users prepare for technical interviews through an interactive conversational interface.",

            highlights: [

                "Built an AI-powered technical interview simulation platform",

                "Generated dynamic interview questions using Large Language Models",

                "Implemented intelligent answer evaluation and scoring",

                "Provided personalized feedback with performance analysis",

                "Applied Prompt Engineering techniques for better AI responses",

                "Developed an interactive Streamlit-based user interface"

            ],

            projects: [

                "Technical Interview Generation",

                "AI Answer Evaluation",

                "Performance Scoring",

                "Feedback & Report Generation",

                "Prompt Engineering"

            ],

            technologies: [

                "Python",

                "Streamlit",

                "Ollama",

                "Llama 3",

                "Large Language Models (LLMs)",

                "Generative AI",

                "Prompt Engineering",

                "AI Agents",

                "Natural Language Processing"

            ],

            github: "",

            live: ""

        },

        "portfolio-website": {

            id: "portfolio-website",

            title: "Personal Portfolio Website",

            subtitle: "Responsive Developer Portfolio",

            category: "Frontend",

            type: "Personal Project",

            status: "Completed",

            featured: false,

            overview:
                "Designed and developed a modern, fully responsive portfolio website using a modular JavaScript architecture. The project showcases professional experience, UI/UX case studies, AI/ML projects, and enterprise applications while emphasizing performance, accessibility, SEO, and maintainable code architecture.",

            highlights: [

                "Developed modular Vanilla JavaScript architecture",

                "Implemented responsive design for all screen sizes",

                "Integrated EmailJS contact functionality",

                "Optimized SEO using Open Graph, JSON-LD and Sitemap",

                "Improved accessibility using semantic HTML and ARIA",

                "Deployed production-ready website on Netlify"

            ],

            technologies: [

                "HTML5",

                "CSS3",

                "JavaScript",

                "EmailJS",

                "Netlify",

                "SEO",

                "Responsive Design",

                "Accessibility"

            ],

            github: "",

            live: "https://sagargawade.netlify.app/"

        },

        "bus-ticket-booking": {

            id: "bus-ticket-booking",

            title: "Bus Ticket Booking System",

            subtitle: "Enterprise Booking Platform",

            category: "Frontend",

            type: "Personal Project",

            status: "In Progress",

            featured: false,

            overview:
                "Developing a scalable Bus Ticket Booking System using the latest Angular architecture with a focus on modular design, reusable components, role-based authentication, responsive interfaces, and enterprise-grade frontend architecture before backend integration.",

            highlights: [

                "Latest Angular standalone architecture",

                "Reusable UI components",

                "Role-based application structure",

                "Responsive booking workflow",

                "State management ready architecture",

                "Backend-ready frontend implementation"

            ],

            technologies: [

                "Angular",

                "TypeScript",

                "RxJS",

                "Angular Material",

                "HTML5",

                "CSS3"

            ],

            github: "",

            live: ""

        },

        "ev-charge": {

            id: "ev-charge",

            title: "EVCharge",

            subtitle: "EV Charging Station Booking App",

            category: "UX Case Study",

            type: "UI/UX Design",

            status: "Completed",

            featured: false,

            overview:
                "Designed a complete EV charging station booking application focused on simplifying charger discovery, slot booking, payment flow, and charging session management. The project followed a complete UX process from user research to interactive high-fidelity prototypes.",

            highlights: [

                "Conducted user research",

                "Created user personas and journey maps",

                "Designed complete booking flow",

                "Built interactive high-fidelity prototype",

                "Created design system and reusable UI components",

                "Performed usability testing"

            ],

            technologies: [

                "Figma",

                "User Research",

                "Wireframing",

                "Prototyping",

                "Design System",

                "Usability Testing"

            ],

            github: "",

            live: ""

        },

        },

        featured: [

        "vms-prime",

        "etam-prime",

        "splitbuddy",

        "smartmuster-ui",

        "rag-document-qa",

        "smarthire"

    ],

    frontend: [

        "vms-prime",

        "etam-prime",

        "smartmuster-plus",

        "portfolio-website",

        "bus-ticket-booking"

    ],

    uiux: [

        "smartmuster-ui",

        "splitbuddy",

        "crunchyroll",

        "ev-charge"

    ],

    automation: [

        "automation-suite"

    ],

    machineLearning: [

        "ml-suite"

    ],

    deepLearning: [

        "dl-suite"

    ],

    generativeAI: [

        "rag-document-qa",

        "smarthire"

    ]

    },
    /* ======================================================
       CONTACT
    ====================================================== */

    contact: {

        email:
            "sagartg4040@gmail.com",

        phone:
            "+91 8788151516",

        location:
            "Pune, Maharashtra, India",

        locationLink:
            "https://maps.google.com/?q=Pune,Maharashtra,India",

        availability:
            "Open to Full-Time Opportunities",

        timezone:
            "IST (UTC +5:30)",

        responseTime:
            "Usually within 24 hours"

    },

    /* ======================================================
       Email Configuration
    ====================================================== */

    emailjs: {

        publicKey: "rJcJvnioSdk3dFGiq",

        serviceId: "service_85pqujc",

        templateId: "template_03wresg"

    },

    

    /* ======================================================
       CALL TO ACTION
    ====================================================== */

    cta: {

        title:
            "Let's Build Something Amazing Together",

        description:
            "Whether you have an exciting project, a freelance opportunity, or a full-time role, I'd love to hear from you. Let's create something impactful.",

        primaryButton: {

            text:
                "Download Resume",

            action:
                "resume"

        },

        secondaryButton: {

            text:
                "Contact Me",

            action:
                "#contact"

        }

    },

    /* ======================================================
       FOOTER
    ====================================================== */

    footer: {

        description:
            "Passionate Frontend Engineer specializing in Angular, UI/UX Design, and modern web applications. Continuously exploring AI-powered application development through hands-on projects.",

        quickLinks: [

            "Home",

            "About",

            "Skills",

            "Experience",

            "Projects",

            "Contact"

        ],

        copyright:
            "© 2026 Sagar Gawade. All Rights Reserved.",

        developedBy:
            "Designed & Developed by Sagar Gawade"

    },

    /* ======================================================
       WEBSITE SETTINGS
    ====================================================== */

    settings: {

        enableTypingEffect: true,

        enableRevealAnimation: true,

        enableBackToTop: true,

        enableScrollProgress: true,

        enableDarkTheme: true,

        enableParticles: false,

        enableCursorEffect: false,

        enableProjectFilter: false,

        enableTestimonials: false,

        enableBlog: false

    }

};

/* ==========================================================
   END OF CONFIGURATION
========================================================== */

Object.freeze(portfolio);