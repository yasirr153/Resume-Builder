import { ResumeData } from '../types';

export const dummyResume: ResumeData = {
  personalInfo: {
    fullName: "Alex Rivera",
    title: "Senior Full-Stack AI Solutions Architect",
    email: "alex.rivera@neuralnexus.io",
    phone: "+1 (555) 309-8472",
    website: "https://neuralnexus.io/alex",
    location: "San Francisco, CA",
    avatarUrl: ""
  },
  summary: "Accomplished Enterprise Solutions Architect with 8+ years of expertise designing globally distributed full-stack systems and integrating state-of-the-art Large Language Models (LLMs). Pioneered zero-latency pipeline orchestrations and accelerated machine learning modeling across massive petabyte-scale cloud ecosystems. Proven track record of driving a 45% reduction in compute overhead while scaling high-throughput APIs for 10M+ active users.",
  experience: [
    {
      id: "exp-1",
      company: "Cognitive Labs AI",
      role: "Lead Systems Architect - LLM Integrations",
      location: "San Francisco, CA",
      startDate: "2024-01",
      endDate: "",
      current: true,
      description: "Direct a cross-functional department of 14 core engineers engineering self-healing infrastructure pipelines hosting open-weights model fine-tuning architectures.\n- Architected high-concurrency middleware parsing 100K requests/sec using Express and Redis caches, driving API response latency down from 480ms to 95ms.\n- Pioneered retrieval-augmented generation (RAG) agent ecosystems yielding a 92% accurate retrieval rate for hybrid enterprise database engines."
    },
    {
      id: "exp-2",
      company: "Aether Stream Dynamics",
      role: "Senior Full-Stack Cloud Engineer",
      location: "Austin, TX",
      startDate: "2021-03",
      endDate: "2023-12",
      current: false,
      description: "Crafted core microservices powering automated SaaS visual assets workflows with high-precision TypeScript interfaces and Node.js servers.\n- Orchestrated scalable Kubernetes clusters on Google Cloud Platform, boosting server-side uptime parameters to 99.991%.\n- Designed responsive WebGL interactive panels and elegant state management hooks under React, elevating daily user engagement session durations by 32%."
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "Stanford University",
      degree: "Master of Science",
      fieldOfStudy: "Computer Science (Artificial Intelligence specialization)",
      location: "Stanford, CA",
      startDate: "2018-09",
      endDate: "2020-06",
      current: false,
      gpa: "3.92 / 4.0"
    },
    {
      id: "edu-2",
      institution: "Massachusetts Institute of Technology",
      degree: "Bachelor of Science",
      fieldOfStudy: "Electrical Engineering & Computer Science",
      location: "Cambridge, MA",
      startDate: "2014-09",
      endDate: "2018-05",
      current: false,
      gpa: "3.88 / 4.0"
    }
  ],
  skills: [
    { id: "sk-1", name: "TypeScript / ESNext", level: "Expert", category: "Languages" },
    { id: "sk-2", name: "Python / PyTorch", level: "Expert", category: "Languages" },
    { id: "sk-3", name: "React 19 / Vite", level: "Expert", category: "Frameworks" },
    { id: "sk-4", name: "Node.js / Express", level: "Expert", category: "Frameworks" },
    { id: "sk-5", name: "Vector Databases (Pinecone / PgVector)", level: "Expert", category: "Databases" },
    { id: "sk-6", name: "Docker / Kubernetes / GCP", level: "Intermediate", category: "DevOps" }
  ],
  projects: [
    {
      id: "proj-1",
      name: "Synapse-V3 Intelligent Analytics Platform",
      role: "Lead Creator & Full Stack Designer",
      description: "A serverless analytics engine linking distributed IoT sensors directly into Gemini semantic categorization layers via low-latency serverless routes.",
      technologies: "Vite, Express, Google GenAI SDK, TailwindCSS, PostgreSQL",
      url: "https://synapse-analytics.dev"
    },
    {
      id: "proj-2",
      name: "Chronos Canvas Engine",
      role: "Core Contributor",
      description: "GPU-accelerated vector drawing canvas capable of handling 50,000+ nodes in reactive environments with live multiplayer drawing support.",
      technologies: "WebGL, TypeScript, React, HTML5 Canvas",
      url: "https://chronos-canvas.io"
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "Google Cloud Professional Cloud Architect",
      issuer: "Google Cloud",
      date: "2024-03",
      url: "https://cloud.google.com/certifications/professional-cloud-architect"
    },
    {
      id: "cert-2",
      name: "AWS Certified Solutions Architect – Professional",
      issuer: "Amazon Web Services",
      date: "2023-08",
      url: "https://aws.amazon.com/certification"
    }
  ],
  languages: [
    { id: "lang-1", name: "English", proficiency: "Native" },
    { id: "lang-2", name: "Spanish", proficiency: "Fluent" }
  ],
  awards: [
    {
      id: "aw-1",
      title: "MIT Hackathon Champion - Best Applied AI Integration",
      issuer: "Massachusetts Institute of Technology",
      date: "2018-02",
      description: "Spearheaded an autonomous assistant linking local offline audio to micro-controllers to guide visually impaired students."
    }
  ],
  references: [
    {
      id: "ref-1",
      name: "Dr. Evelyn Foster",
      role: "VP of Engineering",
      company: "Cognitive Labs AI",
      email: "evelyn.foster@cognitivelabs.ai",
      phone: "+1 (555) 492-3850"
    }
  ]
};
