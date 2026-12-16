/**
 * طبقة خدمات Firestore — تطبيق شَمْسِي
 * توفر دوال مساعدة typed للتعامل مع قاعدة بيانات Firebase Firestore
 */

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  DocumentData,
  QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  AppUser,
  TechnicianProfile,
  SolarCalculation,
  Quote,
  VRSession,
  VisualIdentity,
  QuoteStatus,
} from "@/lib/firestoreSchema";

/** helper لتحويل مستند Firestore إلى كائن معzn */
function docToData<T>(docSnap: QueryDocumentSnapshot<DocumentData>): T {
  return { id: docSnap.id, ...docSnap.data() } as T;
}

/* ============================================================
   1. المستخدمون (users)
   ============================================================ */

/** جلب مستخدم بالمعرف */
export async function getUser(uid: string): Promise<AppUser | null> {
  const docRef = doc(db, "users", uid);
  const snap = await getDoc(docRef);
  if (!snap.exists()) return null;
  return docToData<AppUser>(snap);
}

/** إنشاء أو تحديث مستخدم */
export async function setUser(uid: string, data: Partial<AppUser>) {
  const docRef = doc(db, "users", uid);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/* ============================================================
   2. حسابات الأحمال (solar_calculations)
   ============================================================ */

/** حفظ نتيجة حساب أحمال جديد */
export async function saveSolarCalculation(
  calc: Omit<SolarCalculation, "id" | "createdAt">
) {
  const docRef = await addDoc(collection(db, "solar_calculations"), {
    ...calc,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

/** جلب حسابات الأحمال لمستخدم معين (الأحدث أولاً) */
export async function getUserSolarCalculations(
  userId: string,
  maxResults = 50
): Promise<SolarCalculation[]> {
  const q = query(
    collection(db, "solar_calculations"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(maxResults)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => docToData<SolarCalculation>(d));
}

/* ============================================================
   3. عروض الأسعار (quotes)
   ============================================================ */

/** إنشاء طلب عرض سعر جديد */
export async function createQuote(
  data: Omit<Quote, "id" | "createdAt" | "updatedAt">
) {
  const docRef = await addDoc(collection(db, "quotes"), {
    ...data,
    status: "pending",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

/** جلب عروض الأسعار لمستخدم (عميل أو فني) */
export async function getQuotesByUser(
  userId: string,
  role: "user" | "technician"
): Promise<Quote[]> {
  const field = role === "user" ? "userId" : "technicianId";
  const q = query(
    collection(db, "quotes"),
    where(field, "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => docToData<Quote>(d));
}

/** جلب جميع طلبات العروض pending (للفنيين للاستعراض) */
export async function getPendingQuotes(): Promise<Quote[]> {
  const q = query(
    collection(db, "quotes"),
    where("status", "==", "pending"),
    where("technicianId", "==", null),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => docToData<Quote>(d));
}

/** تحديث حالة عرض السعر */
export async function updateQuoteStatus(
  quoteId: string,
  status: QuoteStatus,
  updates: Partial<Quote> = {}
) {
  const docRef = doc(db, "quotes", quoteId);
  await updateDoc(docRef, {
    status,
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

/* ============================================================
   4. جلسات الواقع الافتراضي (vr_sessions)
   ============================================================ */

/** حفظ جلسة تدريب VR جديدة */
export async function saveVRSession(
  session: Omit<VRSession, "id" | "createdAt">
) {
  const docRef = await addDoc(collection(db, "vr_sessions"), {
    ...session,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

/** جلب جلسات VR لمتدرب معين */
export async function getUserVRSessions(
  userId: string,
  maxResults = 20
): Promise<VRSession[]> {
  const q = query(
    collection(db, "vr_sessions"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(maxResults)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => docToData<VRSession>(d));
}

/* ============================================================
   5. الهوية البصرية (visual_identity)
   ============================================================ */

/** جلب إعدادات الهوية البصرية */
export async function getVisualIdentity(): Promise<VisualIdentity | null> {
  const q = query(collection(db, "visual_identity"), limit(1));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return docToData<VisualIdentity>(snap.docs[0]);
}

/** تحديث إعدادات الهوية البصرية */
export async function setVisualIdentity(data: Partial<VisualIdentity>) {
  const q = query(collection(db, "visual_identity"), limit(1));
  const snap = await getDocs(q);
  if (snap.empty) {
    await addDoc(collection(db, "visual_identity"), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } else {
    const docRef = doc(db, "visual_identity", snap.docs[0].id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  }
}
