export interface ProjectCase {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  problem: string;
  role: string;
  approach: string;
  result: string;
  technologies: string[];
  diagram: "pos" | "healthcare" | "mobile" | "api";
}

export const projects: ProjectCase[] = [
  {
    id: "pos-reservation",
    index: "01",
    title: "Enterprise POS & Reservation Platform",
    subtitle: "Commerce systems that stay in sync",
    problem:
      "Operators needed a unified flow from reservations through checkout, payments, and reporting — without fracturing data across disconnected tools.",
    role: "Built and customized Odoo modules, POS/reservation UI flows, payment integrations, and reporting paths.",
    approach:
      "Layered a reservation and POS interface over Odoo, connected payment gateways, and grounded reporting in a shared database model.",
    result:
      "A production-ready pipeline from customer interaction to payment and operational reporting.",
    technologies: [
      "Python",
      "Odoo",
      "React",
      "PostgreSQL",
      "REST APIs",
      "Payment integrations",
    ],
    diagram: "pos",
  },
  {
    id: "healthcare-modernization",
    index: "02",
    title: "Healthcare System Modernization",
    subtitle: "Legacy to interoperable infrastructure",
    problem:
      "Critical healthcare workflows lived on aging Perl/PHP/Oracle stacks that were hard to extend and harder to integrate with modern clinical systems.",
    role: "Contributed to migration layers, HL7-oriented processing, and modernization of backend services.",
    approach:
      "Introduced a migration layer between legacy systems and modern infrastructure, with structured message handling for clinical data exchange.",
    result:
      "A clearer path from legacy systems toward maintainable, interoperable healthcare software.",
    technologies: ["HL7", "Python", "Oracle", "APIs", "Migration tooling"],
    diagram: "healthcare",
  },
  {
    id: "mobile-platform",
    index: "03",
    title: "Mobile Platform",
    subtitle: "Cross-platform apps backed by real APIs",
    problem:
      "Teams needed native-feeling mobile experiences on iOS and Android without maintaining two entirely separate codebases.",
    role: "Developed React Native features and connected them to backend APIs for production use.",
    approach:
      "Shared React Native UI with platform-aware behavior, talking to REST backends for auth, data, and workflows.",
    result:
      "Shipable mobile surfaces that stay aligned with backend systems.",
    technologies: ["React Native", "iOS", "Android", "Backend APIs"],
    diagram: "mobile",
  },
  {
    id: "api-backend",
    index: "04",
    title: "API & Backend Integration",
    subtitle: "Request pipelines that hold under load",
    problem:
      "Frontends and external platforms needed reliable contracts — gateways, services, and databases that fail loudly and recover cleanly.",
    role: "Designed and implemented API layers, service logic, and database-backed integrations.",
    approach:
      "Frontend → API Gateway → Backend Service → Database / External Platform, with clear REST boundaries and observability-minded debugging.",
    result:
      "Stable integrations with measurable gains in retrieval performance and operational reliability.",
    technologies: [
      "Python",
      "Node.js",
      "Flask",
      "Express",
      "MySQL",
      "PostgreSQL",
      "REST",
    ],
    diagram: "api",
  },
];
