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
  {
    id: "1",
    slug: "marketplaces",
    label: "Marketplaces",
    icon: "/shop-window.svg",
  },
  { id: "2", slug: "taxi", label: "Taxi", icon: "/taxi-front.svg" },
  { id: "3", slug: "rent", label: "Rent", icon: "/repeat.svg" },
  { id: "4", slug: "hotels", label: "Hotels", icon: "/window.svg" },
  { id: "5", slug: "restaurants", label: "Restaurants", icon: "/cup-hot.svg" },
  { id: "6", slug: "meet", label: "Meet", icon: "/people.svg" },
  { id: "7", slug: "shops", label: "Shops", icon: "/shop-window.svg" },
  { id: "8", slug: "fueling", label: "Fueling", icon: "/v3-outlined.svg" },
  { id: "9", slug: "transfer", label: "Transfer", icon: "/repeat.svg" },
  { id: "10", slug: "coupon", label: "Coupon", icon: "/file.svg" },
  {
    id: "11",
    slug: "referral-program",
    label: "Referral program",
    icon: "/globe.svg",
  },
  {
    id: "12",
    slug: "app-subscription",
    label: "App Subscription",
    icon: "/phone.svg",
  },
];

export const serviceTypeOptions: ServiceTypeOption[] = [
  { value: "excursion", label: "Excursion", icon: "/window.svg" },
  { value: "photography", label: "Photography", icon: "/camera.svg" },
  { value: "meet", label: "Meet", icon: "/people.svg" },
  { value: "app-subscription", label: "App Subscription", icon: "/phone.svg" },
  { value: "fueling", label: "Fueling", icon: "/v3-outlined.svg" },
  { value: "taxi", label: "Taxi", icon: "/taxi-front.svg" },
  { value: "restaurants", label: "Restaurants", icon: "/cup-hot.svg" },
  { value: "transfer", label: "Transfer", icon: "/repeat.svg" },
  { value: "hotels", label: "Hotels", icon: "/window.svg" },
  { value: "marketplaces", label: "Marketplaces", icon: "/shop-window.svg" },
  { value: "coupon", label: "Coupon", icon: "/file.svg" },
  { value: "rent", label: "Rent", icon: "/repeat.svg" },
  { value: "referral-program", label: "Referral program", icon: "/globe.svg" },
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
