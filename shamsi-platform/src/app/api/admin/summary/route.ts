import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdmin";
import { requireAdmin } from "@/lib/server-auth";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.user) return NextResponse.json({ error: "غير مصرح" }, { status: auth.status });
  try {
    const collections = ["users", "technicians", "devices", "quote_requests", "quotes", "solar_calculations", "vr_sessions"];
    const counts = await Promise.all(collections.map(async name => (await adminDb.collection(name).count().get()).data().count));
    const [users, technicians, devices, quoteRequests, quotes, calculations, sessions] = counts;
    return NextResponse.json({ users, technicians, devices, quoteRequests, quotes, calculations, sessions });
  } catch (error) {
    console.error("Admin summary GET failed:", error);
    return NextResponse.json({ error: "تعذر تحميل ملخص لوحة التحكم" }, { status: 500 });
  }
}
