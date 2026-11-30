"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { DEFAULT_COMMERCIAL_VALUES } from "@/data/proposal-data";
import type { CommercialValues } from "@/types/proposal";

const STORAGE_KEY = "damac_esg_proposal_commercials_v1";
const STORE_EVENT = "damac-esg-commercials-change";
const SERVER_SNAPSHOT = JSON.stringify(DEFAULT_COMMERCIAL_VALUES);

function subscribe(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(STORE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(STORE_EVENT, onChange);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? SERVER_SNAPSHOT;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return SERVER_SNAPSHOT;
}

function parseValues(raw: string): CommercialValues {
  try {
    const parsed = JSON.parse(raw) as Partial<CommercialValues>;
    return {
      ...DEFAULT_COMMERCIAL_VALUES,
      ...parsed,
    };
  } catch {
    return DEFAULT_COMMERCIAL_VALUES;
  }
}

export function useCommercialFees() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const values = useMemo(() => parseValues(raw), [raw]);

  const updateField = useCallback(
    (field: keyof CommercialValues, value: string) => {
      const current = parseValues(getSnapshot());
      const next: CommercialValues = { ...current, [field]: value };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore browser storage quota errors
      }
      window.dispatchEvent(new Event(STORE_EVENT));
    },
    []
  );

  const clearFields = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, SERVER_SNAPSHOT);
    } catch {
      // Ignore browser storage quota errors
    }
    window.dispatchEvent(new Event(STORE_EVENT));
  }, []);

  return { values, updateField, clearFields };
}
