"use client";

import type { RefObject } from "react";
import { useEffect } from "react";

type EventTargetWithNode = EventTarget & Node;

export function useClickOutside<T extends HTMLElement>(
  refs: Array<RefObject<T | null>>,
  handler: () => void,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const listener = (event: MouseEvent | TouchEvent) => {
      const target = event.target as EventTargetWithNode | null;
      if (!target) {
        return;
      }

      const clickedInside = refs.some((ref) => {
        const element = ref.current;
        return element ? element.contains(target) : false;
      });

      if (!clickedInside) {
        handler();
      }
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [enabled, handler, refs]);
}
