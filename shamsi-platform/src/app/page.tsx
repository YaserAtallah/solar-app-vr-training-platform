import Link from "next/link";

export default function HomePage() {
  return (
    <section className="min-h-screen flex flex-col bg-solar-50">
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-solar-200 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-solar-100 rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-solar-100 text-solar-700 text-sm font-semibold rounded-full mb-6 md:mb-8">
              <span className="text-xs">☀️</span>
              <span>طاقة نظيفة للمستقبل</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-solar-900 mb-6 md:mb-8 leading-tight">
              منصة شَمْسِي<br />
              <span className="text-solar-500">للطاقة الشمسية والتدريب الافتراضي</span>
            </h1>

            <p className="text-lg md:text-xl text-solar-600 mb-8 md:mb-10 max-w-lg md:max-w-xl leading-relaxed">
              قدر استهلاك الطاقة الشمسية لمنزلك أو منشأتك التجارية، إدارة الألواح
              الشمسية، والتدرب في مختبر افتراضي ثلاثي الأبعاد — كل ذلك من مكان واحد.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="/about"
                className="px-8 py-4 bg-solar-500 text-white rounded-xl font-semibold text-lg hover:bg-solar-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                معرفة المزيد
              </Link>
              <Link
                href="/login"
                className="px-8 py-4 border-2 border-solar-300 text-solar-700 rounded-xl font-semibold text-lg hover:bg-solar-50 hover:border-solar-500 transition-all"
              >
                تسجيل الدخول
              </Link>
            </div>
          </div>

          <div className="mt-16 md:mt-20 border-t border-solar-200 pt-8 md:pt-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-2xl font-bold text-solar-900">100%</div>
                <div className="text-sm text-solar-500 mt-1">طاقة نظيفة</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-solar-900">24/7</div>
                <div className="text-sm text-solar-500 mt-1">دعم فني</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-solar-900">3D/VR</div>
                <div className="text-sm text-solar-500 mt-1">مختبر افتراضي</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-solar-900">+50</div>
                <div className="text-sm text-solar-500 mt-1">فني معتمد</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-20 md:py-24 border-t border-solar-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-solar-900 mb-4">
              لماذا تختار شَمْسِي؟
            </h2>
            <p className="text-solar-600 max-w-2xl mx-auto">
              منصة متكاملة تجمع بين تقدير الطاقة، إدارة الأجهزة، والتدريب
              الافتراضي لمساعدتك في التحول إلى الطاقة الشمسية بسهولة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-solar-100 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-solar-100 text-solar-500 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                📊
              </div>
              <h3 className="text-xl font-bold text-solar-900 mb-3">تقدير دقيق للطاقة</h3>
              <p className="text-solar-600 text-sm leading-relaxed">
                حساب استهلاكك اليومي والشحري وتحديد حجم النظام الشمسي المناسب
                بدقة عالية.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-solar-100 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-solar-100 text-solar-500 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                👥
              </div>
              <h3 className="text-xl font-bold text-solar-900 mb-3">إدارة شاملة للمستخدمين</h3>
              <p className="text-solar-600 text-sm leading-relaxed">
                لوحة تحكم إدارية لإضافة وتعديل وحذف العملاء والفنيين والمدراء
                بسهولة تامة.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-solar-100 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 bg-solar-100 text-solar-500 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                🌐
              </div>
              <h3 className="text-xl font-bold text-solar-900 mb-3">مختبر تدريب افتراضي</h3>
              <p className="text-solar-600 text-sm leading-relaxed">
                تدرب على تصميم وتركيب الألواح الشمسية في بيئة ثلاثية الأبعاد
                تفاعلية مع تأثيرات الظلال الحقيقية.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-solar-900 py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ابدأ رحلتك مع الطاقة الشمسية اليوم
          </h2>
          <p className="text-solar-200 mb-8 max-w-lg mx-auto">
            انضم إلى آلاف المستخدمين المستفيدين من منصة شَمْسِي لتقدير الطاقة
            وإدارة الأنظمة الشمسية بكفاءة أعلى.
          </p>
          <Link
            href="/login"
            className="inline-block px-8 py-4 bg-solar-500 text-white rounded-xl font-semibold text-lg hover:bg-solar-400 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            إنشاء حساب مجاني
          </Link>
        </div>
      </div>
    </section>
  );
}
