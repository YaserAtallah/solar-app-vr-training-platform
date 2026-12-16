"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  signInWithEmailAndPassword,
} from "firebase/auth";
import { getAuthClient } from "@/lib/firebase";

/**
 * إنشاء جلسة خادم (Session Cookie) بعد تسجيل الدخول من جهة العميل.
 * هذا الكوكي يُستخدم من قبل middleware لحماية المسارات على الخادم.
 */
async function createServerSession(idToken: string) {
  const res = await fetch("/api/auth/sessionCookie", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "فشل إنشاء جلسة الخادم");
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const auth = getAuthClient();
      if (!auth) throw new Error("Firebase Auth غير متاح");

      // تسجيل الدخول عبر Firebase Client SDK
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await cred.user.getIdToken();

      // إنشاء جلسة خادم لحماية المسارات عبر middleware
      await createServerSession(idToken);

      // التوجيه إلى لوحة التحكم
      router.replace("/dashboard");
    } catch (err: any) {
      setLoading(false);
      const code = String(err?.code || "");
      const messages: Record<string, string> = {
        "auth/invalid-credential": "بيانات الدخول غير صحيحة. تحقق من البريد الإلكتروني وكلمة المرور.",
        "auth/user-not-found": "لا يوجد حساب بهذا البريد الإلكتروني.",
        "auth/wrong-password": "كلمة المرور غير صحيحة.",
        "auth/user-disabled": "هذا الحساب معطل. تواصل مع الإدارة.",
        "auth/too-many-requests": "محاولات كثيرة جداً. حاول بعد قليل.",
        "auth/network-request-failed": "تعذر الاتصال بالخادم. تحقق من اتصالك بالإنترنت.",
        "auth/email-already-in-use": "هذا البريد الإلكتروني مستخدم بالفعل.",
      };
      setError(messages[code] || (err?.error === "فشل إنشاء جلسة الخادم" ? err.message : "فشل تسجيل الدخول، يرجى المحاولة مرة أخرى"));
    }
  };

  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-solar-100">
        <div className="text-center mb-8">
          <span className="text-3xl mb-3 block">☀️</span>
          <h2 className="text-2xl font-bold text-solar-900">تسجيل الدخول</h2>
          <p className="text-solar-600 text-sm mt-2">
            الدخول إلى لوحة التحكم الإدارية
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 text-red-700 rounded text-sm border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-solar-700 mb-1">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              required
              className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@shamsi.ps"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-solar-700 mb-1">
              كلمة المرور
            </label>
            <input
              type="password"
              required
              className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-solar-500 text-white rounded-xl font-semibold hover:bg-solar-600 disabled:opacity-60 transition shadow-md"
          >
            {loading ? "جاري الدخول..." : "تسجيل الدخول"}
          </button>
        </form>

        <div className="mt-8 pt-4 border-t border-solar-100 text-center">
          <p className="text-sm text-solar-600 mb-3">
            بيانات تجريبية للتجربة:
          </p>
          <div className="text-xs text-solar-500 space-y-1 mb-4">
            <div>المدير: admin@shamsi.ps / Admin@123456</div>
            <div>الفني: technician@shamsi.ps / Tech@123456</div>
          </div>
          <Link
            href="/"
            className="text-solar-600 hover:underline text-sm font-medium"
          >
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </section>
  );
}
