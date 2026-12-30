"""Blender 5.x. Run in a fresh default scene from Blender's Text Editor."""
import bpy, os, math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parent
if not (root/'YXNU-Campus-16.glb').is_file():
    raise FileNotFoundError('Run build15.cjs first')
dest=root/'YXNU-Campus-16.blend'
assert not bpy.data.filepath and set(bpy.data.objects.keys()) <= {'Camera','Cube','Light'}
assert not dest.exists()
for obj in list(bpy.data.objects):
    bpy.data.objects.remove(obj,do_unlink=True)
bpy.ops.import_scene.gltf(filepath=str(root/'YXNU-Campus-16.glb'),merge_vertices=True)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
scene.render.engine='CYCLES'
scene.cycles.samples=32
scene.cycles.use_denoising=True
scene.render.resolution_x=1920
scene.render.resolution_y=1080
scene.render.fps=30
scene.world.use_nodes=True
bg=scene.world.node_tree.nodes.get('Background')
bg.inputs[0].default_value=(.55,.72,.96,1)
bg.inputs[1].default_value=.62
bpy.ops.object.light_add(type='SUN',location=(0,0,180))
sun=bpy.context.object
sun.name='Afternoon'
sun.data.energy=2.8
sun.data.angle=.07
sun.rotation_euler=Vector((.63,.46,-1)).to_track_quat('-Z','Y').to_euler()
cams=bpy.data.collections.new('15 | Cameras')
scene.collection.children.link(cams)
for name,eye,target,lens in [
('校训四楼',(41.67709301381779,69.40210639697833,53),(2.9982380729490075,132.48892102938174,35),27),
('主席台校训',(-208.17542135985812,-111.32639370026794,-6.871382249248164),(-223.03360609835727,-123.11712325435714,-5.77),19),
('文学院校徽',(-448,-274.4197940607127,12.44039592872611),(-448,-285.4,13.1),19),
('双创校徽',(-45.85918882978643,523.8957811095931,17.400359935205554),(-40.14082274995034,515.7140501698914,18),19),
('活动中心校徽',(-21.421913254513647,543.0451241552947,17.280431922246663),(-14.559873958710332,533.2270470276526,18),19),
('东门外景',(380.5354560656091,-41.957190572387844,-15.851312335947265),(318,-35,-19),19),
('场馆全貌',(75.28959368428329,-107.39132219423232,213.59807598929444),(-108,-87,-5),19),
('主席台',(-182.93165530504143,-91.94240196878012,1.5752778288383658),(-217,-119,-5),19),
('旗台步道',(-166.69344318867937,-78.11812396066335,5.475021907881727),(-130,-49,-5),19),
('图书馆小路',(56.51102462787661,-60.62451899794606,11.55293108630286),(-30,-51,-7),19),
('文学院至红塔',(-490.7930168727252,-266.0778752161507,10.365515405808695),(-393,-266,4),19),
('品味苑',(-230.039429714711,172.9201543318151,19.01865842121054),(-240,202,15),19),
('事务中心',(-209.3686111203492,230.83803458571197,21.2356277711284),(-223,264,18),19),
('滋味苑',(-67.23776376808624,490.6294231068414,29.767664095394384),(-53,468,26),19),
('龙马沿街',(-122.92554619406414,606.1749442818161,91.92406036572453),(-77,477,24),19),
('宿舍院落',(-258.3599785125457,73.11201960312235,164.23712046313216),(-270,105,13),19),
('西门球场',(-455.3750655074541,-200.64464666544117,17.549463574493366),(-423,-177,2),19),
('棕榈步道',(-451,-190.97550250093954,1.600285815826552),(-451,-151,3),19),
('西门入口',(-530.5541238529371,-218.1840954028549,2.2400194396850743),(-511,-214,2.6),19),
('桥头',(-451,-239.99628807918867,2.4639802029200712),(-451,-211,2),19),
('山水西路',(-361.0086133445416,-211.0342352003801,1.1400573321866776),(-404,-211,2),19),
('音乐学院',(-431.11790144884736,-183.11589751531955,1.6088679665130075),(-424,-144,6),19),
('西门台阶',(-451,-135.11147722041292,3.631218580758828),(-451,-105,11),19),
('北门',(-10.832462213081111,585.4988837728375,13.206967730104349),(13.74881904241155,550.3284475717085,16),19),
('工学院',(40.2291600435949,629.4596506465344,27.012976076975946),(56.846354038039394,558.4894816545092,23),19),
('活动中心',(-39.56992647667975,548.6699930443879,14.839874005669879),(-18.54354055591763,530.1987801235812,14),19),
('上坡岔路',(13.327431416125904,550.9313610843193,15.705846849148964),(33.226312685827914,522.4604149649622,20),19),
('双楼内院',(95.42794110787293,564.6566284350312,16.956515360751983),(97.62583462152469,533.3094506112171,23),19),
('东北片区',(-103.00497952922694,626.4414089429911,155.56175488487287),(39.94210951781272,519.8339966982912,20),19),
('东门',(354.5042600354901,-39.06116961079579,-22.46608336841864),(318,-35,-18),19),
('田径场',(-31.000256463586737,15.473545688371175,80.8182791516899),(-175,-85,-4),19),
('龙马公寓',(-224.33058597603173,573.8125270291785,94.92103603760492),(-135,446,38),19),
('教学楼群',(93.39950055964717,-14.959282847190195,145.2200344609342),(-20,170,21),19),
('图书馆',(263.7771225280021,-168.65738113544643,88.83015631812381),(124,-101,6),19),
('红塔',(-85,-319,38),(-75,-266,28),19),
('西门俯瞰',(-501.8771748841307,-281.85703420160877,176.43254968750466),(-431,-176,2),19),
('卫星图方向',(-88.18571091287636,135,1016.9983704715114),(-90,135,7),19),
('全校鸟瞰',(218.0361383902411,-388.8820747047739,845.817969933055),(-90,125,8),19)]:
    cam=bpy.data.objects.new(name,bpy.data.cameras.new(name))
    cams.objects.link(cam)
    cam.location=eye
    cam.rotation_euler=(Vector(target)-Vector(eye)).to_track_quat('-Z','Y').to_euler()
    cam.data.clip_end=3500
    cam.data.lens=lens
    scene.camera=cam
