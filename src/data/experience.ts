export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  status: "active" | "complete";
  highlights: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "medtech",
    company: "Medtech LLC",
    role: "Software Developer",
    period: "December 2025 – Current",
    status: "active",
    highlights: [
      "Odoo development and module customization",
      "POS and reservation system features",
      "Healthcare systems and HL7 integrations",
      "System migration and backend services",
      "React Native mobile development",
      "Production troubleshooting and support",
    ],
    technologies: [
      "Odoo",
      "Python",
      "React Native",
      "HL7",
      "PostgreSQL",
      "REST APIs",
      "POS",
    ],
  },
  {
    id: "silverxis",
    company: "SilverXis Inc.",
    role: "Software Developer",
    period: "September 2024 – April 2026",
    status: "complete",
    highlights: [
      "Full-stack development with Python and Node.js",
      "API integrations and data pipelines",
      "React and TypeScript frontend work",
      "MySQL-backed application features",
      "Performance optimization and debugging",
    ],
    technologies: [
      "Python",
      "Node.js",
      "JavaScript",
      "TypeScript",
      "React",
      "MySQL",
      "APIs",
    ],
  },
  {
    id: "iiht",
    company: "Indian Institute of Hardware Technology",
    role: "Programmer",
    period: "August 2020 – July 2022",
    status: "complete",
    highlights: [
      "Python and Flask backend services",
      "WebSocket and REST API development",
      "React and Bootstrap interfaces",
      "Node.js / Express services with MongoDB",
      "C# CRM dashboard contributions",
    ],
    technologies: [
      "Python",
      "Flask",
      "WebSocket",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "C#",
      "Bootstrap",
    ],
  },
];
