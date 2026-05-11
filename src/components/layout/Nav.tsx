"use client";

import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";

/**
 * Sticky top nav. Hides on scroll-down, reveals on scroll-up.
 */
export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const lastY = useRef(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false);
      } else if (y > lastY.current + 8) {
        setHidden(true);
      } else if (y < lastY.current - 8) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
      style={{ height: "var(--nav-h)" }}
    >
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#hero" className="text-display text-xl uppercase tracking-tight">
          {profile.name}
        </a>
        <nav>
          <ul className="hidden gap-8 text-xs uppercase tracking-[0.3em] text-muted md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
