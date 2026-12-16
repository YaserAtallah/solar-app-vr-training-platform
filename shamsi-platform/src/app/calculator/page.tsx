"use client";

import { useState } from "react";
import { SolarCalculator } from "@/components/SolarCalculator";
import type { Device } from "@/types";

const DEFAULT_DEVICES: Device[] = [
  { name: "مصابيح LED", watts: 10, quantity: 5, hours: 6 },
  { name: "مراوح سقف", watts: 60, quantity: 2, hours: 8 },
  { name: "تلفاز", watts: 100, quantity: 1, hours: 4 },
  { name: "ثلاجة", watts: 150, quantity: 1, hours: 24 },
];

export default function CalculatorPage() {
  const [devices, setDevices] = useState<Device[]>(DEFAULT_DEVICES);

  return (
    <section className="min-h-screen bg-solar-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-solar-900 mb-2">
            حاسبة الأحمال الشمسية
          </h1>
          <p className="text-solar-600">
            أدخل أجهزتك الكهربائية واحصل على تقدير لحجم المنظومة الشمسية المناسبة
          </p>
        </header>

        <SolarCalculator devices={devices} onChange={setDevices} />

        <div className="mt-8 text-center">
          <p className="text-sm text-solar-500">
            النتائج تقديرية وتعتمد على متوسط 5 ساعات سطوع شمسي فعالة في اليوم.
            استشر فنياً معتمداً لتصميم المنظومة النهائية.
          </p>
        </div>
      </div>
    </section>
  );
}
