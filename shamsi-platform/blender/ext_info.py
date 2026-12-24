import bpy

print("=== installed packages ===")
try:
    for p in bpy.extensions.repo.packages():
        print("PKG", p.name, p.version, "| source:", p.source, "| id:", p.id)
except Exception as e:
    print("packages err:", e)

print("=== prefs extension sources ===")
try:
    for s in bpy.context.preferences.extensions.sources:
        print("SRC", s.name, s.type, s.path, getattr(s, "url", ""))
except Exception as e:
    print("sources err:", e)

print("=== prefs installed extensions ===")
try:
    for e in bpy.context.preferences.extensions.extensions:
        print("EXT", e.name, e.version, getattr(e, "source", ""))
except Exception as e:
    print("exts err:", e)

print("=== mcp module meta ===")
try:
    import mcp as mcp_mod
    print("mcp pkg dir:", getattr(mcp_mod, "__file__", "?"))
    print("mcp dir:", str(mcp_mod.__path__))
except Exception as e:
    print("mcp import err:", e)
