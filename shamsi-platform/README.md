# شَمْسِي — Solar App & VR Training Platform

منصة تقدير الطاقة الشمسية وسوق عروض الأسعار ومختبر التدريب الافتراضي (3D/VR) — مشروع تخرج، الكلية الجامعية للعلوم التطبيقية - غزة (UCAS).

## فريق العمل
- **ياسر عطا الله** — مدير المشروع والتطوير الكامل (Full Stack)
- **مصعب أبو صافي** — النظم والتطوير الخلفي (Backend & Systems)
- **محمد الحلاق** — النمذجة ثلاثية الأبعاد والواقع الافتراضي (3D/VR & Blender)

## بطاقة التقنية (مشروع واحد موحد)
| الطبقة | التقنية |
|--------|---------|
| واجهة أمامية + خلفية | **Next.js 14 (App Router)** |
| واجهة أنماط | **Tailwind CSS** |
| قاعدة بيانات ومصادقة | **Firebase** (Firestore + Auth) |
| ثلاثي أبعاد / VR | **Three.js + WebGL + WebXR** |
| نمذجة ثلاثية الأبعاد | **Blender** |
| تصميم واجهات | **Figma** |

## هيكل المشروع (مشروع واحد — يُشغل من مكان واحد)
```
shamsi-platform/
├── src/
│   ├── app/                 # صفحات Next.js (App Router)
│   │   ├── page.tsx         # الرئيسية
│   │   ├── layout.tsx       # التخطيط العام + AuthProvider
│   │   ├── globals.css      # أنماط عامة + Tailwind
│   │   ├── login/           # تسجيل الدخول
│   │   ├── register/        # إنشاء حساب
│   │   ├── dashboard/       # لوحة التحكم
│   │   ├── calculator/      # حاسبة الأحمال
│   │   ├── marketplace/     # سوق العروض
│   │   └── vr-lab/          # المختبر الافتراضي
│   │   └── api/             # خلفية موحدة (Next.js API Routes)
│   │       ├── auth/register/route.ts
│   │       ├── auth/login/route.ts
│   │       ├── auth/me/route.ts
│   │       ├── quotes/route.ts
│   │       └── calculator/route.ts
│   ├── components/          # مكونات واجهة أمامية
│   │   ├── Navbar.tsx
│   │   ├── SolarCalculator.tsx
│   │   ├── VRScene.tsx
│   │   └── ui/Button.tsx
│   ├── contexts/AuthContext.tsx   # سياق المصادقة (Firebase Client)
│   ├── lib/firebase.ts   # إعداد Firebase للعميل (المتصفح)
│   ├── lib/firebaseAdmin.ts # إعداد Firebase Admin للخادم (API Routes)
│   └── types/index.ts    # أنواع البيانات (User, Quote, SolarCalculation, VRSession)
├── blender/                # نماذج ثلاثية الأبعاد
├── docs/API.md            # توثيق واجهة برمجة التطبيقات
├── project-mgmt/          # ملفات إدارة المشروع (Trello، مخاطر، مراحل)
├── package.json           # تعريف التبعيات الموحد
├── next.config.js         # إعداد Next.js
├── tailwind.config.ts     # إعداد Tailwind
├── tsconfig.json          # إعداد TypeScript
├── postcss.config.js      # إعداد PostCSS
├── .env.example           # متغيرات البيئة (Firebase Client + Admin)
├── .gitignore             # تجاهل node_modules، .env، serviceAccountKey.json
└── README.md
```

## 빠른 بدء التشغيل (من مكان واحد)

```bash
# 1. الدخول إلى مجلد المشروع
cd "D:\Final\shamsi-platform"

# 2. تثبيت التبعيات (مرة واحدة للمشروع بأكمله)
npm install

# 3. نسخ ملف متغيرات البيئة وتعديله
cp .env.example .env
# أضِع إعدادات Firebase في ملف .env

# 4. تشغيل المشروع (الواجهة الأمامية + الخلفية معاً)
npm run dev
```

بعد التشغيل:
- التطبيق يعمل على: `http://localhost:3000`
- مسارات API الخلفية تعمل على نفس المنفذ تحت: `http://localhost:3000/api/...`

### مثال على مسارات API المتاحة
| المسار | الطريقة | الغرض |
|--------|--------|-------|
| `/api/auth/register` | POST | إنشاء مستخدم جديد |
| `/api/auth/login` | POST | التحقق من توثيق الدخول |
| `/api/auth/me` | GET | بيانات المستخدم الحالي |
| `/api/quotes` | GET/POST | عروض الأسعار |
| `/api/calculator` | GET/POST | حفظ وجلب حسابات الأحمال |

## إعداد Firebase (إجباري قبل التشغيل)
1. ادخل إلى [Firebase Console](https://console.firebase.google.com/)
2. أنشئ مشروعاً جديداً وسمّه `shamsi`
3. فعّل **Authentication** (البريد الإلكتروني/كلمة المرور)
4. فعّل **Firestore Database**
5. أضف تطبيق ويب وانسخ إعدادات `firebaseConfig` إلى ملف `.env`
6. حمّل ملف `serviceAccountKey.json` من إعدادات المشروع > حسابات الخدمة، وضعه في جذر المشروع (مIgnore من Git)

## مراحل التسليم (الأسبوع 1 إلى 10)
راجع ملف `project-mgmt/` للجدول الكامل ومهام Trello.

## الترخيص
مشروع تخرج أكاديمي — UCAS غزة.
