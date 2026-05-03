import { firestore } from './config';
import type { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import type {
  WeightEntry,
  WeightEntryDoc,
  WeightEntryInput,
} from '../../types/weightEntry';

const entriesRef = (uid: string) =>
  firestore().collection('users').doc(uid).collection('weightEntries');

function docToEntry(
  snap: FirebaseFirestoreTypes.QueryDocumentSnapshot<WeightEntryDoc>,
): WeightEntry {
  const data = snap.data();
  return {
    id: snap.id,
    weightKg: data.weightKg,
    date: data.date.toDate(),
    note: data.note,
    createdAt: data.createdAt?.toDate() ?? new Date(),
    updatedAt: data.updatedAt?.toDate() ?? new Date(),
    hasPendingWrites: snap.metadata.hasPendingWrites,
  };
}

export async function addEntry(
  uid: string,
  input: WeightEntryInput,
): Promise<string> {
  const ref = entriesRef(uid).doc();
  const now = firestore.FieldValue.serverTimestamp();
  const payload: Record<string, unknown> = {
    weightKg: input.weightKg,
    date: firestore.Timestamp.fromDate(input.date),
    createdAt: now,
    updatedAt: now,
  };
  if (input.note) payload.note = input.note;
  await ref.set(payload);
  return ref.id;
}

export async function updateEntry(
  uid: string,
  entryId: string,
  input: WeightEntryInput,
): Promise<void> {
  const payload: Record<string, unknown> = {
    weightKg: input.weightKg,
    date: firestore.Timestamp.fromDate(input.date),
    updatedAt: firestore.FieldValue.serverTimestamp(),
  };
  payload.note = input.note ?? firestore.FieldValue.delete();
  await entriesRef(uid).doc(entryId).update(payload);
}

export async function deleteEntry(
  uid: string,
  entryId: string,
): Promise<void> {
  await entriesRef(uid).doc(entryId).delete();
}

export interface EntriesSnapshot {
  entries: WeightEntry[];
  fromCache: boolean;
}

export function subscribeEntries(
  uid: string,
  cb: (snap: EntriesSnapshot) => void,
  onError?: (err: Error) => void,
): () => void {
  return entriesRef(uid)
    .orderBy('date', 'desc')
    .onSnapshot(
      { includeMetadataChanges: true },
      (snap) => {
        const entries = snap.docs.map((d) =>
          docToEntry(
            d as FirebaseFirestoreTypes.QueryDocumentSnapshot<WeightEntryDoc>,
          ),
        );
        cb({ entries, fromCache: snap.metadata.fromCache });
      },
      onError,
    );
}
