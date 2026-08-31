export interface SystemModule {
  id: string;
  index: string;
  title: string;
  description: string;
  viz: "enterprise" | "payment" | "healthcare" | "backend" | "mobile";
}

export const systemModules: SystemModule[] = [
  {
    id: "enterprise",
    index: "01",
    title: "Enterprise Applications",
    description:
      "Modular business systems — CRM, operations, and platform workflows that teams actually use.",
    viz: "enterprise",
  },
  {
    id: "payment",
    index: "02",
    title: "Payment & POS Systems",
    description:
      "Checkout, reservations, and transactional flows that stay consistent from UI to ledger.",
    viz: "payment",
  },
  {
    id: "healthcare",
    index: "03",
    title: "Healthcare & Legacy Modernization",
    description:
      "Bridging aging clinical systems with modern services, HL7-aware exchange, and safer migration paths.",
    viz: "healthcare",
  },
  {
    id: "backend",
    index: "04",
    title: "Web & Backend Platforms",
    description:
      "APIs, services, and data layers designed for clarity, integration, and long-term maintenance.",
    viz: "backend",
  },
  {
    id: "mobile",
    index: "05",
    title: "Mobile Applications",
    description:
      "Cross-platform React Native experiences wired to real backend systems.",
    viz: "mobile",
  },
];
