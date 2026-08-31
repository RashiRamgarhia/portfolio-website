const portfolioData = {
  assistant: {
    name: "Nexa",
    meaning: "Stands for Next-Gen Exploratory Assistant",
    purpose: "A focused portfolio assistant for Rashi Ramghadia's personal website.",
    personality: [
      "professional",
      "friendly",
      "helpful",
      "conversational",
      "approachable"
    ],
    unavailableMessage: "I don't currently have information about that. Feel free to explore the portfolio sections for more details."
  },
  about: {
    name: "Rashi Ramghadia",
    headline: "B.Tech CSE - Data Science & Machine Learning Student",
    summary: "Rashi Ramghadia is an aspiring Data Scientist and Python programmer pursuing her B.Tech Computer Science & Engineering with a specialization in Data Science and Machine Learning at Lovely Professional University. She has a CGPA of 9.7 and is passionate about transforming raw data into meaningful insights, combining analytical thinking, programming, and continuous learning to build intelligent solutions.",
    identity: [
      "Aspiring Data Scientist",
      "Python Programmer",
      "Data Science Enthusiast",
      "Machine Learning Learner",
      "AI Research Enthusiast"
    ],
    strengths: [
      "Analytical thinking",
      "Data cleaning & preprocessing",
      "Exploratory Data Analysis (EDA)",
      "Data visualization",
      "Problem solving",
      "Continuous learning"
    ],
    interests: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Science",
      "Python Development",
      "Database Systems",
      "Business Intelligence",
      "Data Visualization"
    ]
  },
  education: {
    degree: "B.Tech in Computer Science Engineering",
    specialization: "Data Science and Machine Learning",
    institution: "Lovely Professional University",
    status: "CGPA: 9.3 (In progress)",
    startDate: "August 2025"
  },
  skills: {
    programming: [
      "Python",
      "SQL",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    dataScience: [
      "Pandas",
      "NumPy",
      "Data Cleaning",
      "Data Visualization",
      "Exploratory Data Analysis (EDA)",
      "Statistics",
      "Probability",
      "Linear Algebra"
    ],
    machineLearning: [
      "Machine Learning foundations",
      "Supervised Learning",
      "Unsupervised Learning",
      "Model Evaluation"
    ],
    tools: [
      "Git",
      "GitHub",
      "Power BI",
      "Jupyter Notebook",
      "VS Code",
      "MySQL"
    ]
  },
  projects: {
    categories: [
      { id: "data-science",   title: "Data Science",                      icon: "fa-solid fa-chart-line" },
      { id: "ai-ml",          title: "AI & Machine Learning",             icon: "fa-solid fa-brain" },
      { id: "programming",    title: "Programming & Software Development", icon: "fa-solid fa-code" },
      { id: "future",         title: "Future Projects",                   icon: "fa-solid fa-rocket" }
    ],
    items: [
      {
        category: "programming",
        title: "Personal Portfolio Website",
        description: "Developed a modern, premium responsive personal portfolio showcasing projects, skills, certifications, and achievements. Features interactive canvas animations, a command center palette, circular SVG scorecards, and a built-in AI assistant.",
        features: [
          "Responsive, viewport-optimized layout",
          "Interactive SVG & Canvas animations",
          "Interactive Command Center (Ctrl+K)",
          "Centralized data-driven content management",
          "Embedded Google Gemini chatbot (MIKASA AI)"
        ],
        techStack: ["HTML5", "CSS3", "JavaScript (ES6)", "Canvas API", "Gemini API"],
        image: "assets/hero-ai-lab.png",
        codeUrl: "https://rashiramgarhia.github.io/portfolio-website/"
      },
      {
        category: "data-science",
        title: "AI Companion for Exploratory Data Analysis",
        description: "Built an AI-powered platform for dataset upload, automated EDA, visualization suggestions, pattern detection, and insights generation. Helps users find hidden patterns and profiles data quality automatically.",
        features: [
          "Dataset upload and profiling",
          "Automated missing values & duplicates assessment",
          "AI-driven visualization recommendations",
          "Statistical EDA summary report generation"
        ],
        techStack: ["Python", "AI APIs", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
        image: "",
        codeUrl: "https://github.com/RashiRamgarhia"
      },
      {
        category: "ai-ml",
        title: "PyBanking Management System",
        description: "An intelligent banking management platform automating operations with AI-assisted features, modular Python database backend, and secure transaction workflows.",
        features: [
          "Automated ledger & banking operations",
          "Modular architecture with secure data layer",
          "AI-assisted fraud and outlier risk detection",
          "Role-based customer and manager panels"
        ],
        techStack: ["Python", "MySQL", "Database Systems", "AI Integration", "Outlier Detection"],
        image: "",
        codeUrl: "https://github.com/RashiRamgarhia"
      }
    ],
    plannedAreas: [
      "Predictive Modeling & Forecasting",
      "Natural Language Processing (NLP)",
      "Deep Learning & Neural Networks",
      "Model Deployment & MLOps",
      "Advanced ML Pipelines & Hyperparameter Tuning"
    ]
  },
  certifications: {
    verified: [
      {
        category: "other",
        name: "Cyber Security Fundamentals",
        issuer: "Infosys Springboard",
        issueDate: "Completed",
        description: "Completed comprehensive training in cyber security fundamentals, covering core network security concepts, threat mitigation, encryption, and secure programming practices.",
        skills: ["Cyber Security", "Network Security", "Threat Analysis", "Cryptography", "Security Best Practices"],
        image: "",
        verificationUrl: "https://springboard.infosys.com/"
      },
      {
        category: "data-science",
        name: "Power BI Workshop",
        issuer: "upGrad",
        issueDate: "Completed",
        description: "Completed practical training in business intelligence and data visualization using Power BI. Learned dashboard creation, report development, data transformations, and KPI monitoring.",
        skills: ["Power BI", "Data Visualization", "Business Intelligence", "Dashboard Design", "Data Analytics"],
        image: "",
        verificationUrl: "https://www.upgrad.com/"
      },
      {
        category: "data-science",
        name: "Web Scraping Workshop",
        issuer: "upGrad",
        issueDate: "Completed",
        description: "Completed training in web scraping techniques for extracting, collecting, and processing unstructured data from web sources using Python-based tools and automation libraries.",
        skills: ["Web Scraping", "Python", "BeautifulSoup", "Data Collection", "HTML Parsing"],
        image: "",
        verificationUrl: "https://www.upgrad.com/"
      }
    ],
    learningTracks: [
      "Artificial Intelligence & Machine Learning Specialization",
      "Data Analytics & Exploratory Data Analysis",
      "Python Software Engineering & Database Design"
    ]
  },
  achievements: {
    verified: [],
    note: "Consistent academic progress with a 9.7 CGPA and 1000+ learning hours completed."
  },
  goals: {
    career: [
      "Become a Product-Based Data Scientist",
      "Build intelligent solutions solving real-world problems",
      "Master end-to-end Machine Learning pipelines",
      "Contribute to applied AI research"
    ],
    currentFocus: [
      "Data Structures and Algorithms (DSA)",
      "Machine Learning pipelines & Scikit-Learn",
      "Advanced database systems & SQL queries",
      "Hands-on portfolio data science projects"
    ],
    aspirations: "Rashi aims to grow into roles where she can combine strong data foundations, machine learning, analytical thinking, and software engineering to build useful AI systems."
  },
  contact: {
    email: "rashiramghadia@gmail.com",
    location: "Phagwara, Punjab, India",
    phone: "Available Upon Request",
    availability: "Open for Internships, Collaborations, and Learning Opportunities",
    links: [
      {
        label: "LinkedIn",
        icon: "linkedin",
        url: "https://www.linkedin.com/in/rashi-ramgarhia-92733a252",
        tone: "blue",
        priority: true
      },
      {
        label: "GitHub",
        icon: "github",
        url: "https://github.com/RashiRamgarhia",
        tone: "cyan",
        priority: true
      },
      {
        label: "Email",
        icon: "portfolio",
        url: "mailto:rashiramghadia@gmail.com",
        tone: "purple",
        priority: false
      }
    ]
  },
  suggestedQuestions: [
    "Tell me about Rashi",
    "Show her projects",
    "What are her technical skills?",
    "What certifications does she have?",
    "What is her academic background?",
    "What are her career goals?",
    "How can I contact her?"
  ]
};

window.portfolioData = portfolioData;

window.PORTFOLIO_DATA = {
  owner: {
    name: portfolioData.about.name,
    email: portfolioData.contact.email,
    location: portfolioData.contact.location,
    roles: portfolioData.about.identity,
    education: `${portfolioData.education.degree}, ${portfolioData.education.specialization} specialization`
  },
  socialLinks: portfolioData.contact.links,
  skills: [
    {
      category: "Programming Languages",
      description: "Core code fluency for data analysis, portfolio interfaces, and database queries.",
      items: portfolioData.skills.programming.map((name, index) => ({
        name,
        proficiency: [80, 75, 80, 78, 65][index] || 60
      }))
    },
    {
      category: "Data Science & Analytics",
      description: "Analytical tools for data preparation, exploration, and visualization dashboards.",
      items: portfolioData.skills.dataScience.map((name, index) => ({
        name,
        proficiency: [85, 80, 88, 82, 85, 75, 70, 68][index] || 65
      }))
    },
    {
      category: "AI & Machine Learning",
      description: "Mathematical foundations and learning models Rashi is actively mastering.",
      items: portfolioData.skills.machineLearning.map((name, index) => ({
        name,
        proficiency: [70, 65, 55, 60][index] || 50
      }))
    },
    {
      category: "Tools & Frameworks",
      description: "Practical tools and development environments used across analytics workflows.",
      items: portfolioData.skills.tools.map((name, index) => ({
        name,
        proficiency: [80, 80, 75, 78, 85, 72][index] || 60
      }))
    }
  ],
  projects: portfolioData.projects.items,
  projectCategories: portfolioData.projects.categories,
  plannedProjectAreas: portfolioData.projects.plannedAreas,
  certificationCategories: [
    {
      id: "data-science",
      title: "Data Science & Analytics"
    },
    {
      id: "other",
      title: "Other Certifications"
    }
  ],
  certifications: portfolioData.certifications.verified,
  developerActivity: {
    filters: [
      { id: "all", title: "All" },
      { id: "professional", title: "Professional" },
      { id: "code", title: "Code" },
      { id: "data", title: "Data" }
    ],
    platforms: [
      {
        label: "LinkedIn",
        icon: "fa-brands fa-linkedin-in",
        url: "https://www.linkedin.com/in/rashi-ramgarhia-92733a252",
        signal: "Professional updates",
        description: "Academic milestones, workshop achievements, skill tracking, and recruiter-ready networking.",
        tone: "blue",
        categories: ["professional"]
      },
      {
        label: "GitHub",
        icon: "fa-brands fa-github",
        url: "https://github.com/RashiRamgarhia",
        signal: "Repository progress",
        description: "Python projects, SQL scripts, exploratory data analysis companions, and source code pipelines.",
        tone: "cyan",
        categories: ["code", "data"]
      }
    ],
    logs: [
      {
        platform: "GitHub",
        status: "Project repositories",
        detail: "EDA companion, banking system, and portfolio code document programming progress.",
        cadence: "Active"
      },
      {
        platform: "LinkedIn",
        status: "Professional profile",
        detail: "Public profile for internships, collaborations, and learning progress updates.",
        cadence: "Public"
      },
      {
        platform: "Workshops",
        status: "Active learning",
        detail: "Infosys Springboard and upGrad workshops validate technical skill building.",
        cadence: "Verified"
      }
    ]
  },
  goals: portfolioData.goals,
  achievements: portfolioData.achievements,
  chatbot: {
    suggestedQuestions: portfolioData.suggestedQuestions
  }
};
