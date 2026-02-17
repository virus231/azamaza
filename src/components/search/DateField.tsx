type DateFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
};

export function DateField({
  value,
  onChange,
  error,
  disabled,
}: DateFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="dateOfService" className="sr-only">
        Date of service
      </label>
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3">
        <span aria-hidden="true" className="text-slate-500">
          DT
        </span>
        <input
          id="dateOfService"
          name="dateOfService"
          type="date"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent text-base text-slate-800 focus:outline-none"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "date-error" : undefined}
        />
      </div>
      {error ? (
        <p id="date-error" className="text-sm font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
