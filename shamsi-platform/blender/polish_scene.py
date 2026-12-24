import bpy, math, time

sc = bpy.context.scene
mount = bpy.data.collections["MountingStructure"]
steel = bpy.data.materials["GalvSteel"]
conc = bpy.data.materials["ConcretePad"]

for ob in list(mount.objects):
    me = ob.data
    mount.objects.unlink(ob)
    bpy.data.objects.remove(ob, do_unlink=False)
    if me is not None and me.users == 0:
        bpy.data.meshes.remove(me)

def make_box(name, dims, loc, rot, material, coll):
    w, h, d = dims
    hw, hh, hd = w / 2, h / 2, d / 2
    mesh = bpy.data.meshes.new(name + "_mesh")
    verts = [(-hw, -hh, -hd), (hw, -hh, -hd), (hw, hh, -hd), (-hw, hh, -hd),
             (-hw, -hh, hd), (hw, -hh, hd), (hw, hh, hd), (-hw, hh, hd)]
    faces = [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1),
             (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    ob = bpy.data.objects.new(name, mesh)
    ob.location = loc
    ob.rotation_euler = rot
    ob.data.materials.append(material)
    coll.objects.link(ob)
    return ob

TILT = math.radians(25)
for ri, y in enumerate([-3.0, 0.0]):
    n = ri + 1
    make_box("Rail_R%d" % n, (5.6, 0.08, 0.06), (0.0, y, 0.5), (TILT, 0, 0), steel, mount)
    for sx in (-2.75, 2.75):
        s = "B" if sx > 0 else "F"
        make_box("FrontPost_R%d_%s" % (n, s), (0.07, 0.07, 0.5), (sx, y - 0.45, 0.25),
                 (0, 0, 0), steel, mount)
        make_box("Leg_R%d_%s" % (n, s), (0.06, 0.06, 0.92), (sx, y - 0.05, 0.275),
                 (-math.radians(61), 0, 0), steel, mount)
        make_box("RearPost_R%d_%s" % (n, s), (0.07, 0.07, 0.5), (sx, y + 0.5, 0.25),
                 (0, 0, 0), steel, mount)
        make_box("Pad_R%d_%sF" % (n, s), (0.5, 0.5, 0.05), (sx, y - 0.45, 0.025),
                 (0, 0, 0), conc, mount)
        make_box("Pad_R%d_%sR" % (n, s), (0.5, 0.5, 0.05), (sx, y + 0.5, 0.025),
                 (0, 0, 0), conc, mount)

aim = bpy.data.objects.get("Aim")
if aim:
    aim.location = (0, -1.5, 0.6)

cam = bpy.data.objects.get("SolarCam")
if cam:
    cam.location = (7.0, -7.0, 3.0)
    cam.data.lens = 50

sun = bpy.data.objects.get("Sun")
if sun:
    sun.data.energy = 4.0
    sun.rotation_euler = (math.radians(48), 0, math.radians(180))

t0 = time.time()
bpy.ops.render.render(write_still=True)
print("RENDER2_DONE %.1fs" % (time.time() - t0))
for name in ["SolarPanels", "MountingStructure", "Ground", "Lighting", "Camera"]:
    print("COLL %s: %d objects" % (name, len(bpy.data.collections[name].objects)))
