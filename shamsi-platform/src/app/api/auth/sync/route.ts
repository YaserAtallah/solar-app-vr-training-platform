import { NextResponse } from "next/server";
import { z } from "zod";
import { cookies } from "next/headers";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";

const profileSchema = z.object({
  name: z.string().trim().min(2).max(160).optional(),
  phone: z.string().trim().max(32).optional(),
  city: z.string().trim().max(100).optional(),
});

export async function POST(req: Request) {
  try {
    const session = (await cookies()).get("session")?.value;
    if (!session) return NextResponse.json({ error: "يجب تسجيل الدخول أولاً" }, { status: 401 });
    const claims = await adminAuth.verifySessionCookie(session, true);
    const parsed = profileSchema.safeParse(await req.json().catch(() => ({})));
    if (!parsed.success) return NextResponse.json({ error: "بيانات الملف الشخصي غير صحيحة", details: parsed.error.flatten() }, { status: 400 });

    const ref = adminDb.collection("users").doc(claims.uid);
    const snap = await ref.get();
    if (!snap.exists) return NextResponse.json({ error: "ملف المستخدم غير موجود" }, { status: 404 });
    const current = snap.data()!;
    if (current.status && current.status !== "active") return NextResponse.json({ error: "الحساب موقوف" }, { status: 403 });

    const update = { ...parsed.data, updatedAt: new Date() };
    await ref.set(update, { merge: true });
    return NextResponse.json({ user: { uid: claims.uid, email: current.email, ...current, ...update } });
  } catch (error) {
    console.error("Firebase profile sync failed:", error);
    return NextResponse.json({ error: "تعذر مزامنة الملف الشخصي" }, { status: 401 });
  }
}
