export type ScreenOptionId =
  | "perfect"
  | "minor-scratches"
  | "cracked"
  | "heavily-damaged";

export type BatteryOptionId = "above-85" | "70-85" | "50-70" | "below-50";

export const SCREEN_OPTIONS: {
  id: ScreenOptionId;
  label: string;
  multiplier: number;
}[] = [
  { id: "perfect", label: "Perfect", multiplier: 1 },
  { id: "minor-scratches", label: "Minor Scratches", multiplier: 0.9 },
  { id: "cracked", label: "Cracked", multiplier: 0.68 },
  { id: "heavily-damaged", label: "Heavily Damaged", multiplier: 0.45 },
];

export const BATTERY_OPTIONS: {
  id: BatteryOptionId;
  label: string;
  multiplier: number;
}[] = [
  { id: "above-85", label: "Above 85%", multiplier: 1 },
  { id: "70-85", label: "70% - 85%", multiplier: 0.93 },
  { id: "50-70", label: "50% - 70%", multiplier: 0.85 },
  { id: "below-50", label: "Below 50%", multiplier: 0.75 },
];

/** Mirrors server-side QuoteController multipliers as an offline fallback. */
export function calculateFallbackEstimate(
  baseResaleValue: number,
  screenMultiplier: number,
  batteryMultiplier: number,
  hasBoxAndCharger: boolean,
  hasBill: boolean,
): number {
  let price = baseResaleValue * screenMultiplier * batteryMultiplier;
  if (!hasBoxAndCharger) price *= 0.94;
  if (!hasBill) price *= 0.95;
  return Math.max(1000, Math.round(price / 50) * 50);
}
