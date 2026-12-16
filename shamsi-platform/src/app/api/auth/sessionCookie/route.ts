import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";

// حسابات يُمنح دور "admin" تلقائياً عند أول جلسة (bootstrap) — تُدار لاحقاً من لوحة التحكم
const ADMIN_BOOTSTRAP = ["admin@shamsi.ps"];

export async function POST(req: Request) {
  try {
    const { idToken } = await req.json();
    if (typeof idToken !== "string" || !idToken) {
      return NextResponse.json({ error: "توثيق الدخول مطلوب" }, { status: 400 });
    }
    const claims = await adminAuth.verifyIdToken(idToken);
    if (!claims.email) {
      return NextResponse.json({ error: "الحساب لا يحتوي على بريد إلكتروني" }, { status: 400 });
    }

    const userRef = adminDb.collection("users").doc(claims.uid);
    const userSnap = await userRef.get();
    if (userSnap.exists && ["inactive", "suspended"].includes(userSnap.data()?.status)) {
      return NextResponse.json({ error: "الحساب موقوف. تواصل مع الإدارة." }, { status: 403 });
    }

    if (!userSnap.exists) {
      const normalizedEmail = (claims.email || "").toLowerCase();
      await userRef.create({
        uid: claims.uid,
        email: normalizedEmail,
        name: claims.name || normalizedEmail.split("@")[0],
        role: ADMIN_BOOTSTRAP.includes(normalizedEmail) ? "admin" : "user",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } else {
      await userRef.set({
        email: claims.email.toLowerCase(),
        ...(claims.name ? { name: claims.name } : {}),
        ...(ADMIN_BOOTSTRAP.includes((claims.email || "").toLowerCase())
          ? { role: "admin" }
          : {}),
        updatedAt: new Date(),
      }, { merge: true });
    }

    const expiresIn = 5 * 24 * 60 * 60 * 1000;
    const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn });
    const response = NextResponse.json({ success: true, uid: claims.uid });
    response.cookies.set("session", sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: expiresIn / 1000,
    });
    return response;
  } catch (error) {
    console.error("Firebase session creation failed:", error);
    return NextResponse.json({ error: "تعذر إنشاء جلسة الدخول" }, { status: 401 });
  }
}
