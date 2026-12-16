import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const required = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
const missing = Object.entries(required).filter(([, value]) => !value).map(([key]) => key);
if (missing.length) {
  throw new Error("Missing Firebase client configuration: " + missing.join(", ") + ". Set the NEXT_PUBLIC_FIREBASE_* variables.");
}

export const app = getApps().length ? getApp() : initializeApp(required);
let firestore: ReturnType<typeof getFirestore> | null = null;
let authClient: ReturnType<typeof getAuth> | null = null;

export function getDb() {
  if (typeof window === "undefined") throw new Error("Use Firebase Admin SDK for server-side Firestore access.");
  if (!firestore) firestore = getFirestore(app);
  return firestore;
}
export const db = new Proxy({} as ReturnType<typeof getFirestore>, {
  get(_target, prop: keyof ReturnType<typeof getFirestore>) { return getDb()[prop]; },
});
export function getAuthClient() {
  if (typeof window === "undefined") throw new Error("Firebase Auth client SDK is browser-only.");
  if (!authClient) authClient = getAuth(app);
  return authClient;
}
export const auth = new Proxy({} as ReturnType<typeof getAuth>, {
  get(_target, prop: keyof ReturnType<typeof getAuth>) { return getAuthClient()[prop]; },
});
