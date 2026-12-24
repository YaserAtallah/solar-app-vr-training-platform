const net = require('net');
const host = process.argv[2] || '127.0.0.1';
const port = parseInt(process.argv[3] || '9876', 10);
const payload = JSON.stringify({
  type: 'execute',
  code: "print('blender-mcp-socket-probe ok')",
  strict_json: false,
}) + '\0';
const sock = net.connect(port, host, () => {
  sock.write(payload, 'utf8');
});
let buf = '';
sock.setEncoding('utf8');
sock.on('data', (d) => {
  buf += d;
  const i = buf.indexOf('\0');
  if (i !== -1) {
    const msg = buf.slice(0, i);
    try {
      const j = JSON.parse(msg);
      console.log('RESPONSE:', JSON.stringify(j, null, 2));
      process.exit(0);
    } catch {
      console.log('NON-JSON RESPONSE:', JSON.stringify(msg).slice(0, 2000));
      process.exit(0);
    }
  }
});
sock.on('error', (e) => {
  console.log('SOCKET ERROR:', e.message);
  process.exit(1);
});
setTimeout(() => {
  console.log('TIMEOUT - nothing complete received. Partial:', JSON.stringify(buf).slice(0, 1000));
  process.exit(2);
}, 15000);
