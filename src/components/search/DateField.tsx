import Image from "next/image";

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
    <div>
      <label htmlFor="dateOfService" className="sr-only">
        Date of service
      </label>
      <label
        htmlFor="dateOfService"
        className={`flex h-[72px] items-center gap-2 rounded-xl border bg-[#f0f1f4] px-4 ${
          error ? "border-red-400" : "border-[#d4d6dd]"
        }`}
      >
        <Image
          src="/Leading-icon-2.svg"
          alt=""
          width={28}
          height={28}
          aria-hidden="true"
        />
        <input
          id="dateOfService"
          name="dateOfService"
          type="date"
          value={value}
          onFocus={(event) => {
            const input = event.currentTarget;
            if (typeof input.showPicker === "function") {
              input.showPicker();
            }
          }}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent text-base text-slate-800 focus:outline-none"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "form-error-message" : undefined}
        />
        <Image
          src="/Trailing-Elements.svg"
          alt=""
          width={24}
          height={24}
          aria-hidden="true"
        />
      </label>
    </div>
  );
}
