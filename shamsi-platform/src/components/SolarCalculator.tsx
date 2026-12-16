"use client";

import type { Device } from "@/types";

type Props = {
  devices: Device[];
  onChange: (devices: Device[]) => void;
};

export function SolarCalculator({ devices, onChange }: Props) {
  const dailyWh = devices.reduce(
    (sum, d) => sum + (Number(d.watts) || 0) * (Number(d.quantity) || 0) * (Number(d.hours) || 0),
    0
  );
  const monthlyWh = dailyWh * 30;
  const systemKW = (dailyWh / 1000 / 5) * 1.3;
  const panels = Math.ceil(systemKW / 0.4);

  const handleUpdate = (index: number, field: keyof Device, value: number) => {
    const next = devices.map((d, i) => (i === index ? { ...d, [field]: value } : d));
    onChange(next);
  };

  return (
    <div className="bg-white rounded-xl border border-solar-100 shadow-sm p-6">
      <div className="flex flex-col gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-solar-700 mb-2">
            الأجهزة الكهربائية
          </label>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-solar-500 border-b border-solar-100">
                  <th className="pb-2 pr-2">الجهاز</th>
                  <th className="pb-2 pr-2">القدرة (واط)</th>
                  <th className="pb-2 pr-2">العدد</th>
                  <th className="pb-2 pr-2">ساعات التشغيل</th>
                  <th className="pb-2"></th>
                </tr>
              </thead>
              <tbody>
                {devices.map((d, i) => (
                  <tr key={i} className="border-b border-solar-50">
                    <td className="py-2 pr-2">
                      <input
                        type="text"
                        value={d.name}
                        onChange={(e) => {
                          const next = devices.map((x, j) => (j === i ? { ...x, name: e.target.value } : x));
                          onChange(next);
                        }}
                        className="w-32 px-2 py-1 border rounded text-right"
                      />
                    </td>
                    <td className="py-2 pr-2">
                      <input
                        type="number"
                        value={d.watts}
                        onChange={(e) =>
                          handleUpdate(i, "watts", parseInt(e.target.value) || 0)
                        }
                        className="w-20 px-2 py-1 border rounded text-right"
                      />
                    </td>
                    <td className="py-2 pr-2">
                      <input
                        type="number"
                        value={d.quantity}
                        onChange={(e) =>
                          handleUpdate(
                            i,
                            "quantity",
                            parseInt(e.target.value) || 0
                          )
                        }
                        className="w-20 px-2 py-1 border rounded text-right"
                      />
                    </td>
                    <td className="py-2 pr-2">
                      <input
                        type="number"
                        value={d.hours}
                        onChange={(e) =>
                          handleUpdate(i, "hours", parseInt(e.target.value) || 0)
                        }
                        className="w-20 px-2 py-1 border rounded text-right"
                      />
                    </td>
                    <td className="py-2">
                      <button
                        onClick={() => onChange(devices.filter((_, j) => j !== i))}
                        className="px-2 py-1 text-xs bg-red-50 text-red-600 rounded hover:bg-red-100 transition"
                        disabled={devices.length === 1}
                      >
                        إزالة
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={() =>
              onChange([...devices, { name: "جهاز جديد", watts: 100, quantity: 1, hours: 4 }])
            }
            className="mt-3 px-4 py-2 text-sm bg-solar-500 text-white rounded-lg hover:bg-solar-600 transition font-medium"
          >
            + إضافة جهاز
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-solar-50 p-4 rounded-lg border border-solar-100">
          <p className="text-xs text-solar-500">الاستهلاك اليومي</p>
          <p className="text-xl font-bold text-solar-900">
            {dailyWh.toLocaleString()} واط/ساعة
          </p>
        </div>
        <div className="bg-solar-50 p-4 rounded-lg border border-solar-100">
          <p className="text-xs text-solar-500">الاستهلاك الشهري</p>
          <p className="text-xl font-bold text-solar-900">
            {monthlyWh.toLocaleString()} واط/ساعة
          </p>
        </div>
        <div className="bg-solar-50 p-4 rounded-lg border border-solar-100">
          <p className="text-xs text-solar-500">حجم المنظومة المقترح</p>
          <p className="text-xl font-bold text-solar-900">
            {systemKW.toFixed(1)} كيلوواط
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-solar-200">
        <p className="text-sm text-solar-700 mb-2">التجهيز المقترح:</p>
        <ul className="text-sm text-solar-600 space-y-1 list-disc pr-4">
          <li>عدد الألواح الشمسية: {panels} لوح (400 واط لكل لوح)</li>
          <li>سعة التخزين المقترحة: {Math.ceil(monthlyWh / 3).toLocaleString()} واط/ساعة (يوم احتياطي)</li>
          <li>إنفرتر بقدرة: {systemKW.toFixed(1)} كيلوواط</li>
        </ul>
      </div>
    </div>
  );
}
