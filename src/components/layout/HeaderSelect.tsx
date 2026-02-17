"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useClickOutside } from "@/hooks/useClickOutside";

type HeaderSelectOption = {
  label: string;
  value: string;
};

type HeaderSelectProps = {
  ariaLabel: string;
  defaultValue: string;
  options: HeaderSelectOption[];
  variant: "currency" | "language";
};

function CurrencyIcon() {
  return (
    <span className="relative inline-flex h-4 w-6 items-center justify-center rounded-sm border border-white/80">
      <span className="h-1 w-1 rounded-full bg-white/90" />
      <span className="absolute inset-y-1 left-1 w-px rounded-full bg-white/70" />
      <span className="absolute inset-y-1 right-1 w-px rounded-full bg-white/70" />
    </span>
  );
}

function FlagIcon() {
  return (
    <Image src="/eng.svg" alt="" width={16} height={16} aria-hidden="true" />
  );
}

function SelectIcon({ variant }: { variant: HeaderSelectProps["variant"] }) {
  if (variant === "currency") {
    return <CurrencyIcon />;
  }

  return <FlagIcon />;
}

export function HeaderSelect({
  ariaLabel,
  defaultValue,
  options,
  variant,
}: HeaderSelectProps) {
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside([containerRef], close, isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, isOpen]);

  const selectedOption = options.find(
    (option) => option.value === selectedValue,
  );

  return (
    <div className="relative hidden lg:block" ref={containerRef}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 rounded-full px-2 py-1.5 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <SelectIcon variant={variant} />
        <span className="text-[14px] leading-none tracking-[0.02em]">
          {selectedOption?.label}
        </span>
      </button>

      {isOpen ? (
        <div
          role="listbox"
          aria-label={`${ariaLabel} options`}
          className="absolute top-[calc(100%+8px)] left-0 z-30 min-w-[120px] overflow-hidden rounded-xl border border-blue-200 bg-white shadow-xl"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === selectedValue}
              className={`block w-full px-4 py-2 text-left text-sm font-medium transition ${
                option.value === selectedValue
                  ? "bg-blue-50 text-[#0f66b8]"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
              onClick={() => {
                setSelectedValue(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
