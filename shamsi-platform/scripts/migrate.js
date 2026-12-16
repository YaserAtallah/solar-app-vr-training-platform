const admin=require("firebase-admin"),fs=require("fs"),path=require("path");
function init(){
 if(admin.apps.length)return admin.app();
 const projectId=process.env.FIREBASE_PROJECT_ID||process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
 const keyPath=process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
 if(keyPath){const p=path.resolve(process.cwd(),keyPath);if(!fs.existsSync(p))throw new Error("Firebase service account file missing");const key=JSON.parse(fs.readFileSync(p,"utf8"));return admin.initializeApp({credential:admin.credential.cert(key),projectId:projectId||key.project_id});}
 if(process.env.GOOGLE_APPLICATION_CREDENTIALS||process.env.FIREBASE_USE_APPLICATION_DEFAULT_CREDENTIALS==="true")return admin.initializeApp({credential:admin.credential.applicationDefault(),projectId});
 throw new Error("Configure Firebase Admin credentials.");
}
const app=init(),db=app.firestore();
const migrations=[{id:"001_core_schema",up:async()=>{
 const now=admin.firestore.FieldValue.serverTimestamp(),b=db.batch();
 b.set(db.collection("system").doc("schema"),{application:"SHAMS",schemaVersion:"1.0.0",collections:["users","technicians","devices","solar_calculations","quote_requests","quotes","vr_sessions","visual_identity","audit_logs"],roles:["user","technician","trainee","admin"],updatedAt:now},{merge:true});
 b.set(db.collection("visual_identity").doc("default"),{primaryColor:"#eab308",secondaryColor:"#1e40af",logoUrl:"",fontFamily:"Tajawal, sans-serif",updatedAt:now},{merge:true});
 await b.commit();
}}];
async function main(){for(const m of migrations){const ref=db.collection("_migrations").doc(m.id),s=await ref.get();if(s.exists&&s.data().status==="completed"){console.log("SKIP",m.id);continue;}
 await ref.set({status:"running",startedAt:admin.firestore.FieldValue.serverTimestamp()},{merge:true});
 try{await m.up();await ref.set({status:"completed",completedAt:admin.firestore.FieldValue.serverTimestamp()},{merge:true});console.log("DONE",m.id);}
 catch(e){await ref.set({status:"failed",error:String(e.message||e)},{merge:true});throw e;}}
 console.log("Firestore migration complete. Deploy rules and indexes with Firebase CLI.");
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>app.delete());