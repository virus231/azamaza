import type { SearchResultItem } from "@/types/search";

type SearchResultsProps = {
  items: SearchResultItem[];
};

export function SearchResults({ items }: SearchResultsProps) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
        No results found. Try changing destination or service type.
      </p>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
          <p className="mt-1 text-sm text-slate-600">
            Category: {item.category}
          </p>
          <p className="text-sm text-slate-600">Location: {item.location}</p>
          <p className="text-sm text-slate-600">Date: {item.date}</p>
          <p className="mt-2 text-base font-bold text-[#1086eb]">
            {item.price}
          </p>
        </article>
      ))}
    </div>
  );
}
