import Link from "next/link";
import { Fragment } from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/** Shared Home-anchored breadcrumb trail used across Steps 1-4 and My Quotes. */
export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#425b50]"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-medium text-[#148c58] transition-colors hover:text-[#004832]"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
          <path d="M10.7 2.3a1 1 0 0 0-1.4 0l-7 7a1 1 0 0 0 1.4 1.4L4 10.4V17a1 1 0 0 0 1 1h3.5a.5.5 0 0 0 .5-.5V14a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v3.5a.5.5 0 0 0 .5.5H15a1 1 0 0 0 1-1v-6.6l.3.3a1 1 0 0 0 1.4-1.4l-7-7Z" />
        </svg>
        <span>Home</span>
      </Link>

      {items.map((item) => (
        <Fragment key={item.label}>
          <span aria-hidden="true" className="text-[#8ba094]">›</span>
          {item.href ? (
            <Link
              href={item.href}
              className="font-medium text-[#148c58] transition-colors hover:text-[#004832]"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-[#2c4338]">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
