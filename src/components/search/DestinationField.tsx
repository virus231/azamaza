import Image from "next/image";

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
    <div>
      <label htmlFor="destination" className="sr-only">
        Destination
      </label>
      <div
        className={`flex h-[72px] items-center gap-2 rounded-xl border bg-[#f0f1f4] px-4 ${
          error ? "border-red-400" : "border-[#d4d6dd]"
        }`}
      >
        <Image
          src="/Leading-icon.svg"
          alt=""
          width={28}
          height={28}
          aria-hidden="true"
        />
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
          aria-describedby={error ? "form-error-message" : undefined}
        />
        <Image
          src="/Trailing-Elements-1.svg"
          alt=""
          width={24}
          height={24}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
