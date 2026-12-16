import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { adminAuth } from "@/lib/firebaseAdmin";

/**
 * مسارات محمية تتطلب تسجيل دخول
 */
const PROTECTED_ROWS = ["/dashboard"];

/**
 * مسارات المصادقة التي تُعيد توجيه المستخدم المسجل دخولاً إلى اللوحة
 */
const AUTH_ROUTES = ["/login", "/register"];

/**
 * استخراج جلسة Firebase من كوكيز الطلب
 */
async function getSessionCookie(req: NextRequest) {
  const sessionCookie = req.cookies.get("session")?.value;
  if (!sessionCookie) return null;

  try {
    const decodedClaims = await adminAuth.verifySessionCookie(sessionCookie, true);
    return decodedClaims;
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await getSessionCookie(req);

  // --- حماية المسارات التي تتطلب تسجيل دخول ---
  if (PROTECTED_ROWS.some((route) => pathname.startsWith(route))) {
    if (!session) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    // إرفاق بيانات المستخدم في header للاستخدام في Server Components إن لزم
    const reqHeaders = new Headers(req.headers);
    reqHeaders.set("x-user-uid", session.uid);
    reqHeaders.set("x-user-email", session.email || "");
    return NextResponse.next({
      request: { headers: reqHeaders },
    });
  }

  // --- إعادة توجيه المستخدم المسجل دخول من صفحات المصادقة إلى اللوحة ---
  if (AUTH_ROUTES.some((route) => pathname === route)) {
    if (session) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
