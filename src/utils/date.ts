import { format, isAfter, startOfDay } from 'date-fns';

export const formatShortDate = (d: Date): string => format(d, 'MMM d');
export const formatLongDate = (d: Date): string => format(d, 'EEE, MMM d, yyyy');
export const formatIsoDate = (d: Date): string => format(d, 'yyyy-MM-dd');

export const isFutureDate = (d: Date): boolean =>
  isAfter(startOfDay(d), startOfDay(new Date()));
