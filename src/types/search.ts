export type SearchFormValues = {
  destination: string;
  serviceType: string;
  dateOfService: string;
};

export type SearchFormErrors = Partial<Record<keyof SearchFormValues, string>>;

export type SearchResultItem = {
  id: string;
  title: string;
  category: string;
  location: string;
  date: string;
  price: string;
};

export type SearchApiRequest = SearchFormValues;

export type SearchApiResponse = {
  ok: boolean;
  message: string;
  results: SearchResultItem[];
};
