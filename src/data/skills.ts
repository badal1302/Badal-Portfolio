export interface SkillNode {
  id: string;
  name: string;
  usage: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  nodes: SkillNode[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "LANGUAGES",
    nodes: [
      { id: "python", name: "Python", usage: "Backend services, Odoo, APIs, automation, data work." },
      { id: "csharp", name: "C#", usage: "CRM dashboards and .NET-adjacent application work." },
      { id: "java", name: "Java", usage: "Academic and foundational systems coursework." },
      { id: "javascript", name: "JavaScript", usage: "Web clients, Node services, integrations." },
      { id: "typescript", name: "TypeScript", usage: "Typed React apps and maintainable frontend systems." },
      { id: "html", name: "HTML", usage: "Semantic structure for production interfaces." },
      { id: "css", name: "CSS", usage: "Layout systems, responsive UI, visual polish." },
      { id: "ruby", name: "Ruby", usage: "Scripting and secondary language familiarity." },
    ],
  },
  {
    id: "frontend",
    label: "FRONTEND",
    nodes: [
      { id: "react", name: "React", usage: "SPA interfaces, dashboards, and product UIs." },
      { id: "angular", name: "Angular", usage: "Enterprise-style frontend patterns when required." },
      { id: "vue", name: "Vue", usage: "Lightweight interactive frontends." },
      { id: "bootstrap", name: "Bootstrap", usage: "Rapid UI scaffolding for internal tools." },
      { id: "jquery", name: "jQuery", usage: "Legacy UI enhancement and maintenance." },
      { id: "vite", name: "Vite", usage: "Fast frontend tooling and modern builds." },
    ],
  },
  {
    id: "backend",
    label: "BACKEND",
    nodes: [
      { id: "nodejs", name: "Node.js", usage: "API services and real-time backends." },
      { id: "express", name: "Express", usage: "REST APIs and middleware pipelines." },
      { id: "django", name: "Django", usage: "Structured Python web applications." },
      { id: "flask", name: "Flask", usage: "Lightweight APIs and service endpoints." },
      { id: "aspnet", name: "ASP.NET", usage: ".NET web services and application layers." },
      { id: "laravel", name: "Laravel", usage: "PHP application patterns when needed." },
      { id: "blazor", name: "Blazor", usage: "Interactive .NET UI surfaces." },
    ],
  },
  {
    id: "database",
    label: "DATABASE / DATA",
    nodes: [
      { id: "postgresql", name: "PostgreSQL", usage: "Primary relational store for Odoo and apps." },
      { id: "mongodb", name: "MongoDB", usage: "Document-oriented services and prototypes." },
      { id: "mysql", name: "MySQL", usage: "Application databases and reporting queries." },
      { id: "oracle", name: "Oracle", usage: "Legacy healthcare and enterprise data systems." },
      { id: "sql", name: "SQL", usage: "Query design, optimization, and reporting." },
    ],
  },
  {
    id: "cloud",
    label: "CLOUD / DEVOPS",
    nodes: [
      { id: "aws", name: "AWS", usage: "Cloud services and deployment environments." },
      { id: "azure", name: "Azure", usage: "Cloud infrastructure and platform services." },
      { id: "kubernetes", name: "Kubernetes", usage: "Container orchestration familiarity." },
      { id: "git", name: "Git", usage: "Daily version control and collaboration." },
      { id: "gitlab", name: "GitLab", usage: "Repos, reviews, and delivery workflows." },
      { id: "linux", name: "Linux", usage: "Servers, shells, and production environments." },
    ],
  },
  {
    id: "platforms",
    label: "PLATFORMS",
    nodes: [
      { id: "odoo", name: "Odoo", usage: "Enterprise modules, POS, reservations, customization." },
      { id: "firebase", name: "Firebase", usage: "Auth, realtime data, and mobile backends." },
      { id: "reactnative", name: "React Native", usage: "Cross-platform iOS and Android apps." },
      { id: "powerbi", name: "Power BI", usage: "Operational reporting and analytics views." },
      { id: "figma", name: "Figma", usage: "UI collaboration and implementation handoff." },
    ],
  },
];
