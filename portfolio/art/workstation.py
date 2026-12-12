"""Run with Blender 4.3 bpy or blender -b -P workstation.py"""
import bpy as b, os
from math import pi, sin, cos
from mathutils import Vector
from pathlib import Path
root = Path(__file__).resolve().parents[1]
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.world=b.data.worlds.new("Studio")
s.world.color=(.48,.42,.37)
s.render.engine="CYCLES"
s.cycles.samples=int(os.getenv("SAMPLES","24"))
s.cycles.use_denoising=True
s.cycles.max_bounces=4
s.render.resolution_x=3960
s.render.resolution_y=2880
s.render.resolution_percentage=int(os.getenv("SIZE","100"))
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
def material(hex):
    if hex in b.data.materials:return b.data.materials[hex]
    m=b.data.materials.new(hex)
    m.diffuse_color=tuple((x/255)**2.2 for x in bytes.fromhex(hex))+(1,)
    return m
def finish(o,c,r=0):
    o.data.materials.append(material(c))
    if r:
        mod=o.modifiers.new("Soft edges","BEVEL")
        mod.width=r
        mod.segments=6
        o.modifiers.new("Normals","WEIGHTED_NORMAL")
    return o
def box(x,y,z,w,d,h,c,r=0,angle=0):
    b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    o=b.context.object
    o.dimensions=(w,d,h)
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.rotation_euler.z=angle
    return finish(o,c,r)
def label(text,x,y,z,size,c,flat=False,angle=0):
    b.ops.object.text_add(location=(x,y,z),rotation=(0 if flat else pi/2,0,angle))
    t=b.context.object
    t.data.body=text
    t.data.size=size
    t.data.align_x='CENTER'
    t.data.align_y='CENTER'
    finish(t,c)
ivory='e5dcc4'
shade='b5aa92'
dark='312d29'
floor=box(0,0,-.11,200,200,.2,'e6b685')
# Case, recessed tube, disk drive and badge
box(0,1.75,.23,4.16,3.2,.46,shade,.13)
box(0,1.99,3,4.5,3.15,5.35,'d0c5ab',.23)
box(0,.43,3,4.45,.13,5.24,'716854',.06)
box(0,.20,3,4.55,.46,5.4,ivory,.16)
box(0,-.035,3.65,4.05,.24,3.26,'b4a994',.118)
box(0,-.112,3.65,3.89,.21,3.09,'675e52',.10)
box(0,-.165,3.65,3.8,.21,3,'242321',.104)
box(0,-.225,3.65,3.66,.15,2.82,'141e1f',.074)
box(.86,-.046,1.34,2.18,.09,.215,shade,.044)
box(.86,-.085,1.35,2.06,.05,.105,dark,.024)
box(1.85,-.04,1.06,.07,.045,.07,dark,.02)
box(-1.65,-.04,1.27,.47,.06,.54,'b4ab96',.03)
box(-1.65,-.067,1.27,.43,.04,.49,ivory,.019)
for i,c in enumerate(['609336','ffbc19','ff7711','db3734','993588','0683bd']):
    box(-1.65,-.091,1.43-i*.064,.294,.02,.064,c,.007)
label('Rachintosh',-1,-.034,1.26,.175,'635849')
for i in range(14):box(-1.89+i*.106,-.032,.56,.05,.025,.27,'615745',.012)
for i in range(26):box(-1.79+i*.14,2.92,5.679,.072,.65,.012,dark,.005)
for loc,power,size,col in [((-6,-5,10),1700,5,(1,.86,.7)),((5,-4,6),460,6,(.82,.9,1)),((2,6,9),1100,4,(1,.81,.59))]:
    b.ops.object.light_add(type='AREA',location=loc)
    l=b.context.object
    l.data.energy=power
    l.data.size=size
    l.data.color=col
    l.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
a=pi/12
b.ops.object.camera_add(location=(0,-30*cos(a),3.28/cos(a)+30*sin(a)),rotation=(pi/2-a,0,0))
s.camera=b.context.object
s.camera.data.type='ORTHO'
s.camera.data.ortho_scale=22
s.render.filepath='/tmp/rachintosh.png'
b.ops.wm.save_as_mainfile(filepath=str(root/'art/Rachintosh.blend'),compress=True)
b.ops.render.render(write_still=True)
from PIL import Image
def webp(name):
    Image.open(s.render.filepath).convert("RGB").save(root/'public'/name, quality=94)
webp("studio.webp")
# Make a clean background plate with the same cast shadows.
parts=[o for o in s.objects if o.type in {'MESH','FONT'} and o!=floor]
for part in parts:
    part.visible_camera=False
s.cycles.samples=5
s.render.resolution_percentage=45
s.render.filepath='/tmp/rachintosh-floor.png'
b.ops.render.render(write_still=True)
webp("floor.webp")
for part in parts:
    part.visible_camera=True
    part.select_set(True)
s.camera.select_set(False)
floor.select_set(False)
b.context.view_layer.objects.active=parts[0]
b.ops.object.convert(target='MESH')
b.ops.object.join()
b.ops.export_scene.gltf(filepath=str(root/'public'/'mac.glb'),use_selection=True,export_yup=False,export_texcoords=False,export_materials='NONE')
