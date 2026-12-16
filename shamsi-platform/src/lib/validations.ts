import { z } from "zod";

/**
 * التحقق من بيانات حاسبة الأحمال
 */
export const solarCalculationSchema = z.object({
  dailyWh: z.number().positive("الاستهلاك اليومي يجب أن يكون أكبر من صفر"),
  monthlyWh: z.number().positive("الاستهلاك الشهري يجب أن يكون أكبر من صفر"),
  systemSizeKW: z.number().positive("حجم المنظومة يجب أن يكون أكبر من صفر"),
  panelCount: z.number().int().nonnegative("عدد الألواح يجب أن يكون عدداً صحيحاً غير سالب"),
});

export type SolarCalculationInput = z.infer<typeof solarCalculationSchema>;

/**
 * التحقق من بيانات طلب عرض السعر
 */
export const quoteSchema = z.object({
  systemSizeKW: z.number().positive("حجم المنظومة مطلوب"),
  price: z.number().nonnegative().optional().nullable(),
  warrantyMonths: z.number().int().nonnegative().optional().nullable(),
  installationIncluded: z.boolean().optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
