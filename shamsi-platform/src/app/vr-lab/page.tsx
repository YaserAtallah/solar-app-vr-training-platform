"use client";

import { VRScene } from "@/components/VRScene";

export default function VRLabPage() {
  return (
    <section className="min-h-screen bg-solar-50 flex flex-col">
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-solar-900 mb-2">
            المختبر الافتراضي (3D/VR)
          </h1>
          <p className="text-solar-600">
            تدرب على تصميم وتركيب الألواح الشمسية في بيئة ثلاثية الأبعاد تفاعلية
          </p>
        </header>

        <div className="bg-white rounded-xl border border-solar-100 shadow-sm p-6 aspect-[16/9]">
          <VRScene />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-solar-50 p-4 rounded-lg border border-solar-100 text-center">
            <div className="text-2xl mb-2">☀️</div>
            <h3 className="font-bold text-solar-800 mb-1">إضاءة شمسية حقيقية</h3>
            <p className="text-sm text-solar-600">محاكاة مسار الشمس وتأثير الظلال بدقة</p>
          </div>
          <div className="bg-solar-50 p-4 rounded-lg border border-solar-100 text-center">
            <div className="text-2xl mb-2">🏠</div>
            <h3 className="font-bold text-solar-800 mb-1">سطح تفاعلي</h3>
            <p className="text-sm text-solar-600">ضع الألواح وراقب كفاءة التثبيت</p>
          </div>
          <div className="bg-solar-50 p-4 rounded-lg border border-solar-100 text-center">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-bold text-solar-800 mb-1">تقييم الأداء</h3>
            <p className="text-sm text-solar-600">احصل على نتيجة فورية لتخطيطك</p>
          </div>
        </div>

        <div className="mt-8 p-4 bg-white rounded-xl border border-solar-200 text-sm text-solar-600">
          <p className="font-medium text-solar-800 mb-2">ملاحظة:</p>
          <ul className="list-disc pr-6 space-y-1">
            <li>أفضل تجربة على متصفح يدعم WebGL (Chrome, Firefox, Edge).</li>
            <li>نموذج اللوح الشمسي يُحمَّل من <code className="bg-solar-100 px-1 rounded">/models/solar_panel.glb</code> — استبدله بملف <code className="bg-solar-100 px-1 rounded">.glb</code> فعلي عند التصدير من بليندر.</li>
            <li>للدخول في وضع VR كامل، انقر على أيقونة النظارة (إذا كان الجهاز يدعم WebXR).</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
