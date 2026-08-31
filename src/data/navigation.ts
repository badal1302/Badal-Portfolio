export interface NavItem {
  id: string;
  index: string;
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { id: "home", index: "00", label: "HOME", href: "#home" },
  { id: "journey", index: "01", label: "JOURNEY", href: "#journey" },
  { id: "systems", index: "02", label: "SYSTEMS", href: "#systems" },
  { id: "work", index: "03", label: "WORK", href: "#work" },
  { id: "stack", index: "04", label: "STACK", href: "#stack" },
  { id: "metrics", index: "05", label: "METRICS", href: "#metrics" },
  { id: "about", index: "07", label: "ABOUT", href: "#about" },
  { id: "contact", index: "08", label: "CONTACT", href: "#contact" },
];
