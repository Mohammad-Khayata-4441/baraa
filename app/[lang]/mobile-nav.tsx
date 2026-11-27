"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";

export function MobileNav({
  links,
  menuLabel,
  navigationLabel,
}: {
  links: { href: string; label: string }[];
  menuLabel: string;
  navigationLabel: string;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  return (
    <details className="mobile-nav" ref={menu} onKeyDown={(event) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        summary.current?.focus();
      }
    }}>
      <summary aria-label={menuLabel} ref={summary}>
        <Menu className="menu-icon" aria-hidden="true" />
        <X className="close-icon" aria-hidden="true" />
      </summary>
      <nav aria-label={navigationLabel}>
        {links.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => {
            if (menu.current) menu.current.open = false;
          }}>{label}</a>
        ))}
      </nav>
    </details>
  );
}
