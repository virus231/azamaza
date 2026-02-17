import Link from "next/link";
import type { CategoryItem } from "@/lib/mock-data";

type CategoriesSectionProps = {
  items: CategoryItem[];
};

export function CategoriesSection({ items }: CategoriesSectionProps) {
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
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#1086eb] bg-white px-4 py-2 text-sm font-semibold text-[#0f66b8] transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1086eb] sm:px-5 sm:text-base"
          >
            <span aria-hidden="true">{category.icon}</span>
            <span>{category.label}</span>
          </Link>
        ))}

        <Link
          href="/mock/category/all"
          className="inline-flex items-center gap-2 rounded-full bg-[#1086eb] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0c70c3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1086eb] sm:text-base"
        >
          <span aria-hidden="true">[]</span>
          <span>All</span>
        </Link>
      </div>
    </section>
  );
}
