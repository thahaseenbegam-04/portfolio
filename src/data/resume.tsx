import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, Phone } from "lucide-react";

export const DATA = {
  name: "Thahaseen Begam A",
  initials: "TBA",
  url: "https://dillion.io",
  location: "Chennai, India",
  description:
    "Ambitious, bold, curious, and determined — a girl shaping her journey in software tech. I thrive on coding, designing, and developing.",
  summary:
    "I'm an ambitious and determined girl who is passionate about stepping deeper into the software world and building a strong career in tech. I completed my degree in Electronics and Communication Engineering from [Saveetha Engineering College](https://www.saveetha.ac.in) and graduated in 2025.\n\nCurrently, I'm working as a **Full Stack Developer** at an amazing startup, [Suguna Fintaxtech](https://sugunafintaxtech.com), where I'm getting the space to grow as a true all-rounder. I want to grow into top MNCs and world-class tech companies and I'm consistently working hard, learning every day, and upgrading myself to reach those goals.",
  avatarUrl: "/me.png",
  skills: [
    "Python",
    "Java",
    "C",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "SQL",
    "Figma",
    "Canva",
    "Git & GitHub",
    "Postman",
    "VS Code",
    "Cursor AI"
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  
  contact: {
    email: "thahaseenbegam@gmail.com",
    tel: "9791120627",
    social: {
      phone: {
        name: "Phone",
        url: "tel:9791120627",
        icon: Phone,
        navbar: true,
      },
      email: {
        name: "Email",
        url: "mailto:thahaseenbegam@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/thahaseenbegam-04",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/thahaseen-begam-a-787736230/",
        icon: Icons.linkedin,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Suguna Fintaxtech",
      href: "https://www.sugunafintaxtech.com/",
      badges: [],
      location: "Remote",
      title: "Full Stack Developer",
      logoUrl: "/logo.png",
      start: "June 2025",
      end: "Present",
      description:
      "At Suguna Fintaxtech, I have contributed to both development and content creation across multiple products. I played a key role in creating product content for [Tax Prism](https://taxprism.co.in/), one of our flagship taxation platforms.\n\nI further built a complete in-house [CRM](https://crm.sugunafintaxtech.com/) system for task management, project tracking, employee management, and workflow automation. This CRM is now used as a central operational platform within the company, giving me hands-on experience in architecting and building real-world full-stack applications from scratch.",
    },
  ],
  education: [
    {
      university: "Saveetha Engineering College",
      href: "https://saveetha.ac.in/",
      degree: "Bachelor's Degree of Electronics and Communication Engineering (B.E. ECE)",
      badges: [" 8.0 CGPA "],
      logoUrl: "/seclogo.png",
      start: "2021",
      end: "2025",
    },
    {
      school: "Sri Bala Vidyalaya (CBSE)",
      href: "https://sbvschools.com/",
      degree: "Secondary Education – Class 10",
      badges: [" 89% "],
      logoUrl: "/sribalavidyalaya.png",
      start: "2018",
      end: "2019",
    },
    {
      school: "Sri Bala Vidyalaya (CBSE)",
      href: "https://sbvschools.com/",
      degree: "Higher Secondary Education – Class 12",
      badges: [" 90% "],
      logoUrl: "/sribalavidyalaya.png",
      start: "2020",
      end: "2021",
    },
  ],
  projects: [
    {
      title: "Netflix Data Analysis",
      href: "https://github.com/thahaseenbegam-04/netflix-data-analysis",
      dates: "2024",
      active: true,
      description:
        "Performed exploratory data analysis (EDA) on Netflix's content dataset using Python, Pandas, NumPy, and Matplotlib. Cleaned, filtered, and visualized data to reveal trends in content types, genres, release years, and country-wise distribution. Gained practical experience in data preprocessing and insight extraction from large datasets.",
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Data Analysis",
        "Data Visualization",
        "Jupyter Notebook"
      ],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/thahaseenbegam-04/netflix-data-analysis",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/netflix-analysis.png",
      video: "",
    },
    {
      title: "JARVIS 5.0 – AI Virtual Assistant",
      href: "https://github.com/thahaseenbegam-04/jarvis-ai-assistant",
      dates: "2024",
      active: true,
      description:
        "Developed a desktop-based AI assistant using Python, capable of handling speech-based tasks like web search, weather updates, and system operations. Integrated speech recognition, text-to-speech (TTS), and real-time streaming tools. Enhanced with LiveKit for real-time voice capabilities, enabling interactive communication features.",
      technologies: [
        "Python",
        "LiveKit",
        "Speech Recognition",
        "Text-to-Speech",
        "AI Integration",
        "Real-time Streaming"
      ],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/thahaseenbegam-04/jarvis-ai-assistant",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/jarvis-assistant.webp",
      video: "",
    },
    {
      title: "Resume Builder Web Application",
      href: "https://github.com/thahaseenbegam-04/ResumeBuilder-A-Flask-Powered-Web-Application-for-Automated-Resume-Generation-",
      dates: "2024",
      active: true,
      description:
        "A Flask-powered web application for automated resume generation. Developed a dynamic web application that generates professional resumes from user inputs via dynamic HTML templates. Features include customizable templates, real-time preview, and PDF export functionality for creating polished resumes quickly and efficiently.",
      technologies: [
        "Python",
        "Flask",
        "HTML",
        "CSS",
        "PDF Generation",
        "Web Development",
        "Jinja2 Templates"
      ],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/thahaseenbegam-04/ResumeBuilder-A-Flask-Powered-Web-Application-for-Automated-Resume-Generation-",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/resume-builder.png",
      video: "",
    },
    
    {
      title: "CRM System - Suguna Fintaxtech",
      href: "https://crm.sugunafintaxtech.com/",
      dates: "June 2025 - Present",
      active: true,
      description:
        "Built a complete in-house CRM system from scratch for task management, project tracking, employee management, and workflow automation. This system serves as the central operational platform for the company, streamlining business processes and improving team collaboration.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
        "REST API",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://crm.sugunafintaxtech.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/crm.png",
      video: "",
    },
    {
      title: "The Tribute Website",
      href: "https://thahaseenbegam-04.github.io/apj-tribute_website/",
      dates: "June 2025 - Present",
      active: true,
      description:
        "A simple and elegant Tribute Website dedicated to Dr. A.P.J. Abdul Kalam, built using HTML and CSS. This project highlights his life, achievements, and inspirational journey as the Missile Man of India and the People’s President.",
      technologies: [
        "HTML",
        "CSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://thahaseenbegam-04.github.io/apj-tribute_website/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/apj.png",
      video: "",
    },
    {
      title: "Travel App UI",
      href: "https://www.figma.com/proto/aZBhAAVTGcMF7tvZeSilu0/Travel-app-UI?node-id=7-13&p=f&t=oKLF51kuxeiVdG8H-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A13",
      dates: "",
      active: true,
      description:
        "A travel app UI concept featuring destination discovery, trip planning workflows, and a clean visual hierarchy for effortless usability.",
      technologies: [
        "Figma",

      ],
      links: [
        {
          type: "Website",
          href: "https://www.figma.com/proto/aZBhAAVTGcMF7tvZeSilu0/Travel-app-UI?node-id=7-13&p=f&t=oKLF51kuxeiVdG8H-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A13",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/triply.png",
      video: "",
    },
  ],
  
} as const;