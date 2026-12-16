import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebaseAdmin";
import { requireAdmin } from "@/lib/server-auth";
type Context = { params: { id: string } };

export async function DELETE(_req: Request, { params }: Context) {
  const auth = await requireAdmin();
  if (!auth.user) return NextResponse.json({ error: "غير مصرح" }, { status: auth.status });
  try {
    const ref = adminDb.collection("devices").doc(params.id);
    const snap = await ref.get();
    if (!snap.exists) return NextResponse.json({ error: "الجهاز غير موجود" }, { status: 404 });
    await ref.delete();
    await adminDb.collection("audit_logs").add({ actorId: auth.user.uid, action: "DEVICE_DELETED", entity: "devices", entityId: params.id, createdAt: FieldValue.serverTimestamp() });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin device DELETE failed:", error);
    return NextResponse.json({ error: "تعذر حذف الجهاز" }, { status: 500 });
  }
}
