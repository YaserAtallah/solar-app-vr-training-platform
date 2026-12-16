"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "عن المشروع" },
  { href: "/calculator", label: "حاسبة الأحمال" },
  { href: "/vr-lab", label: "المختبر الافتراضي" },
  { href: "/dashboard", label: "لوحة التحكم" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    router.replace("/");
  };

  return (
    <nav className="bg-white border-b border-solar-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl">☀️</span>
            <Link href="/" className="text-xl font-bold text-solar-900">
              شَمْسِي
            </Link>
          </div>

          <div className="hidden sm:flex gap-6 text-sm font-medium text-solar-600 mt-4 sm:mt-0">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-solar-600">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="hidden md:inline text-xs text-solar-500">{user.email}</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm bg-solar-100 text-solar-700 rounded-lg font-medium hover:bg-solar-200 transition"
                >
                  تسجيل الخروج
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 text-sm bg-solar-500 text-white rounded-lg font-medium hover:bg-solar-600 transition"
              >
                تسجيل الدخول
              </Link>
            )}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="sm:hidden p-2 text-solar-600 hover:bg-solar-50 rounded-lg"
              aria-label="القائمة"
            >
              ☰
            </button>
          </div>
        </div>

        {/* القائمة المنسدلة للجوال */}
        {menuOpen && (
          <div className="sm:hidden border-t border-solar-100">
            <div className="px-4 py-3 space-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 text-solar-600 hover:bg-solar-50 rounded-lg transition"
                >
                  {link.label}
                </Link>
              ))}
              {user ? (
                <button
                  onClick={handleLogout}
                  className="block w-full px-3 py-2 text-red-600 bg-red-50 rounded-lg transition"
                >
                  تسجيل الخروج
                </button>
              ) : (
                <Link
                  href="/login"
                  className="block px-3 py-2 text-solar-700 bg-solar-500 rounded-lg transition text-center text-white font-medium"
                >
                  تسجيل الدخول
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
