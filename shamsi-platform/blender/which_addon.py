import bpy

print("=== legacy addons enabled (prefs.addons keys) ===")
try:
    keys = list(bpy.context.preferences.addons.keys())
    print(keys)
except Exception as e:
    print("prefs.addons err:", e)

for name in ("blender_mcp", "mcp"):
    try:
        m = __import__(name)
        print("IMPORT", name, "OK ->", getattr(m, "__file__", "?"), "version:", getattr(m, "__version__", "?"))
    except Exception as e:
        print("IMPORT", name, "FAIL:", e)

# find which module is serving the socket
import sys as _sys
print("=== search sys.modules for mcp-ish ===")
for k in sorted(_sys.modules):
    if "mcp" in k.lower() or "blender_mcp" in k.lower():
        mod = _sys.modules.get(k)
        print("MOD", k, getattr(mod, "__file__", ""))
