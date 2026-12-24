import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { getCurrentUser } from "@/lib/server-auth";

const locationSchema = z.object({
  city: z.string().trim().max(120).default(""),
  lat: z.number(),
  lon: z.number(),
  peakSunHours: z.number().min(0).max(16),
  defaultTilt: z.number().min(0).max(90),
});

const applianceSchema = z.object({
  id: z.string().max(64),
  name: z.string().trim().max(120),
  category: z.string().max(40),
  watts: z.number().min(0),
  quantity: z.number().int().min(0),
  hoursMin: z.number().min(0),
  hoursExpected: z.number().min(0),
  hoursMax: z.number().min(0),
  startHour: z.number().min(0).max(24).optional(),
  endHour: z.number().min(0).max(24).optional(),
});

const saveSchema = z.object({
  title: z.string().trim().max(180).default("تصميم جديد"),
  scenario: z.enum(["ECONOMY", "BALANCED", "HIGH_RELIABILITY"]).default("BALANCED"),
  status: z.string().trim().max(20).default("draft"),
  currency: z.enum(["USD", "ILS", "JOD"]).default("JOD"),
  location: locationSchema,
  loads: z.object({
    appliances: z.array(applianceSchema),
    location: locationSchema,
    scenario: z.enum(["ECONOMY", "BALANCED", "HIGH_RELIABILITY"]).default("BALANCED"),
  }),
  summary: z.record(z.string(), z.unknown()).optional(),
  costs: z.record(z.string(), z.unknown()).optional(),
});

export async function GET() {
  const auth = await getCurrentUser();
  if (!auth?.id) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  try {
    const designs = await prisma.solarDesign.findMany({
      where: { userId: auth.id },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        title: true,
        scenario: true,
        status: true,
        currency: true,
        location: true,
        loads: true,
        summary: true,
        costs: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return NextResponse.json({ designs });
  } catch (error) {
    console.error("Designer GET failed:", error);
    return NextResponse.json({ error: "تعذر تحميل التصاميم" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const auth = await getCurrentUser();
  if (!auth?.id) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });

  const parsed = saveSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "بيانات التصميم غير صحيحة", details: parsed.error.flatten() }, { status: 400 });
  }

  const { title, scenario, status, currency, location, loads, summary, costs } = parsed.data;

  try {
    const design = await prisma.solarDesign.create({
      data: {
        userId: auth.id,
        title,
        scenario,
        status,
        currency,
        location: location as unknown as Prisma.InputJsonValue,
        loads: loads as unknown as Prisma.InputJsonValue,
        summary: (summary ?? {}) as Prisma.InputJsonValue,
        costs: (costs ?? {}) as Prisma.InputJsonValue,
      },
    });
    return NextResponse.json({ design }, { status: 201 });
  } catch (error) {
    console.error("Designer POST failed:", error);
    return NextResponse.json({ error: "تعذر حفظ التصميم" }, { status: 500 });
  }
}
