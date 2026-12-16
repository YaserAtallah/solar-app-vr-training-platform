import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/server-auth";

export async function POST(req: Request) {
  try {
    // التحقق من صلاحيات المسؤول
    const adminUid = await requireAdmin(req);
    if (!adminUid) {
      return NextResponse.json({ error: "غير مصرح لك بالوصول" }, { status: 403 });
    }

    const { name, email, password, role } = await req.json();

    // التحقق من صحة المدخلات
    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: "جميع الحقول مطلوبة" }, { status: 400 });
    }

    // إنشاء المستخدم في قاعدة البيانات
    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: password, // ملاحظة: يجب تشفير كلمة المرور في الإنتاج
        role: role,
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, user }, { status: 201 });
  } catch (error) {
    console.error("فشل إنشاء المستخدم:", error);
    return NextResponse.json({ error: "فشل إنشاء المستخدم" }, { status: 500 });
  }
}
