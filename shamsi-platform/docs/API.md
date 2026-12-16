# توثيق واجهة برمجة التطبيقات (API) — تطبيق شَمْسِي

## قاعدة العنوان
```
http://localhost:3000/api
```

## المصادقة (Auth)

### POST /api/auth/register
إنشاء مستخدم جديد في Firebase Auth وحفظ بياناته في Firestore.
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "role": "user" // user | technician | trainee | admin
}
```
الاستجابة: `201 Created` مع `uid` و `email`.

### POST /api/auth/login
التحقق من توثيق الدخول (يتم تسجيل الدخول الفعلي من العميل عبر Firebase SDK).
```json
{
  "idToken": "firebase-id-token"
}
```
الاستجابة: `200 OK` مع `uid` و `email`.

### POST /api/auth/sessionCookie
إنشاء جلسة خادم (Session Cookie) من الـ ID Token لحماية المسارات عبر middleware.
```json
{
  "idToken": "firebase-id-token"
}
```
تُعيّن كوكيز `session` (HttpOnly, Secure) صالحة لمدة 5 أيام.

### POST /api/auth/sessionLogout
حذف كوكيز الجلسة وتسجيل الخروج من جانب الخادم.

### GET /api/auth/me
جلب بيانات المستخدم الحالي. يتطلب رأس `Authorization: Bearer <token>`.

## عروض الأسعار (Quotes)

### GET /api/quotes
جلب قائمة العروض. العملاء يرون طلباتهم، الفنيين يرون الطلبات الموجهة لهم. يتطلب توثيق.

### POST /api/quotes
إنشاء طلب عرض سعر جديد (للمستخدمين فقط).
```json
{
  "systemSizeKW": 5.2,
  "price": null,
  "warrantyMonths": 12,
  "installationIncluded": true
}
```
الاستجابة: `201 Created` مع `id` للطلب الجديد.

## حاسبة الأحمال (Calculator)

### POST /api/calculator
حفظ نتيجة حساب الأحمال.
```json
{
  "dailyWh": 3500,
  "monthlyWh": 105000,
  "systemSizeKW": 5.2,
  "panelCount": 13
}
```

### GET /api/calculator
جلب سجل حسابات المستخدم. يتطلب توثيق.

## خدمات Firestore (في الكود مباشرة — src/lib/firestore.ts)

| الدالة | الغرض |
|--------|-------|
| `getUser(uid)` | جلب مستخدم بالمعرف |
| `setUser(uid, data)` | إنشاء/تحديث مستخدم |
| `saveSolarCalculation(userId, calc)` | حفظ نتيجة حاسبة الأحمال |
| `getUserSolarCalculations(userId, limit)` | جلب حسابات الأحمال لمستخدم |
| `createQuote(userId, data)` | إنشاء طلب عرض سعر جديد |
| `getQuotesByUser(userId, role)` | جلب عروض المستخدم (عميل/فني) |
| `getPendingQuotes()` | جلب الطلبات المعلقة للفنيين |
| `updateQuoteStatus(quoteId, status, updates)` | تحديث حالة عرض السعر |
| `saveVRSession(userId, session)` | حفظ جلسة تدريب VR |
| `getUserVRSessions(userId, limit)` | جلب جلسات VR لمستخدم |
| `getVisualIdentity()` | جلب إعدادات الهوية البصرية |
| `setVisualIdentity(data)` | تحديث إعدادات الهوية البصرية |

## مخططات البيانات (Schemas)

تُعرف في `src/lib/firestoreSchema.ts`:
- `AppUser` — مجموعة `users`
- `TechnicianProfile` — مجموعة `technicians`
- `SolarCalculation` — مجموعة `solar_calculations`
- `Quote` — مجموعة `quotes`
- `VRSession` — مجموعة `vr_sessions`
- `VisualIdentity` — مجموعة `visual_identity`

## قواعد الأمان (Security Rules)

ملف `firestore.rules` يُرفع إلى Firebase Console > Firestore Database > Rules.

## أكواد الأخطاء
- `400` — طلب غير صالح (بيانات ناقصة)
- `401` — غير مصرح (رمز توثيق مفقود أو غير صالح)
- `403` —禁止 (الدور غير مسموح)
- `404` — endpoint غير موجود
- `500` — خطأ داخلي في الخادم

## ملاحظة بيئية (Env)
يجب إعداد ملف `serviceAccountKey.json` في جذر المشروع من Firebase Console >
إعدادات المشروع > حسابات الخدمة > إنشاء مفتاح خاص جديد.
لا ترفع هذا الملف إلى Git (مInclude في `.gitignore`).
