"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function DashboardPage() {
  const router = useRouter();
  const { logout } = useAuth();
  const [activeSection, setActiveSection] = useState("overview");
  const [showAddUser, setShowAddUser] = useState(false);
  const [showAddDevice, setShowAddDevice] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "user",
    status: "active",
    password: "",
  });
  const [newDevice, setNewDevice] = useState({
    name: "",
    watts: "",
    quantity: "",
    hours: "",
  });
  const [users, setUsers] = useState<any[]>([]);
  const [devices, setDevices] = useState<any[]>([]);
  const [quoteCount, setQuoteCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      try {
        const [usersResponse, devicesResponse, summaryResponse] = await Promise.all([
          fetch("/api/admin/users", { cache: "no-store", credentials: "same-origin" }),
          fetch("/api/admin/devices", { cache: "no-store", credentials: "same-origin" }),
          fetch("/api/admin/summary", { cache: "no-store", credentials: "same-origin" }),
        ]);

        if ([usersResponse, devicesResponse, summaryResponse].some((response) => response.status === 401)) {
          router.replace("/login");
          throw new Error("يلزم تسجيل الدخول للوصول إلى لوحة التحكم.");
        }
        if ([usersResponse, devicesResponse, summaryResponse].some((response) => response.status === 403)) {
          throw new Error("حسابك ليس حساباً إدارياً. توجب صلاحيات المدير للوصول إلى لوحة التحكم.");
        }
        if (!usersResponse.ok || !devicesResponse.ok || !summaryResponse.ok) {
          throw new Error("تعذر تحميل بيانات MySQL عبر Prisma. تحقق من إعداد قاعدة البيانات.");
        }

        const [usersPayload, devicesPayload, summary] = await Promise.all([
          usersResponse.json(),
          devicesResponse.json(),
          summaryResponse.json(),
        ]);

        if (cancelled) return;
        setUsers((usersPayload.users || []).map((user: any) => ({
          ...user,
          role: String(user.role).toLowerCase(),
          status: String(user.status).toLowerCase(),
        })));
        setDevices(devicesPayload.devices || []);
        setQuoteCount(summary.quotes || 0);
        setLoading(false);
      } catch (err: any) {
        if (cancelled) return;
        setError(err.message || "حدث خطأ غير متوقع أثناء تحميل لوحة التحكم");
        setLoading(false);
      }
    }

    void loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const sectionLabels = {
    overview: "نظرة عامة",
    users: "إدارة المستخدمين",
    technicians: "إدارة الفنيين",
    devices: "إدارة الأجهزة",
    quotes: "إدارة العروض",
  };

  const roleLabels = {
    admin: "مدير",
    technician: "فني",
    user: "مستخدم",
  };

  // ---- عمليات المستخدمين عبر Prisma API ----
  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newUser,
          role: newUser.role.toUpperCase(),
          status: newUser.status.toUpperCase(),
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "فشل إضافة المستخدم");

      setUsers((current) => [{
        ...payload.user,
        role: String(payload.user.role).toLowerCase(),
        status: String(payload.user.status).toLowerCase(),
      }, ...current]);
      setShowAddUser(false);
      setNewUser({ name: "", email: "", role: "user", status: "active", password: "" });
    } catch (error: any) {
      alert("فشل إضافة المستخدم: " + error.message);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (window.confirm("سيتم تعطيل الحساب مع الاحتفاظ بسجلاته. هل تريد المتابعة؟")) {
      try {
        const response = await fetch(`/api/admin/users/${encodeURIComponent(id)}`, { method: "DELETE" });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "فشل تعطيل المستخدم");
        setUsers((current) => current.map((user) => user.id === id ? { ...user, status: "inactive" } : user));
      } catch (error: any) {
        alert("فشل تعطيل المستخدم: " + error.message);
      }
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === "active" ? "INACTIVE" : "ACTIVE";
      const response = await fetch(`/api/admin/users/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "فشل تحديث الحالة");
      setUsers((current) => current.map((user) => user.id === id ? { ...user, status: newStatus.toLowerCase() } : user));
    } catch (error: any) {
      alert("فشل تحديث الحالة: " + error.message);
    }
  };

  // ---- عمليات الأجهزة عبر Prisma API ----
  const handleAddDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDevice.name || !newDevice.watts || !newDevice.quantity || !newDevice.hours) return;

    try {
      const response = await fetch("/api/admin/devices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newDevice.name,
          watts: Number(newDevice.watts),
          quantity: Number(newDevice.quantity),
          hours: Number(newDevice.hours),
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "فشل إضافة الجهاز");
      setDevices((current) => [payload.device, ...current]);
      setShowAddDevice(false);
      setNewDevice({ name: "", watts: "", quantity: "", hours: "" });
    } catch (error: any) {
      alert("فشل إضافة الجهاز: " + error.message);
    }
  };

  const handleDeleteDevice = async (id: string) => {
    if (window.confirm("هل أنت متأكد من حذف هذا الجهاز؟")) {
      try {
        const response = await fetch(`/api/admin/devices/${encodeURIComponent(id)}`, { method: "DELETE" });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "فشل حذف الجهاز");
        setDevices((current) => current.filter((device) => device.id !== id));
      } catch (error: any) {
        alert("فشل حذف الجهاز: " + error.message);
      }
    }
  };

  const totalDailyWh = devices.reduce((sum, d) => sum + (d.dailyWh || 0), 0);

  // شاشة الخطأ
  if (error) {
    return (
      <div className="min-h-screen bg-solar-50 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-solar-900 mb-4">خطأ في التحميل</h2>
          <p className="text-solar-600 mb-6">{error}</p>
          <div className="flex gap-3">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-solar-500 text-white rounded-lg font-medium hover:bg-solar-600 transition"
            >
                            إعادة المحاولة
            </button>
            <Link
              href="/login"
              className="px-6 py-2 border border-solar-300 text-solar-700 rounded-lg font-medium hover:bg-solar-50 transition"
            >
              تسجيل الدخول
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // شاشة التحميل
  if (loading && !error) {
    return (
      <div className="min-h-screen bg-solar-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-solar-600 text-lg">جارٍ التحميل من قاعدة البيانات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-solar-50">
      <aside className="hidden md:flex md:w-64 flex-col border-r border-solar-200 bg-white h-screen sticky top-0">
        <div className="p-6 border-b border-solar-200">
          <div className="flex items-center gap-2">
            <span className="text-2xl">☀️</span>
            <span className="text-xl font-bold text-solar-900">شَمْسِي</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {[
            { key: "overview", icon: "📊" },
            { key: "users", icon: "👥" },
            { key: "technicians", icon: "👨‍🔧" },
            { key: "devices", icon: "⚡" },
            { key: "quotes", icon: "💰" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveSection(item.key)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                activeSection === item.key
                  ? "bg-solar-100 text-solar-700 shadow-sm"
                  : "text-solar-600 hover:bg-solar-50"
              }`}
            >
              <span>{item.icon}</span>
              <span>{sectionLabels[item.key as keyof typeof sectionLabels]}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-solar-200">
          <button
            onClick={async () => {
              await logout();
              router.replace("/login");
            }}
            className="w-full py-3 bg-red-100 text-red-700 rounded-xl font-medium hover:bg-red-200 transition text-center"
          >
            تسجيل الخروج
          </button>
        </div>
      </aside>

      <div className="md:ml-64 p-6">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-solar-900">
              {sectionLabels[activeSection as keyof typeof sectionLabels]}
            </h1>
            <p className="text-solar-600 text-sm">
              لوحة التحكم الإدارية - بيانات MySQL عبر Prisma
            </p>
          </div>
          <div className="flex gap-2">
            {activeSection === "users" && (
              <button
                onClick={() => setShowAddUser(true)}
                className="px-4 py-2 bg-solar-500 text-white rounded-lg text-sm font-medium hover:bg-solar-600 transition shadow-sm"
              >
                مستخدم جديد
              </button>
            )}
            {activeSection === "devices" && (
              <button
                onClick={() => setShowAddDevice(true)}
                className="px-4 py-2 bg-solar-500 text-white rounded-lg text-sm font-medium hover:bg-solar-600 transition shadow-sm"
              >
                جهاز جديد
              </button>
            )}
          </div>
        </header>

        {activeSection === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl border border-solar-100 shadow-sm">
              <div className="text-solar-500 text-sm font-medium">إجمالي المستخدمين</div>
              <div className="text-3xl font-bold text-solar-900 mt-2">{users.length}</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-solar-100 shadow-sm">
              <div className="text-solar-500 text-sm font-medium">الفنيين النشطين</div>
              <div className="text-3xl font-bold text-solar-900 mt-2">
                {users.filter(
                  (u: any) => u.role === "technician" && u.status === "active"
                ).length}
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-solar-100 shadow-sm">
              <div className="text-solar-500 text-sm font-medium">الأجهزة المسجلة</div>
              <div className="text-3xl font-bold text-solar-900 mt-2">{devices.length}</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-solar-100 shadow-sm">
              <div className="text-solar-500 text-sm font-medium">عروض الأسعار</div>
              <div className="text-3xl font-bold text-solar-900 mt-2">{quoteCount}</div>
            </div>
          </div>
        )}

        {activeSection === "users" && (
          <div className="bg-white rounded-xl border border-solar-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-solar-50 border-b border-solar-200">
                  <tr>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">الاسم</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">البريد الإلكتروني</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">الدور</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">الحالة</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-solar-100">
                  {users.map((user: any) => (
                    <tr key={user.id} className="hover:bg-solar-50 transition">
                      <td className="px-6 py-4 text-solar-900 font-medium">{user.name}</td>
                      <td className="px-6 py-4 text-solar-600">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === "admin" ? "bg-red-100 text-red-700" : user.role === "technician" ? "bg-blue-100 text-blue-700" : "bg-solar-100 text-solar-700"
                        }`}>
                          {roleLabels[user.role as keyof typeof roleLabels]}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        }`}>
                          {user.status === "active" ? "نشط" : "غير نشط"}
                        </span>
                      </td>
                      <td className="px-6 py-4 flex gap-2">
                        <button
                          onClick={() => handleToggleStatus(user.id, user.status)}
                          className="px-3 py-1.5 text-xs bg-solar-100 text-solar-700 rounded hover:bg-solar-200 transition"
                        >
                          {user.status === "active" ? "إيقاف" : "تفعيل"}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="px-3 py-1.5 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition"
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSection === "devices" && (
          <div className="bg-white rounded-xl border border-solar-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-solar-50 border-b border-solar-200">
                  <tr>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">اسم الجهاز</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">القدرة (واط)</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">الكمية</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">ساعات التشغيل</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">الاستهلاك اليومي</th>
                    <th className="px-6 py-3 text-sm font-bold text-solar-700">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-solar-100">
                  {devices.map((device: any) => (
                    <tr key={device.id} className="hover:bg-solar-50 transition">
                      <td className="px-6 py-4 text-solar-900 font-medium">{device.name}</td>
                      <td className="px-6 py-4 text-solar-600">{device.watts}</td>
                      <td className="px-6 py-4 text-solar-600">{device.quantity}</td>
                      <td className="px-6 py-4 text-solar-600">{device.hours}</td>
                      <td className="px-6 py-4 text-solar-900 font-medium">{device.dailyWh?.toLocaleString() || 0} واط/ساعة</td>
                      <td className="px-6 py-4 flex gap-2">
                        <button className="px-3 py-1.5 text-xs bg-solar-100 text-solar-700 rounded hover:bg-solar-200 transition">
                          تعديل
                        </button>
                        <button
                          onClick={() => handleDeleteDevice(device.id)}
                          className="px-3 py-1.5 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition"
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-solar-50 p-4 rounded-lg border border-solar-100 mt-4">
              <div className="flex justify-between items-center">
                <span className="text-solar-700 font-medium">إجمالي الاستهلاك اليومي:</span>
                <span className="text-xl font-bold text-solar-900">{totalDailyWh.toLocaleString()} واط/ساعة</span>
              </div>
            </div>
          </div>
        )}

        {activeSection === "technicians" && (
          <div className="bg-white p-6 rounded-xl border border-solar-100 shadow-sm">
            <h3 className="text-lg font-bold text-solar-900 mb-4">إدارة الفنيين</h3>
            <p className="text-solar-600 text-sm">إدارة ملفات الفنيين وخدماتهم وتقييماتهم.</p>
          </div>
        )}

        {activeSection === "quotes" && (
          <div className="bg-white p-6 rounded-xl border border-solar-100 shadow-sm">
            <h3 className="text-lg font-bold text-solar-900 mb-4">إدارة عروض الأسعار</h3>
            <p className="text-solar-600 text-sm">متابعة عروض الأسعار بين العملاء والفنيين.</p>
          </div>
        )}

        {/* نافذة إضافة مستخدم */}
        {showAddUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl">
              <h3 className="text-lg font-bold text-solar-900 mb-4">إضافة مستخدم جديد</h3>
              <form id="addUserForm" onSubmit={handleAddUser} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">الاسم الكامل</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">الدور</label>
                  <select
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  >
                    <option value="user">مستخدم</option>
                    <option value="technician">فني</option>
                    <option value="admin">مدير</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">الحالة</label>
                  <select
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newUser.status}
                    onChange={(e) => setNewUser({ ...newUser, status: e.target.value })}
                  >
                    <option value="active">نشط</option>
                    <option value="inactive">غير نشط</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddUser(false)}
                    className="flex-1 py-2 border border-solar-300 text-solar-700 rounded-lg hover:bg-solar-50 transition"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-solar-500 text-white rounded-lg hover:bg-solar-600 transition font-medium"
                  >
                    إضافة
                  </button>
                </div>
              </form>
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">كلمة المرور</label>
                  <input
                    type="password"
                    required
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  />
                </div>
            </div>
          </div>
        )}

        {/* نافذة إضافة جهاز */}
        {showAddDevice && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl">
              <h3 className="text-lg font-bold text-solar-900 mb-4">إضافة جهاز جديد</h3>
              <form onSubmit={handleAddDevice} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">اسم الجهاز</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newDevice.name}
                    onChange={(e) => setNewDevice({ ...newDevice, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">القدرة (واط)</label>
                  <input
                    type="number"
                    required
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newDevice.watts}
                    onChange={(e) => setNewDevice({ ...newDevice, watts: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">الكمية</label>
                  <input
                    type="number"
                    required
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newDevice.quantity}
                    onChange={(e) => setNewDevice({ ...newDevice, quantity: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">ساعات التشغيل اليومية</label>
                  <input
                    type="number"
                    required
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newDevice.hours}
                    onChange={(e) => setNewDevice({ ...newDevice, hours: e.target.value })}
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddDevice(false)}
                    className="flex-1 py-2 border border-solar-300 text-solar-700 rounded-lg hover:bg-solar-50 transition"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-solar-500 text-white rounded-lg hover:bg-solar-600 transition font-medium"
                  >
                    إضافة
                  </button>
                </div>
              </form>
                <div>
                  <label className="block text-sm font-medium text-solar-700 mb-1">كلمة المرور</label>
                  <input
                    type="password"
                    required
                    className="w-full px-3 py-2 border border-solar-300 rounded-lg focus:ring-2 focus:ring-solar-500 outline-none"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  />
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
