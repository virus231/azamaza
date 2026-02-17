import { CategoriesSection } from "@/components/categories/CategoriesSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { Header } from "@/components/layout/Header";
import { SearchForm } from "@/components/search/SearchForm";
import { categories } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#ececec] pb-12">
      <Header />
      <HeroSection />

      <main className="mx-auto w-full max-w-6xl px-4 pt-5 sm:px-5 lg:px-6">
        <CategoriesSection items={categories} />
        <SearchForm />
      </main>
    </div>
  );
}
