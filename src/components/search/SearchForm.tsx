"use client";

import { useState } from "react";
import { serviceTypeOptions } from "@/lib/mock-data";
import { validateSearchValues } from "@/lib/validation";
import type {
  SearchApiResponse,
  SearchFormErrors,
  SearchFormValues,
  SearchResultItem,
} from "@/types/search";
import { DateField } from "./DateField";
import { DestinationField } from "./DestinationField";
import { SearchResults } from "./SearchResults";
import { ServiceTypeDropdown } from "./ServiceTypeDropdown";

const initialValues: SearchFormValues = {
  destination: "",
  serviceType: "",
  dateOfService: "",
};

type SubmitState = "idle" | "loading" | "success" | "error";

export function SearchForm() {
  const [values, setValues] = useState<SearchFormValues>(initialValues);
  const [errors, setErrors] = useState<SearchFormErrors>({});
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState<string>("");
  const [results, setResults] = useState<SearchResultItem[]>([]);

  const setValue = <K extends keyof SearchFormValues>(
    key: K,
    value: SearchFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateSearchValues(values);
    const hasValidationErrors = Object.values(validationErrors).some(Boolean);

    if (hasValidationErrors) {
      setErrors(validationErrors);
      setState("error");
      setMessage("Please fill all required fields correctly.");
      setResults([]);
      return;
    }

    setState("loading");
    setMessage("");

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as SearchApiResponse;

      if (!response.ok || !data.ok) {
        throw new Error(data.message || "Search failed.");
      }

      setState("success");
      setMessage(data.message);
      setResults(data.results);
      setErrors({});
    } catch (error) {
      setState("error");
      setResults([]);
      const fallback = "Unexpected error. Please try again.";
      setMessage(error instanceof Error ? error.message : fallback);
    }
  };

  return (
    <section className="mt-6 space-y-4" aria-labelledby="search-title">
      <h2 id="search-title" className="sr-only">
        Search form
      </h2>

      <form onSubmit={onSubmit} className="space-y-2">
        <div className="grid gap-1 rounded-2xl border-4 border-[#f0d728] bg-[#f0d728] p-0.5 xl:grid-cols-[1.2fr_1.2fr_1.2fr_1.1fr]">
          <DestinationField
            value={values.destination}
            onChange={(value) => setValue("destination", value)}
            error={errors.destination}
            disabled={state === "loading"}
          />

          <ServiceTypeDropdown
            value={values.serviceType}
            onChange={(value) => setValue("serviceType", value)}
            options={serviceTypeOptions}
            error={errors.serviceType}
            disabled={state === "loading"}
          />

          <DateField
            value={values.dateOfService}
            onChange={(value) => setValue("dateOfService", value)}
            error={errors.dateOfService}
            disabled={state === "loading"}
          />

          <button
            type="submit"
            disabled={state === "loading"}
            className="h-[72px] rounded-xl bg-[#1086eb] px-5 text-lg font-semibold text-white transition hover:bg-[#0f76ce] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {state === "loading" ? "Searching..." : "Search"}
          </button>
        </div>

        {Object.keys(errors).length > 0 ? (
          <p
            id="form-error-message"
            className="text-sm font-medium text-red-600"
            role="alert"
          >
            {errors.destination || errors.serviceType || errors.dateOfService}
          </p>
        ) : null}
      </form>

      {message ? (
        <p
          className={`rounded-xl px-4 py-3 text-sm font-medium ${
            state === "success"
              ? "border border-green-200 bg-green-50 text-green-700"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
          role={state === "error" ? "alert" : "status"}
        >
          {message}
        </p>
      ) : null}

      {state === "success" ? <SearchResults items={results} /> : null}
    </section>
  );
}
