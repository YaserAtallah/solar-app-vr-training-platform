import { NextResponse } from "next/server";
import { z } from "zod";
import { FieldValue } from "firebase-admin/firestore";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { requireAdmin } from "@/lib/server-auth";

const schema = z.object({
  name: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(191).transform(v => v.toLowerCase()),
  password: z.string().min(8).max(128),
  role: z.enum(["user", "technician", "trainee", "admin"]),
  status: z.enum(["active", "inactive", "suspended"]),
  phone: z.string().trim().max(32).optional(),
  city: z.string().trim().max(100).optional(),
});

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.user) return NextResponse.json({ error: "غير مصرح" }, { status: auth.status });
  try {
    const snap = await adminDb.collection("users").orderBy("createdAt", "desc").limit(500).get();
    return NextResponse.json({ users: snap.docs.map(d => ({ id: d.id, uid: d.id, ...d.data() })) });
  } catch (error) {
    console.error("Admin users GET failed:", error);
    return NextResponse.json({ error: "تعذر تحميل المستخدمين" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (!auth.user) return NextResponse.json({ error: "غير مصرح" }, { status: auth.status });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "بيانات المستخدم غير صحيحة", details: parsed.error.flatten() }, { status: 400 });
  const { password, ...profile } = parsed.data;
  let createdUid: string | null = null;
  try {
    const record = await adminAuth.createUser({ email: profile.email, password, displayName: profile.name, disabled: profile.status !== "active" });
    createdUid = record.uid;
    await adminAuth.setCustomUserClaims(record.uid, { role: profile.role });
    await adminDb.collection("users").doc(record.uid).create({
      uid: record.uid, ...profile, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp(), createdBy: auth.user.uid,
    });
    await adminDb.collection("audit_logs").add({ actorId: auth.user.uid, action: "AUTH_USER_CREATED", entity: "users", entityId: record.uid, metadata: { email: profile.email, role: profile.role }, createdAt: FieldValue.serverTimestamp() });
    return NextResponse.json({ user: { id: record.uid, uid: record.uid, ...profile } }, { status: 201 });
  } catch (error) {
    if (createdUid) await adminAuth.deleteUser(createdUid).catch(() => undefined);
    console.error("Admin users POST failed:", error);
    return NextResponse.json({ error: "تعذر إنشاء حساب المستخدم. تحقق من عدم تكرار البريد الإلكتروني." }, { status: 409 });
  }
}