bpy.ops.object.select_all(action='DESELECT')
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            sp=area.spaces.active
            sp.clip_end=5000
            sp.shading.color_type='VERTEX'
            sp.shading.light='FLAT'
            scene.camera=bpy.data.objects['校训四楼']
            sp.clip_start=.12
            sp.region_3d.view_rotation=scene.camera.rotation_euler.to_quaternion()
            sp.region_3d.view_location=(2.9982380729490075,132.48892102938174,35)
            sp.region_3d.view_distance=76
            sp.overlay.show_overlays=False
scene['Accuracy']='720yun visual estimates, local XYZ in approximate metres. Not surveyed.'
assert len([ob for ob in scene.objects if ob.type=='MESH'])>=44
import json
from mathutils import Matrix
data=json.loads((root/'flight16.json').read_text(encoding='utf8'))
poses=data['frames']
scene.frame_start=1
scene.frame_end=len(poses)
scene.render.fps=30
cam=bpy.data.objects.new('FPV | One Take',bpy.data.cameras.new('Campus FPV'))
cams.objects.link(cam)
cam.data.sensor_fit='VERTICAL'
cam.data.sensor_height=24
cam.data.lens=15.84
cam.data.clip_start=.05
cam.data.clip_end=3000
cam.rotation_mode='QUATERNION'
last=None
for i,(x,y,z,a,b,r) in enumerate(poses):
    cam.location=(x,y,z)
    right=Vector((math.cos(a),-math.sin(a),0))
    forward=Vector((math.sin(a)*math.cos(b),math.cos(a)*math.cos(b),-math.sin(b)))
    up=right.cross(forward)
    q=Matrix((right*math.cos(r)-up*math.sin(r),right*math.sin(r)+up*math.cos(r),-forward)).transposed().to_quaternion()
    if last is not None and last.dot(q)<0:q.negate()
    last=q.copy()
    cam.rotation_quaternion=q
    cam.keyframe_insert('location',frame=i+1)
    cam.keyframe_insert('rotation_quaternion',frame=i+1)
for f,label in data['markers']:
    scene.timeline_markers.new(label,frame=f)
scene.camera=cam
scene.frame_set(1)
scene.render.use_motion_blur=False
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.region_3d.view_perspective='CAMERA'
scene['Interiors']='Fictional sets for camera travel. No measured interiors.'
bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)