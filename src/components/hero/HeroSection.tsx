import Link from "next/link";
import { topNavigationLinks } from "@/lib/mock-data";

export function HeroSection() {
  return (
    <section
      className="relative isolate min-h-[260px] overflow-hidden bg-slate-700 sm:min-h-[340px] lg:min-h-[420px]"
      style={{
        backgroundImage: "url('/hero.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute top-4 left-0 z-10 hidden w-full px-6 lg:block">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border border-[#5db5ff] bg-[#1086eb]/70 px-6 py-3 shadow-lg backdrop-blur-[2px]">
          {topNavigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1 text-[13px] font-medium text-white transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white xl:text-[18px]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto flex h-full w-full max-w-6xl items-end px-5 pb-10 sm:px-8 lg:px-10">
        <h1 className="max-w-3xl text-3xl font-extrabold text-white drop-shadow-sm sm:text-4xl lg:text-6xl">
          Marketplace of verified services and wholesale offers - travel, shop,
          and save!
        </h1>
      </div>
    </section>
  );
}
