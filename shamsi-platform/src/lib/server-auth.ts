import { cookies } from "next/headers";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { prisma } from "@/lib/prisma";

export type AppRole = "user" | "technician" | "trainee" | "admin";
export type AuthenticatedUser = {
  uid: string;
  email: string;
  name: string;
  role: AppRole;
  status: "active" | "inactive" | "suspended";
  phone?: string;
  city?: string;
  /** معرّف المستخدم في MySQL (للمصادقة التالفة والسجل التدقيقي) — undefined إن لم يوجد في القاعدة */
  id?: string;
};

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  try {
    const session = (await cookies()).get("session")?.value;
    if (!session) return null;
    const claims = await adminAuth.verifySessionCookie(session, true);
    const snap = await adminDb.collection("users").doc(claims.uid).get();
    if (!snap.exists) return null;
    const data = snap.data()!;
    if (data.status && data.status !== "active") return null;
    const result: AuthenticatedUser = {
      uid: claims.uid,
      email: String(data.email || claims.email || ""),
      name: String(data.name || claims.name || ""),
      role: (data.role || "user") as AppRole,
      status: (data.status || "active") as AuthenticatedUser["status"],
      phone: data.phone,
      city: data.city,
    };

    // ربط الحساب بحقل الـ id في MySQL لعمليات السجل التدقيقي وحماية الذات
    try {
      const dbUser = await prisma.user.findFirst({
        where: { firebaseUid: claims.uid },
        select: { id: true },
      });
      if (dbUser) result.id = dbUser.id;
    } catch {
      // عدم توفر قاعدة البيانات لا يجب أن يكسر المصادقة
    }

    return result;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) return { user: null, status: 401 as const };
  if (user.role !== "admin") return { user: null, status: 403 as const };
  return { user, status: 200 as const };
}
