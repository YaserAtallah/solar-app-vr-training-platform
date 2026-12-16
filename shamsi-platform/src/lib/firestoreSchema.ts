/**
 * مخطط بيانات Firestore — تطبيق شَمْسِي
 * يحدد أنواع البيانات (Interfaces) لجميع المجموعات في قاعدة بيانات Firebase Firestore
 */

import { Timestamp } from "firebase/firestore";

/** نوع حساب المستخدم في النظام */
export type UserRole = "user" | "technician" | "trainee" | "admin";

/**
 * مجموعة: users
 * بيانات المستخدمين الأساسيين في النظام
 */
export interface AppUser {
  uid: string;              // معرف Firebase Auth
  email: string;
  name?: string;
  role: UserRole;
  phone?: string;
  city?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * مجموعة: technicians
 * بيانات الفنيين المحليين (ملحقة بمجموعة users)
 */
export interface TechnicianProfile {
  uid: string;              // مرجع إلى users.uid
  qualifications: string[]; // الشهادات والمؤهلات
  rating: number;           // التقييم (0-5)
  availability: boolean;    // متاح لاستلام طلبات جديدة
  experienceYears: number;  // سنوات الخبرة
  services: string[];       // ["تركيب", "صيانة", "استشارة"]
  contactFiles: string[];   // روابط ملفات في Firebase Storage
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * مجموعة: solar_calculations
 * نتائج حسابات الأحمال الكهربائية للمستخدمين
 */
export interface SolarCalculation {
  id: string;
  userId: string;              // مرجع إلى users.uid
  dailyWh: number;             // الاستهلاك اليومي (واط/ساعة)
  monthlyWh: number;           // الاستهلاك الشهري (واط/ساعة)
  systemSizeKW: number;        // حجم المنظومة المقترح (كيلوواط)
  panelCount: number;          // عدد الألواح الشمسية
  inverterCapacity: number;    // قدرة الإنفرتر (كيلوواط)
  batteryCapacity: number;     // سعة البطاريات (واط/ساعة)
  estimatedCost: number;       // التكلفة التقديرية
  devices: Array<{
    name: string;
    watts: number;
    quantity: number;
    hoursPerDay: number;
  }>;
  createdAt: Timestamp;
}

/**
 * مجموعة: quotes
 * طلبات عروض الأسعار بين العملاء والفنيين
 */
export type QuoteStatus =
  | "pending"
  | "received"
  | "accepted"
  | "completed"
  | "rejected";

export interface Quote {
  id: string;
  userId: string;              // العميل
  technicianId?: string;       // الفني الذي قدم العرض (null في البداية)
  systemSizeKW: number;        // حجم المنظومة (من نتيجة الحاسبة)
  price?: number;              // سعر العرض (يحدده الفني)
  currency: "USD" | "ILS" | "JOD";
  warrantyMonths?: number;     // مدة الضمان بالأشهر
  installationIncluded: boolean;
  status: QuoteStatus;
  clientRating?: number;       // تقييم العميل (1-5)
  technicianNotes?: string;    // ملاحظات الفني
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * مجموعة: vr_sessions
 * جلسات التدريب في المختبر الافتراضي ثلاثي الأبعاد
 */
export interface VRSession {
  id: string;
  userId: string;              // المتدرب
  panelCount: number;          // عدد الألواح التي وضعها المتدرب
  panelPositions: Array<{
    x: number;
    y: number;
    z: number;
    angle: number;
  }>;
  efficiencyScore: number;     // نسبة الكفاءة (0-100)
  shadowHits: number;          // عدد المرات التي سقط فيها ظل على الألواح
  sessionDurationMinutes: number;
  completed: boolean;
  createdAt: Timestamp;
}

/**
 * مجموعة: visual_identity
 * إعدادات الهوية البصرية للمشروع
 */
export interface VisualIdentity {
  id: string;
  primaryColor: string;        // كود لون هيكس (مثلاً #eab308)
  secondaryColor: string;
  logoUrl: string;             // رابط الشعار في Firebase Storage
  fontFamily: string;
  updatedAt: Timestamp;
}
