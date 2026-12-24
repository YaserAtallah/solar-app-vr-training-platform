import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/server-auth";

export async function POST(req: Request) {
  try {
    // التحقق من صلاحيات المسؤول
    const { user: admin, status: adminStatus } = await requireAdmin();
    if (!admin || adminStatus !== 200) {
      return NextResponse.json({ error: "غير مصرح لك بالوصول" }, { status: adminStatus });
    }

    const { name, email, role } = await req.json();

    // التحقق من صحة المدخلات
    if (!name || !email || !role) {
      return NextResponse.json({ error: "جميع الحقول مطلوبة" }, { status: 400 });
    }

    // إنشاء المستخدم في قاعدة البيانات
    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        role: role,
        status: "ACTIVE",
      },
    });

    return NextResponse.json({ success: true, user }, { status: 201 });
  } catch (error) {
    console.error("فشل إنشاء المستخدم:", error);
    return NextResponse.json({ error: "فشل إنشاء المستخدم" }, { status: 500 });
  }
}
