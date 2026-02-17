import Image from "next/image";
import Link from "next/link";
import { headerMenuItems } from "@/lib/mock-data";
import { BurgerMenu } from "./BurgerMenu";
import { HeaderSelect } from "./HeaderSelect";

export function Header() {
  return (
    <header className=" bg-[#1086eb] text-white shadow-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-3 py-3 sm:gap-3 sm:px-4 sm:py-4 lg:px-6">
        <Link
          href="/"
          className="mr-auto transition hover:opacity-90"
          aria-label="Azamaza home"
        >
          <Image
            src="/logo.png"
            alt="Azamaza"
            width={210}
            height={42}
            className="h-auto w-[140px] sm:w-[170px] lg:w-[210px]"
            priority
          />
        </Link>

        <Link
          href="/mock/menu/register-business"
          className="hidden rounded-full bg-[#39d353] px-5 py-2 text-sm font-semibold text-[#064e1d] transition hover:brightness-95 md:inline-flex"
        >
          Register your business
        </Link>

        <HeaderSelect
          ariaLabel="Select currency"
          defaultValue="usd"
          variant="currency"
          options={[
            { label: "USD", value: "usd" },
            { label: "EUR", value: "eur" },
            { label: "GBP", value: "gbp" },
          ]}
        />
        <HeaderSelect
          ariaLabel="Select language"
          defaultValue="eng"
          variant="language"
          options={[
            { label: "ENG", value: "eng" },
            { label: "UKR", value: "ukr" },
            { label: "DEU", value: "deu" },
          ]}
        />

        <Link
          href="/mock/menu/become-member"
          className="shrink-0 whitespace-nowrap rounded-full bg-[#f7d728] px-3 py-2 text-[12px] font-semibold text-[#1f3f5b] transition hover:brightness-95 sm:px-6 sm:text-sm"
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
    </header>
  );
}
