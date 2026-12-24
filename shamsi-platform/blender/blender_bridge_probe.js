const { spawn } = require('child_process');

const Uvx = 'C:\\Users\\yassir\\.local\\bin\\uvx.exe';
const child = spawn(Uvx, ['mcp-for-blender'], {
  cwd: process.env.USERPROFILE || 'C:\\',
  stdio: ['pipe', 'pipe', 'pipe'],
});

let out = '', err = '', responded = false;
child.stdout.on('data', d => {
  out += d.toString();
  if (!responded && out.includes('"result"')) {
    responded = true;
    finish(0, 'responded');
  }
});
child.stderr.on('data', d => { err += d.toString(); });
child.on('exit', (code, signal) => {
  if (!responded) finish(code === null ? -1 : code, 'exited');
});

const init = JSON.stringify({
  jsonrpc: '2.0', id: 1, method: 'initialize',
  params: {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'agnes-bridge-probe', version: '0.1' },
  },
}) + '\n';
try { child.stdin.write(init); } catch (_) {}

let done = false;
function finish(code, how) {
  if (done) return; done = true;
  try { child.stdin.end(); } catch (_) {}
  setTimeout(() => {
    try { child.kill(); } catch (_) {}
    console.log('how=' + how + ' exitCode=' + code + ' responded=' + responded);
    console.log('--- STDOUT (' + out.length + ' bytes) ---');
    console.log(out.slice(0, 6000));
    console.log('--- STDERR (' + err.length + ' bytes) ---');
    console.log(err.slice(0, 6000));
    process.exit(0);
  }, 1500);
}

const hard = setTimeout(() => finish(-99, 'timeout'), 150000);
hard.unref();
