"use client";

import type { KeyboardEvent } from "react";
import { useCallback, useEffect, useState } from "react";

type UseDropdownNavigationArgs<T> = {
  items: T[];
  isOpen: boolean;
  onSelect: (item: T) => void;
  onEscape?: () => void;
};

type UseDropdownNavigationResult = {
  highlightedIndex: number;
  setHighlightedIndex: (index: number) => void;
  handleKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
};

export function useDropdownNavigation<T>(
  args: UseDropdownNavigationArgs<T>,
): UseDropdownNavigationResult {
  const { items, isOpen, onSelect, onEscape } = args;
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setHighlightedIndex(0);
    }
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (!isOpen || items.length === 0) {
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % items.length);
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setHighlightedIndex((prev) => (prev - 1 + items.length) % items.length);
        return;
      }

      if (event.key === "Enter") {
        event.preventDefault();
        onSelect(items[highlightedIndex]);
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        onEscape?.();
      }
    },
    [highlightedIndex, isOpen, items, onEscape, onSelect],
  );

  return { highlightedIndex, setHighlightedIndex, handleKeyDown };
}
