import type { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export interface WeightEntry {
  id: string;
  weightKg: number;
  date: Date;
  note?: string;
  createdAt: Date;
  updatedAt: Date;
  hasPendingWrites: boolean;
}

export interface WeightEntryInput {
  weightKg: number;
  date: Date;
  note?: string;
}

export interface WeightEntryDoc {
  weightKg: number;
  date: FirebaseFirestoreTypes.Timestamp;
  note?: string;
  createdAt: FirebaseFirestoreTypes.Timestamp;
  updatedAt: FirebaseFirestoreTypes.Timestamp;
}
