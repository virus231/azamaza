"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { HeaderMenuItem } from "@/lib/mock-data";

type BurgerMenuProps = {
  items: HeaderMenuItem[];
};

export function BurgerMenu({ items }: BurgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside([containerRef], closeMenu, isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeMenu, isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        aria-expanded={isOpen}
        aria-controls="header-burger-menu"
        aria-label="Open user menu"
      >
        <span className="sr-only">Menu</span>
        <span className="flex h-4 w-4 flex-col items-center justify-between">
          <span className="h-0.5 w-4 rounded bg-current" />
          <span className="h-0.5 w-4 rounded bg-current" />
          <span className="h-0.5 w-4 rounded bg-current" />
        </span>
        <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-semibold text-white">
          3
        </span>
      </button>

      {isOpen ? (
        <div
          id="header-burger-menu"
          className="absolute top-12 right-0 z-30 w-72 overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-xl"
          role="menu"
          aria-label="Header menu"
        >
          <ul className="divide-y divide-slate-200">
            {items.map((item) => (
              <li key={item.id} className="bg-white">
                <Link
                  href={item.href}
                  className="flex items-center justify-between px-4 py-3 text-[15px] font-medium text-blue-700 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-semibold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
