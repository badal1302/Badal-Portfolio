export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const metrics: MetricItem[] = [
  {
    id: "odoo-modules",
    value: 15,
    suffix: "+",
    label: "Odoo modules",
    detail: "Developed and customized for production workflows",
  },
  {
    id: "retrieval",
    value: 20,
    suffix: "%",
    label: "Faster retrieval",
    detail: "Improved data retrieval performance",
  },
  {
    id: "satisfaction",
    value: 30,
    suffix: "%",
    label: "User satisfaction",
    detail: "Measured improvement in user satisfaction",
  },
  {
    id: "engagement",
    value: 25,
    suffix: "%",
    label: "Engagement lift",
    detail: "Increase in product engagement",
  },
  {
    id: "downtime",
    value: 20,
    suffix: "%",
    label: "Less downtime",
    detail: "Reduction in system downtime",
  },
];
