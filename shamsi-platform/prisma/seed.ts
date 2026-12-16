import "dotenv/config";
import { prisma } from "../src/lib/prisma";

async function main() {
  console.info("Seeding SHAMS MySQL database...");

  const admin = await prisma.user.upsert({
    where: { email: "admin@shamsi.ps" },
    update: { name: "مدير النظام", role: "ADMIN", status: "ACTIVE" },
    create: {
      id: "seed-admin",
      email: "admin@shamsi.ps",
      name: "مدير النظام",
      role: "ADMIN",
      status: "ACTIVE",
      city: "غزة",
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: "customer@shamsi.ps" },
    update: { name: "مستخدم تجريبي", role: "USER", status: "ACTIVE" },
    create: {
      id: "seed-customer",
      email: "customer@shamsi.ps",
      name: "مستخدم تجريبي",
      role: "USER",
      status: "ACTIVE",
      city: "غزة",
    },
  });

  const technician = await prisma.user.upsert({
    where: { email: "technician@shamsi.ps" },
    update: { name: "فني الطاقة التجريبي", role: "TECHNICIAN", status: "ACTIVE" },
    create: {
      id: "seed-technician",
      email: "technician@shamsi.ps",
      name: "فني الطاقة التجريبي",
      role: "TECHNICIAN",
      status: "ACTIVE",
      phone: "+970599000000",
      city: "غزة",
    },
  });

  const trainee = await prisma.user.upsert({
    where: { email: "trainee@shamsi.ps" },
    update: { name: "متدرب تجريبي", role: "TRAINEE", status: "ACTIVE" },
    create: {
      id: "seed-trainee",
      email: "trainee@shamsi.ps",
      name: "متدرب تجريبي",
      role: "TRAINEE",
      status: "ACTIVE",
      city: "غزة",
    },
  });

  await prisma.technicianProfile.upsert({
    where: { userId: technician.id },
    update: {
      qualifications: ["دبلوم طاقة متجددة", "شهادة تركيب ألواح شمسية"],
      services: ["تركيب", "صيانة", "استشارة"],
      rating: 4.8,
      ratingCount: 12,
      availability: true,
      experienceYears: 5,
      contactFiles: [],
    },
    create: {
      userId: technician.id,
      qualifications: ["دبلوم طاقة متجددة", "شهادة تركيب ألواح شمسية"],
      services: ["تركيب", "صيانة", "استشارة"],
      rating: 4.8,
      ratingCount: 12,
      availability: true,
      experienceYears: 5,
      contactFiles: [],
    },
  });

  const devices = [
    { id: "seed-device-led", name: "مصابيح LED", watts: 10, quantity: 5, hours: 6 },
    { id: "seed-device-fan", name: "مراوح سقف", watts: 60, quantity: 2, hours: 8 },
    { id: "seed-device-tv", name: "تلفاز", watts: 100, quantity: 1, hours: 4 },
    { id: "seed-device-fridge", name: "ثلاجة", watts: 150, quantity: 1, hours: 24 },
  ];

  for (const item of devices) {
    await prisma.device.upsert({
      where: { id: item.id },
      update: {
        name: item.name,
        watts: item.watts,
        quantity: item.quantity,
        hours: item.hours,
        dailyWh: item.watts * item.quantity * item.hours,
        createdById: admin.id,
      },
      create: {
        ...item,
        dailyWh: item.watts * item.quantity * item.hours,
        createdById: admin.id,
      },
    });
  }

  const calculation = await prisma.solarCalculation.upsert({
    where: { id: "seed-calculation-01" },
    update: { userId: customer.id },
    create: {
      id: "seed-calculation-01",
      userId: customer.id,
      dailyWh: 3500,
      monthlyWh: 105000,
      systemSizeKW: 5.2,
      panelCount: 13,
      inverterCapacity: 5.5,
      batteryCapacity: 10000,
      estimatedCost: 4500,
      currency: "USD",
      devices: devices.map(({ id, ...device }) => ({
        ...device,
        dailyWh: device.watts * device.quantity * device.hours,
      })),
    },
  });

  const request = await prisma.quoteRequest.upsert({
    where: { id: "seed-quote-request-01" },
    update: { userId: customer.id, solarCalculationId: calculation.id },
    create: {
      id: "seed-quote-request-01",
      userId: customer.id,
      solarCalculationId: calculation.id,
      title: "طلب تركيب نظام شمسي منزلي",
      description: "طلب تجريبي لمقارنة عروض تركيب نظام شمسي.",
      systemSizeKW: 5.2,
      city: "غزة",
      status: "OPEN",
    },
  });

  await prisma.quote.upsert({
    where: {
      requestId_technicianId: {
        requestId: request.id,
        technicianId: technician.id,
      },
    },
    update: { price: 4500, status: "PENDING" },
    create: {
      requestId: request.id,
      technicianId: technician.id,
      price: 4500,
      currency: "USD",
      warrantyMonths: 12,
      installationIncluded: true,
      notes: "عرض تجريبي قابل للتعديل.",
      status: "PENDING",
    },
  });

  await prisma.vRSession.upsert({
    where: { id: "seed-vr-session-01" },
    update: { userId: trainee.id },
    create: {
      id: "seed-vr-session-01",
      userId: trainee.id,
      panelCount: 8,
      efficiencyScore: 85,
      shadowHits: 2,
      sessionDurationMinutes: 15,
      completed: true,
      panelPositions: [
        { x: 0, y: 0.5, z: 0, angle: 30 },
        { x: 2, y: 0.5, z: 0, angle: 30 },
        { x: 4, y: 0.5, z: 0, angle: 30 },
      ],
      interactions: [],
    },
  });

  await prisma.visualIdentity.upsert({
    where: { id: "default" },
    update: {
      primaryColor: "#eab308",
      secondaryColor: "#1e40af",
      fontFamily: "Tajawal, sans-serif",
    },
    create: {
      id: "default",
      primaryColor: "#eab308",
      secondaryColor: "#1e40af",
      logoUrl: "",
      fontFamily: "Tajawal, sans-serif",
    },
  });

  console.info("Seed completed. Created demo DB profiles:");
  console.info("admin@shamsi.ps, customer@shamsi.ps, technician@shamsi.ps, trainee@shamsi.ps");
  console.info("These are DB profiles, not Firebase Authentication login accounts.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
