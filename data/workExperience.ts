// data/workExperience.ts
import { FaBriefcase, FaPython, FaDatabase, FaAws, FaReact, FaCode, FaServer } from 'react-icons/fa';
import { SiTypescript, SiNestjs, SiPostgresql, SiGraphql, SiNextdotjs, SiDocker, SiGithubactions, SiVuedotjs, SiDjango, SiMongodb, SiFirebase } from 'react-icons/si';
import React from 'react';

export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface WorkExperience {
  company: string;
  position: string;
  duration: string;
  location?: string;
  year: number;
  description: string[];
  skills: Skill[];
  logo: string;
}

export const workExperiences: WorkExperience[] = [
  {
    company: "Devigital Systems",
    position: "Senior Software Engineer",
    duration: "Jan 2020 – Present",
    location: "Lahore, Pakistan",
    year: 2020,
    description: [
      "Designed, developed, and maintained full-stack web applications using JavaScript, React, Next.js, Node.js, and MongoDB.",
      "Created responsive and dynamic user interfaces with a focus on performance and accessibility.",
      "Developed backend services and RESTful APIs using Express.js and Nest.js, ensuring secure and scalable architecture.",
      "Implemented serverless functions and scheduled tasks using AWS Lambda, and managed infrastructure using AWS CDK.",
      "Integrated third-party APIs and Firebase to enable real-time features such as notifications and data syncing.",
      "Collaborated with cross-functional teams in Agile sprints, including developers, designers, and QA engineers.",
      "Used version control tools (Git) and participated in code reviews to maintain code quality and consistency.",
      "Followed best practices for CI/CD, deployment automation, and cloud-native development.",
      "Worked closely with stakeholders to gather requirements and deliver solutions aligned with business goals.",
    ],
    skills: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaServer },
      { name: "NestJS", icon: SiNestjs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "AWS", icon: FaAws },
      { name: "Firebase", icon: SiFirebase },
    ],
    logo: "https://devigital.com/",
  }
];
