import type { SearchFormErrors, SearchFormValues } from "@/types/search";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_PATTERN.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime());
}

export function validateSearchValues(
  values: SearchFormValues,
): SearchFormErrors {
  const errors: SearchFormErrors = {};

  if (!values.destination.trim()) {
    errors.destination = "Destination is required.";
  }

  if (!values.serviceType.trim()) {
    errors.serviceType = "Service type is required.";
  }

  if (!values.dateOfService.trim()) {
    errors.dateOfService = "Date of service is required.";
  } else if (!isValidDateString(values.dateOfService)) {
    errors.dateOfService = "Please provide a valid date.";
  }

  return errors;
}
