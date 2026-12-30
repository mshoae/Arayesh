import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, className, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? "h-5 w-5"}
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
    </IconBase>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M5 12h14m0 0-6 6m6-6-6-6" />
    </IconBase>
  );
}

export function Sparkle(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m12 2.5 1.9 6.6 6.6 1.9-6.6 1.9L12 19.5l-1.9-6.6L3.5 11l6.6-1.9L12 2.5Z" />
      <path d="m19 16 .7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16Z" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function Scissors(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="6" cy="6" r="2.6" />
      <circle cx="6" cy="18" r="2.6" />
      <path d="M8.3 7.8 20 18M8.3 16.2 20 6" />
    </IconBase>
  );
}

export function Palette(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2.2-.9 2.2-1.9 0-1.3-.9-1.7-.9-2.6 0-.8.7-1.5 1.6-1.5h1.7a4.3 4.3 0 0 0 4.4-4.3C21 6.2 17 3 12 3Z" />
      <circle cx="7.6" cy="11.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="9.8" cy="7.4" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="7.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="17" cy="10.4" r="1" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function Wand(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m4 20 11-11" />
      <path d="m13.5 5.5 5 5" />
      <path d="m17 2.8.8 2.2 2.2.8-2.2.8L17 8.8l-.8-2.2L14 5.8l2.2-.8L17 2.8Z" />
      <path d="m6.5 4.5.4 1.1 1.1.4-1.1.4L6.5 7.5l-.4-1.1-1.1-.4 1.1-.4.4-1.1Z" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function Calendar(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </IconBase>
  );
}

export function Clock(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </IconBase>
  );
}

export function Check(props: IconProps) {
  return (
    <IconBase strokeWidth={2.1} {...props}>
      <path d="m5 12.5 4.2 4.2L19 6.8" />
    </IconBase>
  );
}

export function CircleCheck(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.2 2.7 2.7 5.5-5.6" />
    </IconBase>
  );
}

export function Users(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M15.5 20v-1.5a4 4 0 0 0-4-4H6.5a4 4 0 0 0-4 4V20" />
      <circle cx="9" cy="7.5" r="3.5" />
      <path d="M17 11.2a3.4 3.4 0 0 0 0-6.6M21.5 20v-1.5a4 4 0 0 0-3-3.85" />
    </IconBase>
  );
}

export function User(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </IconBase>
  );
}

export function GraduationCap(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m2.5 9.5 9.5-5 9.5 5-9.5 5-9.5-5Z" />
      <path d="M6.5 11.4V16c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.6" />
      <path d="M21.5 9.5v6" />
    </IconBase>
  );
}

export function Shield(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3 5 6v5.2c0 4.4 2.9 8.3 7 9.8 4.1-1.5 7-5.4 7-9.8V6l-7-3Z" />
      <path d="m9 12 2.1 2.1 3.9-4.1" />
    </IconBase>
  );
}

export function Menu(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </IconBase>
  );
}

export function X(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </IconBase>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  );
}

export function Compass(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </IconBase>
  );
}

export function Lock(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="4.5" y="10" width="15" height="10.5" rx="3" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10M12 14.5v2" />
    </IconBase>
  );
}

export function Home(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m3.5 10.5 8.5-7 8.5 7V20a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1v-9.5Z" />
    </IconBase>
  );
}

export function Leaf(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M11 20A7 7 0 0 1 4 13c0-6 5-9 16-9 0 11-3 16-9 16Z" />
      <path d="M4 20c3-5 6-8 11-11" />
    </IconBase>
  );
}

export function Info(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.8v.2" />
    </IconBase>
  );
}

export function Phone(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6.2 3.5h2.9l1.5 4-2 1.5a12 12 0 0 0 6.4 6.4l1.5-2 4 1.5v2.9a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.2 5.7a2 2 0 0 1 2-2.2Z" />
    </IconBase>
  );
}

export function Mail(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="m4 7.5 8 6 8-6" />
    </IconBase>
  );
}

export function MapPin(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </IconBase>
  );
}

export function Ticket(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h13A2.5 2.5 0 0 1 21 8.5v1a2.5 2.5 0 0 0 0 5v1a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 15.5v-1a2.5 2.5 0 0 0 0-5v-1Z" />
      <path d="M14 6v12" strokeDasharray="2 2.5" />
    </IconBase>
  );
}

export function Armchair(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6 10V7.5a2.5 2.5 0 0 1 5 0V10M13 10V7.5a2.5 2.5 0 0 1 5 0V10" />
      <path d="M4 10.5a2 2 0 0 1 2 2V15h12v-2.5a2 2 0 1 1 4 0V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2Z" />
      <path d="M6 19v1.5M18 19v1.5" />
    </IconBase>
  );
}

export function Refresh(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 11.5a8 8 0 1 0-1.7 6" />
      <path d="M20 5.5v6h-6" />
    </IconBase>
  );
}

export function LogOut(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4H9" />
      <path d="M15 16.5 19.5 12 15 7.5M19.5 12H9" />
    </IconBase>
  );
}

export function MessageSquare(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 15.5a2.5 2.5 0 0 1-2.5 2.5H8l-4 3V5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5Z" />
    </IconBase>
  );
}
