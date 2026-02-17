export function HeroSection() {
  return (
    <section
      className="relative isolate min-h-[260px] overflow-hidden rounded-b-2xl bg-slate-700 sm:min-h-[340px] lg:min-h-[420px]"
      style={{
        backgroundImage:
          "linear-gradient(110deg, rgba(9,42,76,.75), rgba(12,116,187,.35)), url('/hero-placeholder.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto flex h-full w-full max-w-6xl items-end px-5 pb-10 sm:px-8 lg:px-10">
        <h1 className="max-w-3xl text-3xl font-extrabold text-white drop-shadow-sm sm:text-4xl lg:text-6xl">
          Marketplace of verified services and wholesale offers - travel, shop,
          and save!
        </h1>
      </div>
    </section>
  );
}
