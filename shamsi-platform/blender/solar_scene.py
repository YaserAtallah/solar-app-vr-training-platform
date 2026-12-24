import bpy
import math
import time

sc = bpy.context.scene

# ---------- Collections ----------
COLL_NAMES = ["SolarPanels", "MountingStructure", "Ground", "Lighting", "Camera"]
colls = {}
for name in COLL_NAMES:
    old = bpy.data.collections.get(name)
    if old:
        bpy.data.collections.remove(old)
    c = bpy.data.collections.new(name)
    sc.collection.children.link(c)
    colls[name] = c

# ---------- Materials ----------
def make_mat(name, color, roughness, metallic):
    m = bpy.data.materials.get(name)
    if m is None:
        m = bpy.data.materials.new(name)
    m.use_nodes = True
    node = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if node:
        try:
            node.inputs["Base Color"].default_value = (color[0], color[1], color[2], 1.0)
            node.inputs["Roughness"].default_value = roughness
            node.inputs["Metallic"].default_value = metallic
        except Exception as e:
            print("material input tweak skipped:", e)
    return m

mat_cell   = make_mat("PanelCell",   (0.01, 0.04, 0.15), 0.12, 0.3)
mat_frame  = make_mat("AluFrame",    (0.85, 0.86, 0.88), 0.35, 0.9)
mat_steel  = make_mat("GalvSteel",   (0.45, 0.45, 0.48), 0.45, 0.8)
mat_ground = make_mat("Ground",      (0.16, 0.28, 0.12), 0.95, 0.0)
mat_conc   = make_mat("ConcretePad", (0.55, 0.55, 0.53), 0.90, 0.0)

# ---------- Geometry helpers (no bpy.ops, safe in any context) ----------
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
    if material:
        ob.data.materials.append(material)
    coll.objects.link(ob)
    return ob

# ---------- Layout constants ----------
TILT = math.radians(25)          # panel tilt, face toward +Y (sun side)
ROWS_Y = [-3.0, 0.0]             # two rows, row 0 shadows row 1 slightly
N_PANELS = 4
PITCH = 1.25
PANEL_L, PANEL_W = 1.1, 0.7

# ---------- Solar panels + frames ----------
for ri, y in enumerate(ROWS_Y):
    for i in range(N_PANELS):
        x = (i - (N_PANELS - 1) / 2.0) * PITCH
        z = 0.62
        make_box("Panel_R%d_P%d" % (ri + 1, i + 1),
                 (PANEL_L, PANEL_W, 0.03), (x, y, z), (TILT, 0, 0),
                 mat_cell, colls["SolarPanels"])
        make_box("Frame_R%d_P%d" % (ri + 1, i + 1),
                 (PANEL_L + 0.1, PANEL_W + 0.1, 0.06), (x, y, z - 0.025), (TILT, 0, 0),
                 mat_frame, colls["SolarPanels"])

# ---------- Mounting structure ----------
for ri, y in enumerate(ROWS_Y):
    m = colls["MountingStructure"]
    make_box("Rail_R%d" % (ri + 1), (5.6, 0.08, 0.06), (0.0, y, 0.5), (TILT, 0, 0),
             mat_steel, m)
    for side, sx in (("F", -2.75), ("B", 2.75)):
        make_box("Post_R%d_%s" % (ri + 1, side), (0.08, 0.08, 1.05),
                 (sx, y, 0.525), (0, 0, 0), mat_steel, m)
        make_box("Leg_R%d_%s" % (ri + 1, side), (0.05, 0.05, 1.4),
                 (sx, y - 0.4, 0.55), (math.radians(-20), 0, 0), mat_steel, m)
        make_box("Pad_R%d_%s" % (ri + 1, side), (0.5, 0.5, 0.04),
                 (sx, y - 0.62, 0.02), (0, 0, 0), mat_conc, m)

# ---------- Ground ----------
gm = bpy.data.meshes.new("Ground_mesh")
S = 40.0
gm.from_pydata([(-S, -S, 0), (S, -S, 0), (S, S, 0), (-S, S, 0)], [], [(0, 1, 2, 3)])
gm.update()
ground = bpy.data.objects.new("Ground", gm)
ground.data.materials.append(mat_ground)
colls["Ground"].objects.link(ground)

# ---------- Lighting ----------
sun_data = bpy.data.lights.new("Sun", type='SUN')
sun_data.energy = 4.5
sun_data.angle = math.radians(1.0)
sun = bpy.data.objects.new("Sun", sun_data)
sun.rotation_euler = (math.radians(50), 0, math.radians(180))  # from +Y sky, toward -Y
colls["Lighting"].objects.link(sun)

fill_data = bpy.data.lights.new("Fill", type='AREA')
fill_data.energy = 120
fill_data.size = 6
fill = bpy.data.objects.new("Fill", fill_data)
fill.location = (-6, -8, 5)
colls["Lighting"].objects.link(fill)

aim = bpy.data.objects.new("Aim", None)
aim.location = (0, -1.5, 0.9)
colls["Camera"].objects.link(aim)
fill.constraints.new('TRACK_TO').target = aim

# World sky
world = sc.world
if world is None:
    world = bpy.data.worlds.new("World")
    sc.world = world
world.use_nodes = True
bg_node = next((n for n in world.node_tree.nodes if n.type == "BACKGROUND"), None)
if bg_node:
    try:
        bg_node.inputs["Color"].default_value = (0.45, 0.65, 0.95, 1.0)
        bg_node.inputs["Strength"].default_value = 1.0
    except Exception as e:
        print("world tweak skipped:", e)

# ---------- Camera ----------
cam_data = bpy.data.cameras.new("SolarCam")
cam_data.lens = 45
cam = bpy.data.objects.new("SolarCam", cam_data)
cam.location = (9.5, -9.0, 4.2)
cam.constraints.new('TRACK_TO').target = aim
cam.constraints[-1].track_axis = 'TRACK_NEGATIVE_Z'
cam.constraints[-1].up_axis = 'UP_Y'
colls["Camera"].objects.link(cam)
sc.camera = cam

# ---------- Render ----------
try:
    sc.render.engine = "BLENDER_EEVEE_NEXT"
except Exception:
    try:
        sc.render.engine = "BLENDER_EEVEE"
    except Exception:
        sc.render.engine = "BLENDER_WORKBENCH"
sc.render.resolution_x = 1280
sc.render.resolution_y = 720
sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = "PNG"
sc.render.filepath = "D:/Final/shamsi-platform/blender/solar_render.png"
try:
    sc.view_settings.view_transform = "AgX"
except Exception:
    pass

t0 = time.time()
bpy.ops.render.render(write_still=True)
print("RENDER_DONE %.1fs engine=%s" % (time.time() - t0, sc.render.engine))
for name in COLL_NAMES:
    print("COLL %s: %d objects" % (name, len(colls[name].objects)))
