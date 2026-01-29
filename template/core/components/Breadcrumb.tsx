"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter((segment) => segment);

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex items-center text-sm text-gray-500 dark:text-gray-400"
    >
      <Link
        href="/"
        className="flex items-center hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
      >
        <Home className="w-4 h-4" />
      </Link>
      {segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join("/")}`;
        const isLast = index === segments.length - 1;
        const title = segment
          .replace(/-/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase());

        return (
          <div key={href} className="flex items-center">
            <ChevronRight className="w-4 h-4 mx-2" />
            {isLast ? (
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {title}
              </span>
            ) : (
              <Link
                href={href}
                className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                {title}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
