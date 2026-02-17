import Link from "next/link";
import { headerMenuItems, topNavigationLinks } from "@/lib/mock-data";
import { BurgerMenu } from "./BurgerMenu";

export function Header() {
  return (
    <header className="overflow-visible rounded-b-2xl bg-[#1086eb] text-white shadow-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-3 py-4 sm:px-4 lg:px-6">
        <Link
          href="/"
          className="mr-auto text-xl font-bold tracking-tight transition hover:opacity-90"
        >
          * Azamaza.com
        </Link>

        <Link
          href="/mock/menu/register-business"
          className="hidden rounded-full bg-[#39d353] px-5 py-2 text-sm font-semibold text-[#064e1d] transition hover:brightness-95 md:inline-flex"
        >
          Register your business
        </Link>

        <Link
          href="/mock/menu/currency"
          className="hidden items-center rounded-full px-3 py-2 text-sm font-semibold text-white/95 transition hover:bg-white/10 lg:inline-flex"
        >
          USD
        </Link>

        <Link
          href="/mock/menu/language"
          className="hidden items-center rounded-full px-3 py-2 text-sm font-semibold text-white/95 transition hover:bg-white/10 lg:inline-flex"
        >
          ENG
        </Link>

        <Link
          href="/mock/menu/become-member"
          className="rounded-full bg-[#f7d728] px-4 py-2 text-sm font-semibold text-[#1f3f5b] transition hover:brightness-95 sm:px-6"
        >
          Become a member
        </Link>

        <Link
          href="/mock/menu/profile"
          className="hidden h-10 w-10 items-center justify-center rounded-full border-2 border-[#f7d728] bg-white/25 text-sm font-semibold text-white transition hover:bg-white/35 sm:inline-flex"
          aria-label="Open profile"
        >
          AV
        </Link>

        <BurgerMenu items={headerMenuItems} />
      </div>

      <div className="hidden border-t border-white/20 lg:block">
        <nav className="mx-auto flex w-full max-w-6xl items-center gap-2 px-6 py-3">
          {topNavigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
