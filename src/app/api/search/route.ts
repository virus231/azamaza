import { NextResponse } from "next/server";
import { getMockSearchResults } from "@/lib/mock-data";
import { validateSearchValues } from "@/lib/validation";
import type { SearchApiRequest, SearchApiResponse } from "@/types/search";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SearchApiRequest;
    const errors = validateSearchValues(body);

    if (Object.values(errors).some(Boolean)) {
      return NextResponse.json<SearchApiResponse>(
        {
          ok: false,
          message: "Validation failed. Please check your input fields.",
          results: [],
        },
        { status: 400 },
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 700));

    const results = getMockSearchResults(body);

    return NextResponse.json<SearchApiResponse>({
      ok: true,
      message: `Found ${results.length} mock offer${results.length === 1 ? "" : "s"}.`,
      results,
    });
  } catch {
    return NextResponse.json<SearchApiResponse>(
      {
        ok: false,
        message: "Server error while processing request.",
        results: [],
      },
      { status: 500 },
    );
  }
}
