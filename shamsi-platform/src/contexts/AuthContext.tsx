"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import { getAuthClient } from "@/lib/firebase";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, role: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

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

/**
 * حذف جلسة الخادم عند تسجيل الخروج.
 */
async function destroyServerSession() {
  await fetch("/api/auth/sessionLogout", {
    method: "POST",
  });
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const clientAuth = getAuthClient();
    const unsubscribe = onAuthStateChanged(clientAuth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const clientAuth = getAuthClient();
      const cred = await signInWithEmailAndPassword(clientAuth, email, password);
      const idToken = await cred.user.getIdToken();

      // إنشاء جلسة خادم لحماية المسارات عبر middleware
      await createServerSession(idToken);
    },
    []
  );

  const register = useCallback(
    async (email: string, password: string, role: string) => {
      const clientAuth = getAuthClient();
      const cred = await createUserWithEmailAndPassword(
        clientAuth,
        email,
        password
      );
      const idToken = await cred.user.getIdToken();

      // إنشاء جلسة خادم لحماية المسارات عبر middleware
      await createServerSession(idToken);
      void role;
    },
    []
  );

  const logout = useCallback(async () => {
    const clientAuth = getAuthClient();

    // حذف جلسة الخادم أولاً
    await destroyServerSession();

    // ثم تسجيل الخروج من Firebase
    await signOut(clientAuth);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
