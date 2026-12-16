import { NextResponse } from "next/server";
import { z } from "zod";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebaseAdmin";
import { requireAdmin } from "@/lib/server-auth";

const schema = z.object({
  role: z.enum(["user", "technician", "trainee", "admin"]).optional(),
  status: z.enum(["active", "inactive", "suspended"]).optional(),
  name: z.string().trim().min(2).max(160).optional(),
}).refine(v => Object.keys(v).length > 0);
type Context = { params: { id: string } };

export async function PATCH(req: Request, { params }: Context) {
  const auth = await requireAdmin();
  if (!auth.user) return NextResponse.json({ error: "غير مصرح" }, { status: auth.status });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "بيانات التحديث غير صحيحة" }, { status: 400 });
  if (params.id === auth.user.uid && parsed.data.status && parsed.data.status !== "active") {
    return NextResponse.json({ error: "لا يمكنك تعطيل حسابك الإداري الحالي" }, { status: 400 });
  }
  try {
    const ref = adminDb.collection("users").doc(params.id);
    const snap = await ref.get();
    if (!snap.exists) return NextResponse.json({ error: "المستخدم غير موجود" }, { status: 404 });
    await ref.set({ ...parsed.data, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    await adminDb.collection("audit_logs").add({ actorId: auth.user.uid, action: "USER_UPDATED", entity: "users", entityId: params.id, metadata: parsed.data, createdAt: FieldValue.serverTimestamp() });
    return NextResponse.json({ user: { uid: params.id, ...snap.data(), ...parsed.data } });
  } catch (error) {
    console.error("Admin user PATCH failed:", error);
    return NextResponse.json({ error: "تعذر تحديث المستخدم" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Context) {
  const auth = await requireAdmin();
  if (!auth.user) return NextResponse.json({ error: "غير مصرح" }, { status: auth.status });
  if (params.id === auth.user.uid) return NextResponse.json({ error: "لا يمكنك تعطيل حسابك الحالي" }, { status: 400 });
  try {
    const ref = adminDb.collection("users").doc(params.id);
    const snap = await ref.get();
    if (!snap.exists) return NextResponse.json({ error: "المستخدم غير موجود" }, { status: 404 });
    await ref.set({ status: "inactive", updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    await adminDb.collection("audit_logs").add({ actorId: auth.user.uid, action: "USER_DEACTIVATED", entity: "users", entityId: params.id, createdAt: FieldValue.serverTimestamp() });
    return NextResponse.json({ success: true, uid: params.id });
  } catch (error) {
    console.error("Admin user DELETE failed:", error);
    return NextResponse.json({ error: "تعذر تعطيل المستخدم" }, { status: 500 });
  }
}
