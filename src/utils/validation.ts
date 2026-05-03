import type { WeightUnit } from '../types/units';
import { isFutureDate } from './date';
import { kgToLbs } from './units';

export const MIN_WEIGHT_KG = 20;
export const MAX_WEIGHT_KG = 500;
export const MAX_NOTE_LENGTH = 500;

export interface FieldError {
  field: 'weight' | 'date' | 'note';
  message: string;
}

export function validateWeightKg(weightKg: number): FieldError | null {
  if (!Number.isFinite(weightKg)) {
    return { field: 'weight', message: 'Enter a valid number' };
  }
  if (weightKg < MIN_WEIGHT_KG || weightKg > MAX_WEIGHT_KG) {
    return {
      field: 'weight',
      message: `Weight must be between ${MIN_WEIGHT_KG}-${MAX_WEIGHT_KG} kg (${kgToLbs(MIN_WEIGHT_KG).toFixed(0)}-${kgToLbs(MAX_WEIGHT_KG).toFixed(0)} lbs)`,
    };
  }
  return null;
}

export function validateDate(date: Date): FieldError | null {
  if (isFutureDate(date)) {
    return { field: 'date', message: 'Date cannot be in the future' };
  }
  return null;
}

export function validateNote(note: string | undefined): FieldError | null {
  if (note && note.length > MAX_NOTE_LENGTH) {
    return {
      field: 'note',
      message: `Note must be under ${MAX_NOTE_LENGTH} characters`,
    };
  }
  return null;
}

export function validateEntry(input: {
  weightKg: number;
  date: Date;
  note?: string;
}): FieldError[] {
  return [
    validateWeightKg(input.weightKg),
    validateDate(input.date),
    validateNote(input.note),
  ].filter((e): e is FieldError => e !== null);
}

// Convenience for the form layer: a single error message keyed by unit-aware bounds.
export function describeBoundsForUnit(unit: WeightUnit): string {
  if (unit === 'kg') return `${MIN_WEIGHT_KG}-${MAX_WEIGHT_KG} kg`;
  return `${kgToLbs(MIN_WEIGHT_KG).toFixed(0)}-${kgToLbs(MAX_WEIGHT_KG).toFixed(0)} lbs`;
}
