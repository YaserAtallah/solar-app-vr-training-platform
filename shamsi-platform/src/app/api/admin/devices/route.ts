import { NextResponse } from "next/server";
import { z } from "zod";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebaseAdmin";
import { requireAdmin } from "@/lib/server-auth";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  watts: z.number().positive().max(100000),
  quantity: z.number().int().positive().max(1000),
  hours: z.number().positive().max(24),
});

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.user) return NextResponse.json({ error: "غير مصرح" }, { status: auth.status });
  try {
    const snap = await adminDb.collection("devices").orderBy("createdAt", "desc").limit(500).get();
    return NextResponse.json({ devices: snap.docs.map(d => ({ id: d.id, ...d.data() })) });
  } catch (error) {
    console.error("Admin devices GET failed:", error);
    return NextResponse.json({ error: "تعذر تحميل الأجهزة" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (!auth.user) return NextResponse.json({ error: "غير مصرح" }, { status: auth.status });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "بيانات الجهاز غير صحيحة", details: parsed.error.flatten() }, { status: 400 });
  try {
    const { name, watts, quantity, hours } = parsed.data;
    const ref = adminDb.collection("devices").doc();
    const data = { name, watts, quantity, hours, dailyWh: watts * quantity * hours, createdById: auth.user.uid, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() };
    await ref.create(data);
    await adminDb.collection("audit_logs").add({ actorId: auth.user.uid, action: "DEVICE_CREATED", entity: "devices", entityId: ref.id, createdAt: FieldValue.serverTimestamp() });
    return NextResponse.json({ device: { id: ref.id, ...data } }, { status: 201 });
  } catch (error) {
    console.error("Admin devices POST failed:", error);
    return NextResponse.json({ error: "تعذر إضافة الجهاز" }, { status: 500 });
  }
}
