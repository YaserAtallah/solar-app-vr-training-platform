import bpy, time

sc = bpy.context.scene
cam_coll = bpy.data.collections["Camera"]
aim = bpy.data.objects.get("Aim")
if aim is None:
    aim = bpy.data.objects.new("Aim", None)
    cam_coll.objects.link(aim)
aim.location = (0, -1.5, 0.6)

cam = bpy.data.objects.get("SolarCam")
for c in cam.constraints:
    if c.type == "TRACK_TO":
        c.target = aim
        c.track_axis = "TRACK_NEGATIVE_Z"
        c.up_axis = "UP_Y"

fill = bpy.data.objects.get("Fill")
if fill:
    for c in fill.constraints:
        if c.type == "TRACK_TO":
            c.target = aim

t0 = time.time()
bpy.ops.render.render(write_still=True)
print("RENDER3_DONE %.1fs" % (time.time() - t0))
