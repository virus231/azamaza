import Link from "next/link";
import { topNavigationLinks } from "@/lib/mock-data";

export function HeroSection() {
  return (
    <section
      className="relative isolate min-h-[300px] overflow-hidden bg-slate-700 sm:min-h-[380px] lg:min-h-[560px]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(7,31,58,.12), rgba(0,0,0,.28)), url('/hero.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/10" aria-hidden="true" />

      <div className="absolute top-4 left-0 z-20 hidden w-full px-4 lg:block">
        <nav className="mx-auto flex w-full max-w-[1320px] items-center justify-between rounded-3xl border border-[#5db5ff] bg-[#1086eb]/72 px-8 py-4 shadow-lg backdrop-blur-[1px]">
          {topNavigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1 text-[16px] font-medium text-white transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[300px] w-full max-w-[1320px] items-end px-5 pt-20 pb-10 sm:min-h-[380px] sm:px-8 sm:pt-24 sm:pb-14 lg:min-h-[560px] lg:px-10 lg:pt-34 lg:pb-16">
        <h1 className="max-w-[1080px] text-3xl leading-[1.06] font-extrabold text-white drop-shadow-sm sm:text-5xl lg:text-[56px]">
          Marketplace of verified services and wholesale offers - travel, shop,
          and save!
        </h1>
      </div>
    </section>
  );
}
