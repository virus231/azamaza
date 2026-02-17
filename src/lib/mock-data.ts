import type { SearchFormValues, SearchResultItem } from "@/types/search";

export type CategoryItem = {
  id: string;
  slug: string;
  label: string;
  icon: string;
};

export type ServiceTypeOption = {
  value: string;
  label: string;
  icon: string;
};

export type HeaderMenuItem = {
  id: string;
  label: string;
  href: string;
  badge?: number;
};

export const topNavigationLinks = [
  { label: "How it's work?", href: "/mock/menu/how-it-works" },
  { label: "Our Collections", href: "/mock/menu/collections" },
  { label: "Referral program", href: "/mock/menu/referral-program" },
  { label: "Subscriptions", href: "/mock/menu/subscriptions" },
  { label: "Partner Program", href: "/mock/menu/partner-program" },
  { label: "Contact information", href: "/mock/menu/contact" },
] as const;

export const categories: CategoryItem[] = [
  { id: "1", slug: "marketplaces", label: "Marketplaces", icon: "MK" },
  { id: "2", slug: "taxi", label: "Taxi", icon: "TX" },
  { id: "3", slug: "rent", label: "Rent", icon: "RT" },
  { id: "4", slug: "hotels", label: "Hotels", icon: "HT" },
  { id: "5", slug: "restaurants", label: "Restaurants", icon: "RS" },
  { id: "6", slug: "meet", label: "Meet", icon: "MT" },
  { id: "7", slug: "shops", label: "Shops", icon: "SP" },
  { id: "8", slug: "fueling", label: "Fueling", icon: "FL" },
  { id: "9", slug: "transfer", label: "Transfer", icon: "TR" },
  { id: "10", slug: "coupon", label: "Coupon", icon: "CP" },
  { id: "11", slug: "referral-program", label: "Referral program", icon: "RF" },
  { id: "12", slug: "app-subscription", label: "App Subscription", icon: "AP" },
];

export const serviceTypeOptions: ServiceTypeOption[] = [
  { value: "excursion", label: "Excursion", icon: "EX" },
  { value: "photography", label: "Photography", icon: "PH" },
  { value: "meet", label: "Meet", icon: "MT" },
  { value: "app-subscription", label: "App Subscription", icon: "AP" },
  { value: "fueling", label: "Fueling", icon: "FL" },
  { value: "taxi", label: "Taxi", icon: "TX" },
  { value: "restaurants", label: "Restaurants", icon: "RS" },
  { value: "transfer", label: "Transfer", icon: "TR" },
  { value: "hotels", label: "Hotels", icon: "HT" },
  { value: "marketplaces", label: "Marketplaces", icon: "MK" },
  { value: "coupon", label: "Coupon", icon: "CP" },
  { value: "rent", label: "Rent", icon: "RT" },
  { value: "referral-program", label: "Referral program", icon: "RF" },
];

export const headerMenuItems: HeaderMenuItem[] = [
  { id: "currency", label: "Currency", href: "/mock/menu/currency" },
  { id: "language", label: "Language", href: "/mock/menu/language" },
  {
    id: "messages",
    label: "Your messages",
    href: "/mock/menu/messages",
    badge: 2,
  },
  {
    id: "notifications",
    label: "Your notifications",
    href: "/mock/menu/notifications",
    badge: 1,
  },
  {
    id: "business",
    label: "Business profile",
    href: "/mock/menu/business-profile",
  },
  {
    id: "affiliate",
    label: "Affiliate program",
    href: "/mock/menu/affiliate-program",
  },
  {
    id: "referral",
    label: "Referral program",
    href: "/mock/menu/referral-program",
  },
  {
    id: "popular",
    label: "Popular services",
    href: "/mock/menu/popular-services",
  },
  {
    id: "subscriptions",
    label: "Subscriptions",
    href: "/mock/menu/subscriptions",
  },
  { id: "how", label: "How it's work?", href: "/mock/menu/how-it-works" },
  { id: "about", label: "About Azamaza.com", href: "/mock/menu/about" },
  { id: "privacy", label: "Privacy & cookies", href: "/mock/menu/privacy" },
];

const baseResults: SearchResultItem[] = [
  {
    id: "res-1",
    title: "City transfer premium",
    category: "transfer",
    location: "Antalya",
    date: "2026-03-02",
    price: "$35",
  },
  {
    id: "res-2",
    title: "Sunset photo session",
    category: "photography",
    location: "Bodrum",
    date: "2026-03-03",
    price: "$120",
  },
  {
    id: "res-3",
    title: "Family excursion package",
    category: "excursion",
    location: "Istanbul",
    date: "2026-03-08",
    price: "$75",
  },
  {
    id: "res-4",
    title: "Airport taxi priority",
    category: "taxi",
    location: "Izmir",
    date: "2026-03-09",
    price: "$25",
  },
  {
    id: "res-5",
    title: "Weekend hotel bundle",
    category: "hotels",
    location: "Mersin",
    date: "2026-03-12",
    price: "$210",
  },
];

export function getMockSearchResults(
  values: SearchFormValues,
): SearchResultItem[] {
  const destination = values.destination.trim().toLowerCase();
  const selectedCategory = values.serviceType.trim().toLowerCase();

  return baseResults.filter((item) => {
    const matchesCategory =
      !selectedCategory ||
      item.category.toLowerCase().includes(selectedCategory);

    const matchesDestination =
      !destination ||
      item.location.toLowerCase().includes(destination) ||
      item.title.toLowerCase().includes(destination);

    return matchesCategory && matchesDestination;
  });
}
