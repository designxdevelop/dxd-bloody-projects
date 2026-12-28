import type { SVGProps } from "react";

export type IconName =
  | "search"
  | "arrow-up-right"
  | "arrow-right"
  | "arrow-down"
  | "arrow-left"
  | "plus"
  | "close"
  | "menu"
  | "chevron-down"
  | "check"
  | "copy"
  | "external"
  | "code";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
  filled?: boolean;
}

export function Icon({ name, size = 18, filled = false, ...rest }: IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: filled ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: "false" as const,
    ...rest,
  };

  switch (name) {
    case "search":
      return (
        <svg {...common}>
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.6 15.6 4.2 4.2" />
        </svg>
      );
    case "arrow-up-right":
      return (
        <svg {...common}>
          <path d="M7 17 17 7" />
          <path d="M8.5 7H17v8.5" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...common}>
          <path d="M4 12h15" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "arrow-down":
      return (
        <svg {...common}>
          <path d="M12 4v15" />
          <path d="m6 13 6 6 6-6" />
        </svg>
      );
    case "arrow-left":
      return (
        <svg {...common}>
          <path d="M20 12H5" />
          <path d="m11 6-6 6 6 6" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12.5 4.3 4.3L19 7" />
        </svg>
      );
    case "copy":
      return (
        <svg {...common}>
          <rect x="8.5" y="8.5" width="11" height="11" rx="1.5" />
          <path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
        </svg>
      );
    case "external":
      return (
        <svg {...common}>
          <path d="M13 5h6v6" />
          <path d="M19 5 10 14" />
          <path d="M18 14v3.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 17.5v-10A1.5 1.5 0 0 1 6.5 6H10" />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />
        </svg>
      );
    default:
      return null;
  }
}

export function DropMark({ size = 26, ...rest }: { size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.42)}
      viewBox="354 297.48 316 450.54"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d="M 494.75 307.36 A 20 20 0 0 1 529.25 307.36 L 648.24 510 A 158 158 0 1 1 375.76 510 Z" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className="logo" href="#/" aria-label="Blood(y)Projects — home">
      <DropMark size={compact ? 18 : 22} className="logo-drop" />
      <span className="logo-word" aria-hidden="true">
        BLOOD<span className="logo-y">(y)</span>PROJECTS
      </span>
    </a>
  );
}
