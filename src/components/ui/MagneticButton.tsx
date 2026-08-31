"use client";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variantClass: Record<Variant, string> = {
  primary: "bg-accent text-bg hover:bg-[#33ddff]",
  secondary:
    "border border-border-strong bg-transparent text-ink hover:border-accent hover:text-accent",
  ghost:
    "border border-transparent text-muted hover:text-ink hover:border-border",
};

interface MagneticButtonProps {
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  type?: "button" | "submit" | "reset";
  variant?: Variant;
  cursorLabel?: "OPEN" | "VIEW" | "LINK";
  className?: string;
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}

/** CTA control — stable hover styles, no magnetic lag. */
export function MagneticButton({
  as = "button",
  href,
  target,
  rel,
  download,
  type = "button",
  variant = "primary",
  cursorLabel,
  className,
  children,
  disabled,
  onClick,
}: MagneticButtonProps) {
  const styles = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm px-5 py-3 text-sm font-medium tracking-wide transition-colors duration-200 ease-out disabled:opacity-60",
    variantClass[variant],
    className,
  );

  if (as === "a" && href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        download={download}
        className={styles}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={styles}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
