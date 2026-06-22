import type { HomePageData } from "@/lib/types";

export const mockHomePageData: HomePageData = {
  programs: [
    {
      id: "1",
      slug: "modern-software-ai-engineering",
      title: "Modern Software & AI Engineering",
      subtitle: "For Engineers Building Apps & Systems",
      category: "AI Software Engineer",
      rating: 4.8,
      ratingCount: "25K+",
      durationMonths: 12,
      highlights: [
        "Strong engineering fundamentals — DSA, system design, and backend architecture built to the depth product company interviews demand.",
        "AI woven into every lab, assignment, and DSA problem — with a 24×7 AI Companion that hints, critiques your approach, and pair-programs alongside you.",
        "Specialisation in Generative AI — build, evaluate, and ship production AI systems as part of the programme.",
      ],
      roleEvolution:
        "Forward Deployed Engineers who embed with customers to build and deploy AI solutions directly within real-world business workflows.",
      href: "/programs/modern-software-ai-engineering",
    },
    {
      id: "2",
      slug: "modern-data-science-ml",
      title: "Modern Data Science and ML with Specialisation in AI",
      subtitle: "For Engineers Building Apps & Systems",
      category: "AI Data Scientist & ML",
      rating: 4.7,
      ratingCount: "15K+",
      durationMonths: 12,
      highlights: [
        "Data science and ML fundamentals — SQL, Python, statistics, machine learning, and MLOps taught as a connected system from raw data to deployed model.",
        "AI-native workflows integrated into every lab and project — with a 24×7 AI Companion that trains you to generate, validate, and refine AI outputs.",
        "Specialisation in Generative AI and AI Engineering — build, evaluate, and deploy production AI systems as a core part of the programme.",
      ],
      roleEvolution:
        "Data Scientists who analyze data and build models to uncover insights and inform decision-making.",
      href: "/programs/modern-data-science-ml",
    },
    {
      id: "3",
      slug: "devops-cloud-ai-platform",
      title: "DevOps, Cloud & AI Platform Engineering",
      subtitle: "For Engineers Building a scalable career",
      category: "DevOps, Cloud & AI Platform Engineering",
      rating: 4.7,
      ratingCount: "8K+",
      durationMonths: 12,
      highlights: [
        "DevOps and Cloud Engineering — Linux to Kubernetes, CI/CD, Terraform, and AWS taught as one system for real-world deployment.",
        "AI-native operations across workflows — Observability, anomaly detection, and agentic automation to run self-healing, intelligent systems.",
        "Specialisation in AI-powered infrastructure — Build and deploy AI systems using Kubeflow, KServe, LangChain, Bedrock, and modern cloud tooling.",
      ],
      roleEvolution:
        "AIOps Systems Architects who design AI-driven systems to monitor, automate, and optimize complex infrastructure.",
      href: "/programs/devops-cloud-ai-platform",
    },
    {
      id: "4",
      slug: "advanced-aiml-agentic-ai",
      title: "Advanced AIML with Specialisation in Agentic AI",
      subtitle: "For Engineers Building Apps & Systems",
      category: "Advanced AI & ML",
      rating: 4.6,
      ratingCount: "4K+",
      durationMonths: 12,
      highlights: [
        "ML fundamentals to full AI engineering — Theory, deep learning, NLP, and computer vision, through to RAG pipelines, fine-tuning, and production deployment.",
        "Agentic system design as a core discipline — LangChain, LangGraph, CrewAI, and Autogen, with the judgement to know when to prompt, when to RAG, and when to fine-tune.",
        "One connected programme — The complete AI lifecycle — owned end to end.",
      ],
      roleEvolution:
        "AI Engineers who build and integrate AI-powered features into products to deliver intelligent user experiences.",
      href: "/programs/advanced-aiml-agentic-ai",
    },
  ],
  features: [
    {
      id: "1",
      title: "AI-Integrated Curriculum",
      description:
        "Every phase is structured around how the best technical teams work today, with AI embedded in how problems are framed, built, and shipped. Updated quarterly.",
      icon: "curriculum",
    },
    {
      id: "2",
      title: "AI Powered Platform",
      description:
        "AI-assisted coding woven into every lab, assignment, and DSA problem with a 24×7 AI Companion that hints, critiques, and pair-programs alongside you.",
      icon: "platform",
    },
    {
      id: "3",
      title: "Lifelong Learning Access",
      description:
        "When the industry shifts, your knowledge shifts with it at no extra cost. You're not buying a snapshot — you're buying a living system.",
      icon: "lifelong",
    },
    {
      id: "4",
      title: "Strong Foundations",
      description:
        "DSA. System design. Engineering judgment. AI makes those fundamentals hit harder — not the other way around. Depth that doesn't expire.",
      icon: "foundations",
    },
  ],
  stories: [
    {
      id: "1",
      name: "Shivam Prakash",
      currentRole: "Computer Scientist",
      currentCompany: "Adobe",
      previousRole: "Backend Engineer",
      previousCompany: "Ericsson",
      hikePercent: 120,
      offersCount: 3,
    },
    {
      id: "2",
      name: "Rajesh Somasundaram",
      currentRole: "ML Ops Engineer-2",
      currentCompany: "NinjaCart",
      previousRole: "Software Engineer - II",
      previousCompany: "HERE Technologies",
      hikePercent: 85,
    },
    {
      id: "3",
      name: "Divyanshu Tanter",
      currentRole: "AI Researcher and Developer",
      currentCompany: "Dassault Systems",
      previousRole: "Data Scientist",
      previousCompany: "Wipro Limited",
      hikePercent: 95,
      offersCount: 4,
      quote:
        "In just 2.5 months of joining Scaler, I not only learned the fundamentals but also advanced-level concepts in Data Science and Machine Learning.",
      quoteAuthor: "Akshat Arora, Data Scientist, Landmark Group",
    },
    {
      id: "4",
      name: "Sayyam Bhandari",
      currentRole: "Data Engineer",
      currentCompany: "Amazon",
      previousRole: "Sr BI Analyst",
      previousCompany: "USEReady INC.",
      hikePercent: 110,
      offersCount: 2,
    },
  ],
  howItWorks: [
    {
      id: "1",
      step: "01",
      title: "AI-first structured curriculum",
      description:
        "Every module reflects how the best engineering and data teams work today with AI-assisted workflows, current interview standards, and the roles companies are hiring for now.",
    },
    {
      id: "2",
      step: "02",
      title: "1:1 mentor support",
      description:
        "Your mentors are active industry professionals, currently employed, currently hiring, currently solving the same problems you will face.",
    },
    {
      id: "3",
      step: "03",
      title: "Projects, AI labs, and evaluated practice",
      description:
        "Projects land module by module, tied to real business cases and interview-ready builds. The distance between learning and application is zero.",
    },
    {
      id: "4",
      step: "04",
      title: "Scaler-built preparation products",
      description:
        "Scaler's own coding platform, terminal-based judges, and AI mock interviews are built in-house designed around exactly the way technical hiring works today.",
    },
    {
      id: "5",
      step: "05",
      title: "Backed by a Strong Tech Community",
      description:
        "Structured check-ins, career support, and exclusive access to 1,00,000+ Scaler alumni keep you moving long after the program ends.",
    },
    {
      id: "6",
      step: "06",
      title: "Learning never ends",
      description:
        "Live sessions, regular curriculum updates, and lifetime access to recorded content mean you remain current as the industry moves.",
    },
  ],
  stats: [
    {
      id: "1",
      value: "94",
      suffix: "%",
      label: "Career transition rate for the assessed 2024 Academy cohort",
    },
    {
      id: "2",
      value: "21.6",
      suffix: " LPA",
      label: "Overall median CTC post-Scaler, up from ₹9 LPA pre-Scaler",
    },
    {
      id: "3",
      value: "126",
      suffix: "%",
      label: "Median hike in CTC for learners who completed the program",
    },
    {
      id: "4",
      value: "33.9",
      suffix: " LPA",
      label: "Median CTC for the top 25% of the assessed cohort",
    },
  ],
  podcasts: [
    {
      id: "1",
      title: "Coding Isn't Enough to Build Great Products",
      guest: "Akhil Gupta",
      role: "Founder Insights, @NoBrokerOfficial",
    },
    {
      id: "2",
      title: "The Engineer of 2026 Will Look Very Different",
      guest: "Albert Strasheim",
      role: "CTO @ Rippling",
    },
    {
      id: "3",
      title: "Building AI Products That Actually Work",
      guest: "Gaurav Toshniwal",
      role: "Founder @Sherlocks.ai",
    },
    {
      id: "4",
      title: "How Tech Drives Business Outcomes",
      guest: "Saurabh Mittal",
      role: "CTO @PiramalFinance",
    },
  ],
  blogPosts: [
    {
      id: "1",
      title: "AI Agent Frameworks: What It Is & How It Works",
      author: "Agnish Rawat",
      readTime: "20 min read",
      slug: "ai-agent-frameworks",
    },
    {
      id: "2",
      title: "Will AI Replace Software Engineers? Truth, Opinions and Career Impact",
      author: "Team Scaler",
      readTime: "14 min read",
      slug: "will-ai-replace-software-engineers",
    },
    {
      id: "3",
      title: "SQL Roadmap 2026: Learning Path, Career Roles and Tools to Master",
      author: "Tushar Bisht",
      readTime: "14 min read",
      slug: "sql-roadmap-2026",
    },
    {
      id: "4",
      title: "Top Generative AI Projects to Build in 2026 to Get You Hired",
      author: "Team Scaler",
      readTime: "19 min read",
      slug: "top-generative-ai-projects-2026",
    },
  ],
  news: [
    {
      id: "1",
      title: "Google for Startups and Scaler launch AI skilling program for Indian founders",
      date: "10th April, 2026",
    },
    {
      id: "2",
      title: "Scaler School of Technology Student Becomes Only Indian to Join Apple Developer Academy, Bali",
      date: "2nd May, 2025",
    },
    {
      id: "3",
      title: "IIT Roorkee and Scaler Sign MOU to launch Advanced AI-Focused Programs",
      date: "19th March, 2026",
    },
  ],
};
