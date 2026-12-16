# النماذج ثلاثية الأبعاد (Public Models)

هذا المجلد يحوي ملفات النماذج ثلاثية الأبعاد المصدرة من بليندر بصيغة GLB/GLTF للاستخدام في ويب Three.js.

## الملفات المقترحة
- `solar_panel.glb` — لوح شمسي مع قاعدة التثبيت
- `roof.glb` — السطح الافتراضي
- `water_tank.glb` — خزان المياه (المسبب للظلال)
- `inverter.glb` — الإنفرتر
- `battery.glb` — البطارية

## مسار الوصول في الكود
```tsx
import solarPanelModel from "@/public/models/solar_panel.glb";
// أو مباشرة:
<gltfModel src="/models/solar_panel.glb" />
```

## ملاحظات
- تأكد من تحسين النماذج (Low Poly) قبل التصدير لأداء 60fps.
- حجم الملف الإجمالي يجب ألا يتجاوز بضع ميجابايتات لتحميل سريع.
- المسؤول: محمد الحلاق (3D/VR & Blender)
