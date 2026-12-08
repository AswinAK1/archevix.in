import type { ReactNode } from "react";

const icons = {
  arrowRight: <path d="M4 12h16M14 6l6 6-6 6" />,
  arrowLeft: <path d="M20 12H4M10 6l-6 6 6 6" />,
  arrowUp: <path d="M12 20V4M6 10l6-6 6 6" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18Z" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l1 12H4L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  board: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 10h18M7 14h3M7 17h6" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  trendUp: (
    <>
      <path d="M3 17l6-6 4 4 7-8" />
      <path d="M15 7h5v5" />
    </>
  ),
  verified: (
    <>
      <path d="M12 3l2.5 2H18l1 3.5L21 12l-2 3.5L18 19h-3.5L12 21l-2.5-2H6l-1-3.5L3 12l2-3.5L6 5h3.5L12 3Z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  translate: (
    <>
      <path d="M3 5h11M8.5 3v2M11 5c0 4-3.5 7-7 8" />
      <path d="M6 9c1 1.5 2.5 3 4 4" />
      <path d="M12 21l4.5-11L21 21M13.8 17h5.4" />
    </>
  ),
  headset: (
    <>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M19 19a3 3 0 0 1-3 3h-3" />
    </>
  ),
  soundOn: (
    <>
      <path d="M4 9v6h3l5 4V5L7 9H4Z" />
      <path d="M16 9a4 4 0 0 1 0 6" />
      <path d="M18.5 6.5a8 8 0 0 1 0 11" />
    </>
  ),
  pause: <path d="M9 5v14M15 5v14" strokeWidth={2} />,
  play: <path d="M8 5l11 7-11 7V5Z" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  circle: <circle cx="12" cy="12" r="9" />,
  checkbox: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 12l3 3 5-6" />
    </>
  ),
  checkboxEmpty: <rect x="3" y="3" width="18" height="18" rx="2" />,
  personSearch: (
    <>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M4 20a6 6 0 0 1 9-5.2" />
      <circle cx="17.5" cy="15.5" r="3" />
      <path d="M19.8 17.8 22 20" />
    </>
  ),
  cart: (
    <>
      <path d="M2 3h2l2.6 12h12L21 7H6" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </>
  ),
  receiptLong: (
    <>
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2Z" />
      <path d="M9 7h6M9 11h6M9 15h3" />
    </>
  ),
  note: (
    <>
      <path d="M5 3h14v18H5V3Z" />
      <path d="M8 8h8M8 12h8M8 16h4" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2Z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4V5Z" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8h.01" />
    </>
  ),
  box: (
    <>
      <path d="M3 7l9-4 9 4v10l-9 4-9-4V7Z" />
      <path d="M3 7l9 4 9-4M12 11v10" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  badge: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <circle cx="8" cy="11" r="2" />
      <path d="M5 16c.5-1.5 1.6-2 3-2s2.5.5 3 2M14 10h4M14 14h3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3.5 6 8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M5 5l14 14M19 5 5 19" />,
  mic: (
    <>
      <rect x="9" y="3" width="6" height="10" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
    </>
  ),
  speed: (
    <>
      <path d="M4 18a8 8 0 1 1 16 0" />
      <path d="M12 14l4-4" />
      <circle cx="12" cy="14" r="1.5" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

export function Icon({
  name,
  className = "h-5 w-5",
  title,
}: {
  name: IconName;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      {icons[name]}
    </svg>
  );
}
