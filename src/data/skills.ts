export interface Skill {
  name: string;
  icon?: string;
  level: number; // 0-100
}

export interface SkillCategory {
  title: string;
  color: "primary" | "secondary" | "accent";
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    color: "primary",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 90 },
      { name: "React", level: 85 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    title: "Backend",
    color: "secondary",
    skills: [
      { name: "Python", level: 90 },
      { name: "PHP", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "Java", level: 75 },
    ],
  },
  {
    title: "Base de Données",
    color: "accent",
    skills: [
      { name: "PostgreSQL", level: 92 },
      { name: "MySQL", level: 88 },
      { name: "Database Design", level: 90 },
      { name: "UML Modeling", level: 85 },
    ],
  },
  {
    title: "Autres",
    color: "primary",
    skills: [
      { name: "Git", level: 90 },
      { name: "REST API", level: 88 },
      { name: "Software Architecture", level: 85 },
    ],
  },
];