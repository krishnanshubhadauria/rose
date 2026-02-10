// Portfolio Data - Krishnanshu Bhadauria

export const personalInfo = {
  name: "Krishnanshu Bhadauria",
  title: "Data Analyst",
  tagline: "Transforming raw data into actionable insights",
  email: "kbhadauria.work@gmail.com",
  phone: "+917248200359",
  linkedin: "https://linkedin.com/in/krishnanshu-bhadauria",
  github: "https://github.com/krishnanshubhadauria",
  location: "Ghaziabad, India",
  bio: "A passionate Data Analyst and AI Engineer with hands-on experience in end-to-end analytics workflows. Skilled in transforming complex datasets into strategic business insights through Python, SQL, and Power BI. Currently pursuing B.Tech in CSE (AI & ML) with a strong foundation in data-driven decision making."
};

export const skills = {
  languages: [
    { name: "Python", level: 90 },
    { name: "SQL", level: 85 }
  ],
  libraries: [
    { name: "Pandas", level: 90 },
    { name: "NumPy", level: 85 },
    { name: "Matplotlib", level: 80 },
    { name: "Seaborn", level: 80 }
  ],
  biTools: [
    { name: "Power BI", level: 85 },
    { name: "DAX", level: 75 },
    { name: "Power Query", level: 80 },
    { name: "Excel", level: 90 }
  ],
  analytics: [
    "Data Cleaning",
    "Exploratory Data Analysis",
    "KPI Reporting",
    "Customer Segmentation",
    "Trend Analysis",
    "Hypothesis Testing"
  ],
  tools: [
    "Jupyter Notebook",
    "Git/GitHub",
    "AWS Cloud",
    "RPA"
  ]
};

export const projects = [
  {
    id: 1,
    title: "Vendor Performance Analysis",
    subtitle: "Retail Inventory & Sales",
    description: "Analyzed vendor efficiency and profitability to support strategic purchasing and inventory decisions. Built SQL ETL pipeline using CTEs for large datasets processing.",
    highlights: [
      "Identified top 10 vendor dependency (65.7%)",
      "Uncovered $2.71M unsold inventory",
      "72% cost reduction through bulk purchasing insights"
    ],
    technologies: ["SQL", "Python", "Power BI"],
    category: "Business Intelligence"
  },
  {
    id: 2,
    title: "Customer Shopping Behavior Analysis",
    subtitle: "Segmentation & Sales Trends",
    description: "Analyzed customer purchasing patterns and spending behavior to support data-driven marketing and retention decisions.",
    highlights: [
      "Customer segmentation based on spending behavior",
      "Purchase frequency analysis",
      "Category-wise sales trend visualization"
    ],
    technologies: ["SQL", "Python", "Power BI", "PostgreSQL"],
    category: "Customer Analytics"
  }
];

export const experience = [
  {
    id: 1,
    company: "365Data Science",
    role: "Data Analytics Intern",
    type: "Virtual Internship",
    duration: "Sep 2025 - Dec 2025",
    responsibilities: [
      "Applied end-to-end Data Analytics workflows including data cleaning, preprocessing, and EDA using Python",
      "Executed analytical SQL queries (joins, aggregations, grouping) to extract insights and support KPI-based reporting",
      "Built interactive Power BI dashboards using data modeling and DAX for improved data storytelling"
    ]
  },
  {
    id: 2,
    company: "IBM Skill Build",
    role: "AI Engineer Intern",
    type: "Virtual Internship",
    duration: "Jul 2025 - Aug 2025",
    responsibilities: [
      "Built chatbots and explored Agentic AI, including designing and deploying agents on watsonx",
      "Implemented LangChain workflows and RAG pipelines to improve response accuracy",
      "Developed foundations in Cloud fundamentals, Prompt Engineering, and Data Analytics"
    ]
  }
];

export const education = {
  institution: "ABES Engineering College, Ghaziabad",
  degree: "B.Tech, CSE (AI & ML)",
  duration: "2021 - 2025"
};

export const certifications = [
  {
    id: 1,
    name: "Oracle Cloud Infrastructure 2025",
    issuer: "Oracle",
    credential: "Certified Data Science Professional"
  }
];

export const achievements = [
  {
    id: 1,
    title: "99.34 Percentile",
    description: "Naukri Campus Young Turks 2025 (Data Science Cluster)"
  },
  {
    id: 2,
    title: "Community Impact",
    description: "Recognized for improving literacy in underserved communities at HUHC (NGO)"
  },
  {
    id: 3,
    title: "Tech Leadership",
    description: "Organized 3+ hackathons, mentored 30+ students at Ardema Tech Club"
  }
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" }
];