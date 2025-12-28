import { getFirestore } from "firebase/firestore"
import { initializeApp, getApps } from "firebase/app"
import { firebaseConfig } from "@/firebase/firebase"

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApps()[0]

export const db = getFirestore(app)
import { Timestamp } from "firebase/firestore";

export function serializeFirestoreDoc(value) {
  if (value instanceof Timestamp) {
    return value.toMillis(); // or .toDate().toISOString()
  }

  if (Array.isArray(value)) {
    return value.map(serializeFirestoreDoc);
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [
        k,
        serializeFirestoreDoc(v),
      ])
    );
  }

  return value;
}

