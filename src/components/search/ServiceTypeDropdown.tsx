"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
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
  const DROPDOWN_OFFSET = 8;
  const VIEWPORT_PADDING = 16;
  const DEFAULT_MAX_HEIGHT = 320;
  const MIN_REQUIRED_SPACE = 180;

  const [isOpen, setIsOpen] = useState(false);
  const [placement, setPlacement] = useState<"top" | "bottom">("bottom");
  const [dropdownMaxHeight, setDropdownMaxHeight] =
    useState(DEFAULT_MAX_HEIGHT);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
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

  const updatePlacement = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) {
      return;
    }

    const triggerRect = trigger.getBoundingClientRect();
    const availableBelow =
      window.innerHeight - triggerRect.bottom - VIEWPORT_PADDING;
    const availableAbove = triggerRect.top - VIEWPORT_PADDING;

    const shouldOpenTop =
      availableBelow < MIN_REQUIRED_SPACE && availableAbove > availableBelow;

    const availableSpace = shouldOpenTop ? availableAbove : availableBelow;
    const nextMaxHeight = Math.max(
      120,
      Math.min(DEFAULT_MAX_HEIGHT, availableSpace - DROPDOWN_OFFSET),
    );

    setPlacement(shouldOpenTop ? "top" : "bottom");
    setDropdownMaxHeight(nextMaxHeight);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    updatePlacement();

    const handleViewportChange = () => {
      updatePlacement();
    };

    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);

    return () => {
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [isOpen, updatePlacement]);

  return (
    <div className="relative" ref={containerRef}>
      <label htmlFor="service-type-trigger" className="sr-only">
        Service type
      </label>
      <button
        ref={triggerRef}
        id="service-type-trigger"
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "form-error-message" : undefined}
        className={`flex h-[72px] w-full items-center gap-2 rounded-xl border bg-[#f0f1f4] px-4 text-left text-base text-slate-800 transition hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1086eb] disabled:cursor-not-allowed disabled:opacity-80 ${
          error ? "border-red-400" : "border-[#d4d6dd]"
        }`}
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
        <Image
          src="/Leading-icon-1.svg"
          alt=""
          width={28}
          height={28}
          aria-hidden="true"
        />
        <span className="min-w-0 flex-1 truncate text-slate-700">
          {selectedOption
            ? selectedOption.label
            : "A service, a meeting, an offer"}
        </span>
        <Image
          src="/Trailing-Elements-1.svg"
          alt=""
          width={24}
          height={24}
          aria-hidden="true"
          className={`${isOpen ? "rotate-180" : ""} transition`}
        />
      </button>

      {isOpen ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Service type options"
          className={`absolute left-0 z-40 w-full overflow-auto rounded-xl border border-[#d4d6dd] bg-[#f0f1f4] py-2 shadow-lg ${
            placement === "top"
              ? "bottom-[calc(100%+8px)]"
              : "top-[calc(100%+8px)]"
          }`}
          style={{ maxHeight: `${dropdownMaxHeight}px` }}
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
                <Image
                  src={option.icon}
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="brightness-0 opacity-65"
                />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
