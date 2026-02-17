"use client";

import { useId, useRef, useState } from "react";
import { useClickOutside } from "@/hooks/useClickOutside";
import { useDropdownNavigation } from "@/hooks/useDropdownNavigation";
import type { ServiceTypeOption } from "@/lib/mock-data";

type ServiceTypeDropdownProps = {
  value: string;
  onChange: (value: string) => void;
  options: ServiceTypeOption[];
  error?: string;
  disabled?: boolean;
};

export function ServiceTypeDropdown({
  value,
  onChange,
  options,
  error,
  disabled,
}: ServiceTypeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((option) => option.value === value);

  const selectOption = (option: ServiceTypeOption) => {
    onChange(option.value);
    setIsOpen(false);
  };

  const { highlightedIndex, setHighlightedIndex, handleKeyDown } =
    useDropdownNavigation<ServiceTypeOption>({
      items: options,
      isOpen,
      onSelect: selectOption,
      onEscape: () => setIsOpen(false),
    });

  useClickOutside([containerRef], () => setIsOpen(false), isOpen);

  return (
    <div className="flex flex-col gap-1" ref={containerRef}>
      <label htmlFor="service-type-trigger" className="sr-only">
        Service type
      </label>
      <button
        id="service-type-trigger"
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "service-type-error" : undefined}
        className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left text-base text-slate-800 transition hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1086eb] disabled:cursor-not-allowed disabled:opacity-80"
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={(event) => {
          if (!isOpen && ["ArrowDown", "Enter", " "].includes(event.key)) {
            event.preventDefault();
            setIsOpen(true);
            return;
          }

          handleKeyDown(event);
        }}
      >
        <span aria-hidden="true" className="text-slate-500">
          SR
        </span>
        <span className="min-w-0 flex-1 truncate text-slate-700">
          {selectedOption ? (
            <>
              {selectedOption.icon} {selectedOption.label}
            </>
          ) : (
            "A service, a meeting, an offer"
          )}
        </span>
        <span aria-hidden="true" className="text-slate-500">
          v
        </span>
      </button>

      {isOpen ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Service type options"
          className="z-20 max-h-72 overflow-auto rounded-xl border border-slate-200 bg-white py-2 shadow-lg"
          onKeyDown={handleKeyDown}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlightedIndex;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[15px] text-slate-700 transition ${
                  isHighlighted ? "bg-blue-50" : "bg-white"
                } ${isSelected ? "font-semibold text-[#0f66b8]" : "font-medium"}`}
                onClick={() => selectOption(option)}
                onMouseEnter={() => setHighlightedIndex(index)}
              >
                <span aria-hidden="true">{option.icon}</span>
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {error ? (
        <p id="service-type-error" className="text-sm font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
