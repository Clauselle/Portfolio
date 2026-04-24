export interface Project {
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Crowdfunding Platform",
    description:
      "A full-featured crowdfunding platform enabling users to create, manage, and fund projects with real-time transaction tracking.",
    features: [
      "Project management dashboard",
      "Donation & payment system",
      "User dashboard with analytics",
      "Transaction management",
    ],
    technologies: ["Java", "Spring Boot", "Hibernate", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "#",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management web application with a modern interface for teams to organize and track work efficiently.",
    features: [
      "Task creation & assignment",
      "Team collaboration features",
      "Modern drag-and-drop UI",
      "Real-time updates",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "#",
  },
  {
    title: "Data Dashboard",
    description:
      "An interactive data visualization dashboard with real-time statistics, charts, and comprehensive analytics views.",
    features: [
      "Real-time data visualization",
      "Interactive charts & graphs",
      "Statistical analytics",
      "Export functionality",
    ],
    technologies: ["React", "Recharts", "REST API", "Tailwind CSS"],
    githubUrl: "#",
  },
];