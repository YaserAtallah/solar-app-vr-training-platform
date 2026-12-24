const fs = require("fs");
const net = require("net");

const scriptPath = process.argv[2] || "D:\\Final\\shamsi-platform\\blender\\solar_scene.py";
const code = fs.readFileSync(scriptPath, "utf8");

const payload = Buffer.concat([
  Buffer.from(JSON.stringify({ type: "execute", code, strict_json: false }) + "\0", "utf8")
]);

const socket = net.createConnection(9876, "127.0.0.1", () => socket.write(payload));
let buf = Buffer.alloc(0);
const t0 = Date.now();
socket.on("data", (d) => {
  buf = Buffer.concat([buf, d]);
  const i = buf.indexOf(0);
  if (i !== -1) {
    const msg = buf.slice(0, i).toString("utf8");
    console.log("RESPONSE:", msg.length > 4000 ? msg.slice(0, 4000) + "..." : msg);
    socket.destroy();
    process.exit(0);
  }
});
setTimeout(() => {
  console.error("TIMEOUT after " + (Date.now() - t0) / 1000 + "s; partial:", buf.toString("utf8").slice(0, 2000));
  socket.destroy();
  process.exit(2);
}, 300000);
socket.on("error", (e) => {
  console.error("SOCKET_ERROR:", e.message);
  process.exit(1);
});
