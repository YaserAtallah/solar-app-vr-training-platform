export type UserRole = "user" | "technician" | "trainee" | "admin";

export interface Device {
  name: string;
  watts: number;
  quantity: number;
  hours: number;
}

export interface AppUser {
  uid: string;
  email: string | null;
  role: UserRole;
  createdAt?: string;
}

export interface Quote {
  id: string;
  userId: string;
  technicianId?: string;
  systemSizeKW: number;
  price?: number;
  status: "pending" | "received" | "accepted" | "completed" | "rejected";
  warrantyMonths?: number;
  installationIncluded: boolean;
  createdAt: string;
}

export interface SolarCalculation {
  id: string;
  userId: string;
  dailyWh: number;
  monthlyWh: number;
  systemSizeKW: number;
  panelCount: number;
  createdAt: string;
}

export interface VRSession {
  id: string;
  userId: string;
  panelCount: number;
  efficiencyScore: number;
  shadowHits: number;
  createdAt: string;
}
