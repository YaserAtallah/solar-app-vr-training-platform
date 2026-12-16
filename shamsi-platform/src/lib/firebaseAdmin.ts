import admin from "firebase-admin";
import fs from "fs";
import path from "path";

function initializeAdmin() {
  if (admin.apps.length) return admin.app();

  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (serviceAccountPath) {
    const absolutePath = path.resolve(process.cwd(), serviceAccountPath);
    if (!fs.existsSync(absolutePath)) {
      throw new Error("Firebase service account file was not found. Check FIREBASE_SERVICE_ACCOUNT_PATH.");
    }
    const serviceAccount = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
    return admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: projectId || serviceAccount.project_id,
    });
  }

  if (projectId && clientEmail && privateKey) {
    return admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
      projectId,
    });
  }

  if (process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.FIREBASE_USE_APPLICATION_DEFAULT_CREDENTIALS === "true") {
    return admin.initializeApp({ credential: admin.credential.applicationDefault(), projectId });
  }

  throw new Error("Firebase Admin credentials are missing. Configure a service account path or GOOGLE_APPLICATION_CREDENTIALS.");
}

const adminApp = initializeAdmin();
export const adminDb = adminApp.firestore();
export const adminAuth = adminApp.auth();
