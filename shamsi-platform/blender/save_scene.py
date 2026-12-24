import bpy

path = "D:/Final/shamsi-platform/blender/solar_scene.blend"
bpy.ops.wm.save_as_mainfile(filepath=path)
import os
print("SAVED", path, os.path.exists(path), os.path.getsize(path) if os.path.exists(path) else 0)
