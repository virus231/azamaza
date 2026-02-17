import Link from "next/link";

type MockPageProps = {
  params: Promise<{ slug?: string[] }>;
};

export default async function MockPage({ params }: MockPageProps) {
  const { slug = [] } = await params;
  const path = slug.join("/") || "home";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-start justify-center gap-4 px-5 py-16">
      <p className="rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
        Mock destination
      </p>
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        You opened: /mock/{path}
      </h1>
      <p className="max-w-xl text-slate-600">
        This page is intentionally a placeholder. The task required clickable
        navigation to fake URLs without implementing the blue-frame screens.
      </p>
      <Link
        href="/"
        className="rounded-full bg-[#1086eb] px-5 py-2 font-semibold text-white transition hover:bg-[#0f66b8]"
      >
        Back to main page
      </Link>
    </main>
  );
}
