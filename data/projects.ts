// data/projects.ts

export interface Skill {
  name: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  image?: string;
  technologies: string[];
  githubLink: string;
  liveLink?: string;
  skills: Skill[];
}

export const projects: Project[] = [
  {
    id: 2,
    title: "Signa Capture",
    description: "A tool to create customized image albums or ID cards with student details. Worked as a frontend engineer, designed UI components, integrated APIs, and refactored and optimized frontend code.",
    category: "Professional Project",
    image: "/pics/ai-liberty91.jpg",
    githubLink: "#",
    technologies: ["React.js", "Node.js", "Express.js", "PostgreSQL", "GraphQL", "Material UI", "Redux"],
    skills: [
      {name: "Frontend Development"},
      { name: "UI Component Design"},
      { name: "API Integration"},
      { name: "Code Refactoring"}
    ]
  },
  {
    id: 3,
    title: "Lago Curators Portal",
    description: "Admin portal for artists to showcase and manage their NFTs on LagoFrame. Frontend engineering and UI design, backend integration for data management.",
    category: "Professional Project",
    image: "/pics/ai-contentoo.jpg",
    githubLink: "#",
    technologies: ["React.js", "Material UI", "GraphQL", "Redux", "Web Crawler"],
    skills: [
      {name: "Frontend Development"},
      { name: "UI Design"},
      { name: "Backend Integration"},
      { name: "Data Management"}
    ]
  },
  {
    id: 7,
    title: "Devigital System Business Website",
    description: "A professional web platform built to showcase Devigital System's services, expertise, and digital solutions. The project focused on enhancing the company's online presence through a user-centric interface, optimized content, and intuitive navigation.",
    category: "Professional Project",
    image: "/pics/react-mokum-taxi.jpg",
    githubLink: "#",
    technologies: ["Next.js", "KeystoneJS", "DigitalOcean", "Material UI", "AWS"],
    skills: [
      {name: "Frontend Development"},
      { name: "CMS Integration"},
      { name: "SEO Optimization"},
      { name: "Deployment"}
    ]
  }
];
