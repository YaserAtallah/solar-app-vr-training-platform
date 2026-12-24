import bpy, os

print("scene.camera:", bpy.context.scene.camera)
cam = bpy.data.objects.get("SolarCam")
if cam:
    print("cam loc:", tuple(round(v, 2) for v in cam.location), "lens:", cam.data.lens)
    for c in cam.constraints:
        print("cam constraint:", c.type, c.target)
aim = bpy.data.objects.get("Aim")
print("Aim exists:", aim is not None)
sun = bpy.data.objects.get("Sun")
if sun:
    print("sun energy:", sun.data.energy, "rot:", tuple(round(v, 2) for v in sun.rotation_euler))
p = "D:/Final/shamsi-platform/blender/solar_render.png"
print("png mtime:", os.path.getmtime(p) if os.path.exists(p) else "MISSING")
print("mount:", len(bpy.data.collections["MountingStructure"].objects), "objects")
for name in bpy.data.collections["Camera"].objects:
    print("cam coll has:", name.name)
