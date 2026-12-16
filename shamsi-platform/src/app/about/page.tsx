import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* رأس الصفحة */}
        <div className="text-center mb-16">
          <span className="text-4xl mb-4 block">📋</span>
          <h1 className="text-3xl md:text-5xl font-bold text-solar-900 mb-4">
            عن منصة شَمْسِي
          </h1>
          <p className="text-lg text-solar-600 max-w-2xl mx-auto leading-relaxed">
            منصة طاقة شمسية متكاملة تساعد الأسر والمؤسسات في تقدير احتياجاتهم
            من الطاقة الشمسية، مع لوحة تحكم إدارية لإدارة المستخدمين والفنيين
            والأجهزة بكل سهولة.
          </p>
        </div>

        {/* أهداف المشروع */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-solar-900 mb-8 text-right">
            أهدافنا
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-solar-100 shadow-sm">
              <h3 className="text-lg font-bold text-solar-800 mb-3">⚡ تقدير دقيق</h3>
              <p className="text-solar-600 text-sm leading-relaxed">
                حساب استهلاك الطاقة اليومية والشهرية وتحديد حجم النظام
                الشمسي المناسب لكل منزل أو منشأة تجارية.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-solar-100 shadow-sm">
              <h3 className="text-lg font-bold text-solar-800 mb-3">👥 إدارة شاملة</h3>
              <p className="text-solar-600 text-sm leading-relaxed">
                لوحة تحكم إدارية تتيح إضافة وتعديل وحذف المستخدمين والفنيين
                والأجهزة من مكان واحد.
              </p>
            </div>
          </div>
        </div>

        {/* الفئات المستهدفة */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-solar-900 mb-8 text-right">
            من المستفيدون؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-solar-50 p-6 rounded-xl border border-solar-100 text-center">
              <div className="text-2xl mb-3">🏠</div>
              <h4 className="font-bold text-solar-800 mb-2">الأسر والأفراد</h4>
              <p className="text-solar-600 text-sm">
                تقدير احتياجات الطاقة للمنزل واختيار النظام المناسب.
              </p>
            </div>
            <div className="bg-solar-50 p-6 rounded-xl border border-solar-100 text-center">
              <div className="text-2xl mb-3">🏪</div>
              <h4 className="font-bold text-solar-800 mb-2">أصحاب المحلات</h4>
              <p className="text-solar-600 text-sm">
                إدارة استهلاك الطاقة للمحلات التجارية والورش.
              </p>
            </div>
            <div className="bg-solar-50 p-6 rounded-xl border border-solar-100 text-center">
              <div className="text-2xl mb-3">👨‍🔧</div>
              <h4 className="font-bold text-solar-800 mb-2">الفنيون</h4>
              <p className="text-solar-600 text-sm">
                عرض خدماتهم واستلام طلبات العملاء عبر المنصة.
              </p>
            </div>
          </div>
        </div>

        {/* زر العودة */}
        <div className="text-center">
          <Link
            href="/"
            className="px-8 py-3 bg-solar-500 text-white rounded-xl font-semibold hover:bg-solar-600 transition shadow-lg"
          >
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </section>
  );
}
