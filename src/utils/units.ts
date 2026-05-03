import type { WeightUnit } from '../types/units';

export const KG_PER_LB = 0.45359237;

export const kgToLbs = (kg: number): number => kg / KG_PER_LB;
export const lbsToKg = (lbs: number): number => lbs * KG_PER_LB;

const round = (value: number, decimals: number): number => {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
};

export const roundKg = (kg: number): number => round(kg, 2);
export const roundLbs = (lbs: number): number => round(lbs, 1);

export function displayWeight(kg: number, unit: WeightUnit): string {
  if (unit === 'kg') return `${roundKg(kg).toFixed(1)} kg`;
  return `${roundLbs(kgToLbs(kg)).toFixed(1)} lbs`;
}

export function displayWeightValue(kg: number, unit: WeightUnit): number {
  return unit === 'kg' ? roundKg(kg) : roundLbs(kgToLbs(kg));
}

export function parseWeightInput(text: string, unit: WeightUnit): number | null {
  const cleaned = text.trim().replace(',', '.');
  if (cleaned === '') return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0) return null;
  return unit === 'kg' ? roundKg(value) : roundKg(lbsToKg(value));
}
