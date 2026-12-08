import Image from "next/image";
import Link from "next/link";

export function Logo({
  href = "/",
  compact = false,
  markClassName = "h-8 w-auto",
}: {
  href?: string;
  compact?: boolean;
  markClassName?: string;
}) {
  return (
    <Link
      href={href}
      className="flex shrink-0 items-center gap-gutter-sm py-1 pr-2"
      aria-label="Archevix home"
    >
      <Image
        src="/archevix-mark.svg"
        alt=""
        width={2000}
        height={1587}
        className={`${markClassName} object-contain`}
        priority
        unoptimized
      />
      <span
        className={`font-headline font-semibold uppercase tracking-widest text-on-surface ${
          compact ? "text-[14px]" : "text-title-md"
        }`}
      >
        ARCHEVIX
      </span>
    </Link>
  );
}
