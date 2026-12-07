"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { DEFAULT_COMMERCIAL_VALUES } from "@/data/proposal-data";
import type { CommercialValues } from "@/types/proposal";

const STORAGE_KEY = "damac_sustainability_proposal_commercials_v2";
const STORE_EVENT = "damac-sustainability-commercials-change";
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
      packagesCount: parsed.packagesCount === 24 ? 24 : 12,
      currency: parsed.currency === "USD" ? "USD" : "AED",
    };
  } catch {
    return DEFAULT_COMMERCIAL_VALUES;
  }
}

export function parseNumericInput(raw: string): number | null {
  const cleaned = raw.replace(/,/g, "").match(/\d+(\.\d+)?/);
  if (!cleaned) return null;
  const num = Number.parseFloat(cleaned[0]);
  return Number.isFinite(num) ? num : null;
}

export function formatMoney(amount: number, currency: "AED" | "USD"): string {
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
  return `${currency} ${formatted}`;
}

export function useCommercialFees() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const values = useMemo(() => parseValues(raw), [raw]);

  const updateField = useCallback(
    <K extends keyof CommercialValues>(field: K, value: CommercialValues[K]) => {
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

  const totals = useMemo(() => {
    const hourInputs = [
      values.stage1Hours,
      values.stage2Hours,
      values.stage3Hours,
      values.stage4Hours,
      values.stage5Hours,
    ];
    const parsedHours = hourInputs
      .map(parseNumericInput)
      .filter((n): n is number => n !== null);
    const totalHours =
      parsedHours.length > 0
        ? parsedHours.reduce((sum, n) => sum + n, 0)
        : null;

    const amountInputs = [
      values.stage1Amount,
      values.stage2Amount,
      values.stage3Amount,
      values.stage4Amount,
      values.stage5Amount,
    ];
    const parsedAmounts = amountInputs
      .map(parseNumericInput)
      .filter((n): n is number => n !== null);
    const stageSum =
      parsedAmounts.length > 0
        ? parsedAmounts.reduce((sum, n) => sum + n, 0)
        : null;

    const overrideAmount = parseNumericInput(values.packageAmountOverride);
    const packageAmount =
      overrideAmount !== null ? overrideAmount : stageSum;

    const annualTotal =
      packageAmount !== null ? packageAmount * values.packagesCount : null;

    return {
      totalHours,
      stageSum,
      packageAmount,
      annualTotal,
    };
  }, [values]);

  return { values, totals, updateField, clearFields };
}
