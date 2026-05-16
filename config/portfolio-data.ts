import { Layout, Server, Smartphone, Terminal } from "lucide-react";

export const portfolioData = {
  hero: {
    greeting: "Hi, I'm",
    name: "Nfoua Eugene Mgba",
    title: "Full Stack Developer",
    description: "Crafting modern, high-performance web and Mobile applications with a focus on user experience and scalable architecture. I transform complex problems into elegant, functional digital solutions.",
    cta: "View My Work",
    secondaryCta: "Contact Me",
  },
  about: {
    title: "About Me",
    description1: "I am a passionate Full Stack Developer with a strong foundation in modern web and mobile technologies . My journey in software development is driven by a curiosity to understand how things work and a desire to build tools that make a difference.",
    description2: "With expertise in both frontend and backend development, I enjoy creating seamless digital experiences that are not only visually stunning but also technically robust. I'm constantly learning and staying up-to-date with the latest industry trends.",
  },
  skills: [
    {
      category: "Frontend",
      icon: Layout,
      items: ["HTML", "CSS", "Reactjs", "Next.js", "Angular", "React native", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
    },
    {
      category: "Backend",
      icon: Server,
      items: ["Node.js", "Nest.js", "Express", "PostgreSQL", "MongoDB", "Websocket", "Prisma"],
    },
    {
      category: "Tools & DevOps",
      icon: Terminal,
      items: ["Git", "Docker", "Vercel", "CI/CD", "Linux"],
    },
    {
      category: "Mobile & Others",
      icon: Smartphone,
      items: ["React Native", "Unit Testing", "REST APIs", "System Design"],
    },
  ],
  projects: [
    {
      title: "E-Learning site",
      description: "A full-featured learning platform with real-time video streaming, secure payments, and an intuitive admin dashboard.",
      image: "/MAAUTECH.png",
      tags: ["Next.js", "TypeScript", "Stripe", "Prisma", "Nest.js", "PostgreSQL", "JWT", "Redux"],
      demo: "#",
      github: "#",
    },
    {
      title: "My Cimencam",
      description: "A platform that provide information about cimencam different products and prices to the public for sales.",
      image: "/MYCIMENCAM.png",
      tags: ["Angular", "Nest.js", "MongoDB"],
      demo: "https://mycimencam.com/",
      github: "https://bitbucket.org/londoteam/mycimencam-website/src?search_id=60c361ea-78b5-4a0a-ad77-c4869fe49a7e",
    },
    {
      title: "Cimencam Logistics(Fluid)",
      description: "A platform for tracking cimencam logistics and managing fleet movement.",
      image: "/FLUID.png",
      tags: ["Ionic", "MongoDB", "Node.js", "Express"],
      demo: "https://app.cimencam-logistique.com/#/home",
      github: "https://bitbucket.org/londoteam/cimencam-logistique-web/src/master/?search_id=24142199-6697-442f-b345-ea7a8d98ab70",
    },
    {
      title: "Mental Health Support Chatbot",
      description: "mobile application chatbot designed for mental health support, specifically tailored to communicate in local dialects",
      image: "/THERAID.png",
      tags: ["React Native", "Node.js", "Express", "PostgreSQL", "Rasa"],
      demo: "#",
      github: "https://github.com/eugene953/TheraAid-Client",
    },
    {
      title: "BCINET",
      description: "A banking web application with secure payments, and an intuitive admin dashboard.",
      image: "/BCINET.png",
      tags: ["Angular", "TypeScript", "Nest.js", "MongoDB"],
      demo: "https://bcinet.bcicongo.com/home",
      github: "https://bitbucket.org/londoteam/banking-bci-website/src/master/?search_id=e79ef68d-e205-4a65-96c9-1c1f490139eb",
    },
  ],
  experience: [
    {
      company: "Tech Innovators",
      role: "Senior Full Stack Developer",
      period: "2022 - Present",
      description: "Leading the development of core web products, mentoring junior developers, and implementing scalable cloud architectures.",
    },
    {
      company: "Digital Solutions Ltd",
      role: "Frontend Developer",
      period: "2020 - 2022",
      description: "Focused on building responsive and accessible user interfaces using React and modern CSS frameworks.",
    },
  ],
  contact: {
    email: "nfouaeugene953@gmail.com",
    phone: "+237 678697513",
    location: "Cameroon",
    socials: [
      { name: "GitHub", url: "https://github.com/eugene953" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/nfoua-eugene-a3a85b296" },
    ],
  },
};
