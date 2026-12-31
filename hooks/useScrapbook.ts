
"use client";

import { useEffect, useState } from "react";
import {
  createInitialScrapbook,
} from "@/data/memories";
import type {
  ScrapbookState,
  ScrapbookElement,
} from "@/types/scrapbook";

const withPolaroids = (s: ScrapbookState): ScrapbookState => ({
  ...s,
  months: s.months.map((m) =>
    m.elements.some((e) => e.kind === "polaroid")
      ? m
      : { ...m, elements: [...m.elements, {
          id: `${m.id}-polaroid`, kind: "polaroid" as const, text: `${m.name} 2026 ♡`,
          x: 8, y: 16, width: 24, height: 24, ratio: 0.82, rotation: -4, zIndex: 1,
        }] }
  ),
});

const STORAGE_KEY = "my-2026-scrapbook-v1";

export function useScrapbook() {
  const [state, setState] = useState<ScrapbookState>(
    () => withPolaroids(createInitialScrapbook())
  );

  const [loaded, setLoaded] = useState(false);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved) as ScrapbookState;

        if (
          parsed.version === 1 &&
          Array.isArray(parsed.months)
        ) {
          setState(withPolaroids(parsed));
        }
      }
    } catch (error) {
      console.error("Could not load scrapbook:", error);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setSaveError(false);
    } catch (error) {
      console.error("Could not save scrapbook:", error);
      setSaveError(true);
    }
  }, [state, loaded]);

  const updateMonth = (
    monthId: string,
    callback: (elements: ScrapbookElement[]) => ScrapbookElement[]
  ) => {
    setState((previous) => ({
      ...previous,
      months: previous.months.map((month) =>
        month.id === monthId
          ? {
              ...month,
              elements: callback(month.elements),
            }
          : month
      ),
    }));
  };

  const addElement = (
    monthId: string,
    element: ScrapbookElement
  ) => {
    updateMonth(monthId, (elements) => [
      ...elements,
      element,
    ]);
  };

  const updateElement = (
    monthId: string,
    elementId: string,
    changes: Partial<ScrapbookElement>
  ) => {
    updateMonth(monthId, (elements) =>
      elements.map((element) =>
        element.id === elementId
          ? { ...element, ...changes }
          : element
      )
    );
  };

  const deleteElement = (
    monthId: string,
    elementId: string
  ) => {
    updateMonth(monthId, (elements) =>
      elements.filter((element) => element.id !== elementId)
    );
  };

  const reset = () => {
    setState(withPolaroids(createInitialScrapbook()));
  };

  return {
    state,
    loaded,
    saveError,
    addElement,
    updateElement,
    deleteElement,
    reset,
  };
}
