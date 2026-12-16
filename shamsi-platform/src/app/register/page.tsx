"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  getAuth,
} from "firebase/auth";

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

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("كلمة المرور غير متطابقة");
      return;
    }
    if (password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    setLoading(true);

    try {
      const auth = getAuth();
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const idToken = await cred.user.getIdToken();

      await createServerSession(idToken);

      router.replace("/dashboard");
    } catch (err: any) {
      setLoading(false);
      const code = String(err?.code || "");
      const messages: Record<string, string> = {
        "auth/email-already-in-use": "هذا البريد الإلكتروني مستخدم بالفعل.",
        "auth/invalid-email": "البريد الإلكتروني غير صالح.",
        "auth/weak-password": "كلمة المرور ضعيفة جداً.",
        "auth/network-request-failed": "تعذر الاتصال بالخادم. تحقق من اتصالك بالإنترنت.",
      };
      setError(messages[code] || err.message || "فشل إنشاء الحساب، يرجى المحاولة مرة أخرى");
    }
  };

  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-solar-100">
        <div className="text-center mb-8">
          <span className="text-3xl mb-3 block">☀️</span>
          <h2 className="text-2xl font-bold text-solar-900">إنشاء حساب جديد</h2>
          <p className="text-solar-600 text-sm mt-2">
            انضم إلى منصة شَمْسِي للطاقة الشمسية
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
              الاسم الكامل
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اسمك الكامل"
            />
          </div>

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
              minLength={6}
              className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-solar-700 mb-1">
              تأكيد كلمة المرور
            </label>
            <input
              type="password"
              required
              className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-solar-500 text-white rounded-xl font-semibold hover:bg-solar-600 disabled:opacity-60 transition shadow-md"
          >
            {loading ? "جاري الإنشاء..." : "إنشاء الحساب"}
          </button>
        </form>

        <div className="mt-8 pt-4 border-t border-solar-100 text-center">
          <Link
            href="/login"
            className="text-solar-600 hover:underline text-sm font-medium"
          >
            لديك حساب بالفعل؟ تسجيل الدخول
          </Link>
        </div>
      </div>
    </section>
  );
}
