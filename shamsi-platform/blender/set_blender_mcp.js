const fs = require('fs');
const p = 'C:/Users/yassir/AppData/Local/Claude-Data/claude_pzs8sxrjxfjjc/claude_desktop_config.json';
let raw = fs.readFileSync(p, 'utf8');
const hadBom = raw.charCodeAt(0) === 0xFEFF;
raw = raw.replace(/^\uFEFF/, '');
const j = JSON.parse(raw);
const uvx = 'C:\\Users\\yassir\\.local\\bin\\uvx.exe';
if (!j.mcpServers) j.mcpServers = {};
j.mcpServers.blender = { command: uvx, args: ['mcp-for-blender'] };
// write WITHOUT BOM
fs.writeFileSync(p, JSON.stringify(j, null, 2));
// validate
const chk = JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
console.log('hadBom=' + hadBom);
console.log('mcpServers.blender = ' + JSON.stringify(chk.mcpServers.blender));
