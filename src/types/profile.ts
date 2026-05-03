import type { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import type { WeightUnit } from './units';

export interface Profile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  heightCm?: number;
  targetWeightKg?: number;
  preferredUnit: WeightUnit;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProfileDoc {
  displayName: string;
  email: string;
  photoURL?: string;
  heightCm?: number;
  targetWeightKg?: number;
  preferredUnit: WeightUnit;
  createdAt: FirebaseFirestoreTypes.Timestamp;
  updatedAt: FirebaseFirestoreTypes.Timestamp;
}

export interface ProfileInput {
  displayName?: string;
  heightCm?: number;
  targetWeightKg?: number;
  preferredUnit?: WeightUnit;
}
