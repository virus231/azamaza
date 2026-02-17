import Image from "next/image";
import Link from "next/link";
import type { CategoryItem } from "@/lib/mock-data";

type CategoriesSectionProps = {
  items: CategoryItem[];
};

export function CategoriesSection({ items }: CategoriesSectionProps) {
  const iconScaleBySlug: Record<string, string> = {
    fueling: "scale-[0.82]",
    "referral-program": "scale-[0.86]",
    coupon: "scale-[0.9]",
  };

  return (
    <section aria-labelledby="service-categories" className="mt-6">
      <h2 id="service-categories" className="sr-only">
        Service categories
      </h2>

      <div className="flex flex-wrap gap-3">
        {items.map((category) => (
          <Link
            key={category.id}
            href={`/mock/category/${category.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#1086eb] bg-white px-4 py-2 text-sm font-semibold text-[#0f66b8] transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1086eb] sm:gap-3 sm:px-5 sm:text-base"
          >
            <span className="relative inline-flex h-6 w-6 shrink-0 items-center justify-center">
              <Image
                src={category.icon}
                alt=""
                fill
                sizes="24px"
                aria-hidden="true"
                className={`object-contain [filter:brightness(0)_saturate(100%)_invert(35%)_sepia(93%)_saturate(2048%)_hue-rotate(193deg)_brightness(92%)_contrast(94%)] ${
                  iconScaleBySlug[category.slug] ?? "scale-100"
                }`}
              />
            </span>
            <span>{category.label}</span>
          </Link>
        ))}

        <Link
          href="/mock/category/all"
          className="inline-flex items-center gap-2 rounded-full bg-[#1086eb] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0c70c3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1086eb] sm:text-base"
        >
          <Image
            src="/grid.svg"
            alt=""
            width={14}
            height={14}
            aria-hidden="true"
          />
          <span>All</span>
        </Link>
      </div>
    </section>
  );
}
