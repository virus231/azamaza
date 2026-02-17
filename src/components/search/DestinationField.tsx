type DestinationFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
};

export function DestinationField({
  value,
  onChange,
  error,
  disabled,
}: DestinationFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="destination" className="sr-only">
        Destination
      </label>
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3">
        <span aria-hidden="true" className="text-slate-500">
          @
        </span>
        <input
          id="destination"
          name="destination"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Destination, city, address"
          className="w-full bg-transparent text-base text-slate-800 placeholder:text-slate-500 focus:outline-none"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "destination-error" : undefined}
        />
      </div>
      {error ? (
        <p id="destination-error" className="text-sm font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
