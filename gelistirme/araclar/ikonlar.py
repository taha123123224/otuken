# ÖTÜKEN — özgün eşya simgeleri (Blender, prosedürel). Kullanım: blender -b -P icons.py -- OUTDIR [id,id,...]
import bpy, bmesh, math, sys, os, random
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index('--')+1:]
OUT = argv[0]; ONLY = set(argv[1].split(',')) if len(argv) > 1 and argv[1] else None
os.makedirs(OUT, exist_ok=True)
RES = 160

def hexc(h, a=1.0):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), a)

def mix(a, b, t): return tuple(a[i]*(1-t)+b[i]*t for i in range(4))

# ---------------- sahne ----------------
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_EEVEE'
    try: sc.eevee.use_raytracing = True
    except: pass
    try: sc.eevee.taa_render_samples = 12
    except: pass
    sc.render.resolution_x = sc.render.resolution_y = RES
    sc.render.film_transparent = True
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'Standard'
    try: sc.view_settings.look = 'None'
    except: pass
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.05, 0.055, 0.07, 1); bg.inputs[1].default_value = 1.0
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'
    co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
    def light(name, typ, loc, energy, col, size=2):
        l = bpy.data.lights.new(name, typ); l.energy = energy; l.color = col
        if typ == 'AREA': l.size = size
        o = bpy.data.objects.new(name, l); o.location = loc; sc.collection.objects.link(o)
        o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        return o
    light('key', 'AREA', (3, -4, 5), 700, (1, .95, .88), 3)
    light('fill', 'AREA', (-4, -3, 1.5), 180, (.75, .85, 1), 4)
    light('rim', 'AREA', (-1.5, 4, 3.5), 1100, (1, .9, .75), 2)
    light('rim2', 'AREA', (4, 3, 0.5), 300, (.7, .8, 1), 2)
    return sc

def link(o):
    bpy.context.scene.collection.objects.link(o); return o

# ---------------- malzemeler ----------------
def mat(name, col, metal=0.0, rough=0.4, emit=None, estr=0.0, trans=0.0, ior=1.45, coat=0.0, alpha=1.0, sss=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = col
    p.inputs['Metallic'].default_value = metal
    p.inputs['Roughness'].default_value = rough
    p.inputs['IOR'].default_value = ior
    if trans: p.inputs['Transmission Weight'].default_value = trans
    if coat: p.inputs['Coat Weight'].default_value = coat
    if emit is not None:
        p.inputs['Emission Color'].default_value = emit; p.inputs['Emission Strength'].default_value = estr
    if alpha < 1:
        p.inputs['Alpha'].default_value = alpha
    try:
        m.surface_render_method = 'BLENDED' if (trans or alpha < 1) else 'DITHERED'
        if trans: m.use_raytrace_refraction = True
    except: pass
    return m

def noise_bump(m, scale=30, strength=0.25, col2=None, cscale=8):
    nt = m.node_tree; p = nt.nodes['Principled BSDF']
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale
    b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = strength
    nt.links.new(n.outputs['Fac'], b.inputs['Height']); nt.links.new(b.outputs['Normal'], p.inputs['Normal'])
    if col2:
        n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = cscale
        r = nt.nodes.new('ShaderNodeValToRGB')
        r.color_ramp.elements[0].color = p.inputs['Base Color'].default_value[:]
        r.color_ramp.elements[1].color = col2
        nt.links.new(n2.outputs['Fac'], r.inputs['Fac']); nt.links.new(r.outputs['Color'], p.inputs['Base Color'])
    return m

def stripes(m, col2, scale=12.0, axis='Z'):
    nt = m.node_tree; p = nt.nodes['Principled BSDF']
    w = nt.nodes.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = scale
    w.bands_direction = axis
    w.inputs['Distortion'].default_value = 4
    r = nt.nodes.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color = p.inputs['Base Color'].default_value[:]; r.color_ramp.elements[1].color = col2
    nt.links.new(w.outputs['Fac'], r.inputs['Fac']); nt.links.new(r.outputs['Color'], p.inputs['Base Color'])
    return m

GOLD = lambda: mat('gold', hexc('#e8b04a'), 1, .22)
BRONZE = lambda: mat('bronze', hexc('#b0763a'), 1, .3)
SILVER = lambda: mat('silver', hexc('#d8dde4'), 1, .2)
IRON = lambda: mat('iron', hexc('#5c626a'), 1, .38)
def WOOD(c='#7a4a26'): return noise_bump(stripes(mat('wood', hexc(c), 0, .55), mix(hexc(c), (0, 0, 0, 1), .45), 6, 'X'), 60, .15)
def LEATHER(c): return noise_bump(mat('lea', hexc(c), 0, .62), 90, .25, mix(hexc(c), (0, 0, 0, 1), .3), 14)
def CLOTH(c): return noise_bump(mat('cl', hexc(c), 0, .75), 160, .2)
def GLASS():
    m = mat('glass', (0.1, 0.12, .16, 1), 0, .05, coat=0, alpha=.16)
    try: m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .25
    except: pass
    return m
def GEM(c, e=1.6): return mat('gem', hexc(c), .6, .12, emit=hexc(c), estr=e*.1, coat=.5)
def GLOW(c, e=4): return mat('glow', hexc(c), 0, .2, emit=hexc(c), estr=e)

def setmat(o, m):
    o.data.materials.clear(); o.data.materials.append(m); return o

def smooth(o, ang=40):
    for p in o.data.polygons: p.use_smooth = True
    try:
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.shade_auto_smooth(angle=math.radians(ang))
    except: pass
    return o

def sub(o, lv=2):
    m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = lv; return o

def bevel(o, w=0.02, seg=3):
    m = o.modifiers.new('b', 'BEVEL'); m.width = w; m.segments = seg; m.limit_method = 'ANGLE'; return o

# ---------------- ilkel şekiller ----------------
def mesh_from_bm(bm, name='m'):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    return link(bpy.data.objects.new(name, me))

def cyl(r1, r2, h, loc=(0, 0, 0), seg=32, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r1, radius2=r2, depth=h)
    o = mesh_from_bm(bm, 'cyl'); o.location = loc; o.rotation_euler = rot; return smooth(o)

def sph(r, loc=(0, 0, 0), sc=(1, 1, 1), seg=32, ico=0):
    bm = bmesh.new()
    if ico: bmesh.ops.create_icosphere(bm, subdivisions=ico, radius=r)
    else: bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg//2, radius=r)
    o = mesh_from_bm(bm, 'sph'); o.location = loc; o.scale = sc; return smooth(o) if not ico else o

def cube(sx, sy, sz, loc=(0, 0, 0), rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    o = mesh_from_bm(bm, 'cube'); o.scale = (sx, sy, sz); o.location = loc; o.rotation_euler = rot; return o

def torus(R, r, loc=(0, 0, 0), rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=48, minor_segments=16, location=loc, rotation=rot)
    return smooth(bpy.context.active_object)

def displace(o, strength=0.15, scale=0.6, seed=1):
    t = bpy.data.textures.new('n', 'VORONOI' if seed % 2 else 'CLOUDS'); t.noise_scale = scale
    m = o.modifiers.new('d', 'DISPLACE'); m.texture = t; m.strength = strength; return o

def gemcut(r, h_top, h_bot, seg=8, loc=(0, 0, 0), table=0.55):
    bm = bmesh.new()
    vt = [bm.verts.new((r*table*math.cos(a), r*table*math.sin(a), h_top)) for a in [i*2*math.pi/seg for i in range(seg)]]
    vg = [bm.verts.new((r*math.cos(a+math.pi/seg), r*math.sin(a+math.pi/seg), 0)) for a in [i*2*math.pi/seg for i in range(seg)]]
    vb = bm.verts.new((0, 0, -h_bot))
    bm.faces.new(vt)
    for i in range(seg):
        j = (i+1) % seg
        bm.faces.new((vt[i], vg[i], vt[j])); bm.faces.new((vt[j], vg[i], vg[j]))
        bm.faces.new((vg[j], vg[i], vb))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = mesh_from_bm(bm, 'gem'); o.location = loc; return o

def prism(r, h, tip, loc, rot, seg=6):
    bm = bmesh.new()
    lo = [bm.verts.new((r*math.cos(a), r*math.sin(a), 0)) for a in [i*2*math.pi/seg for i in range(seg)]]
    hi = [bm.verts.new((r*math.cos(a), r*math.sin(a), h)) for a in [i*2*math.pi/seg for i in range(seg)]]
    t = bm.verts.new((0, 0, h+tip))
    bm.faces.new(list(reversed(lo)))
    for i in range(seg):
        j = (i+1) % seg; bm.faces.new((lo[i], lo[j], hi[j], hi[i])); bm.faces.new((hi[i], hi[j], t))
    o = mesh_from_bm(bm, 'pr'); o.location = loc; o.rotation_euler = rot; return o

def lathe(profile, seg=48, name='lathe'):
    """profile: [(r,z)...] alttan üste"""
    bm = bmesh.new(); rings = []
    for (r, z) in profile:
        rings.append([bm.verts.new((r*math.cos(a), r*math.sin(a), z)) for a in [i*2*math.pi/seg for i in range(seg)]])
    for k in range(len(rings)-1):
        for i in range(seg):
            j = (i+1) % seg; bm.faces.new((rings[k][i], rings[k][j], rings[k+1][j], rings[k+1][i]))
    if profile[0][0] > 0.001: bm.faces.new(list(reversed(rings[0])))
    if profile[-1][0] > 0.001: bm.faces.new(rings[-1])
    o = mesh_from_bm(bm, name); return smooth(o, 60)

# ---------------- eşya aileleri ----------------
def potion(col, size=1.0, shape='round', glass_tint=None, cap='cork'):
    s = size
    if shape == 'round':
        prof = [(0, 0), (.35*s, .02), (.55*s, .2*s), (.62*s, .5*s), (.55*s, .8*s), (.3*s, 1.0*s), (.16*s, 1.1*s), (.15*s, 1.38*s), (.19*s, 1.42*s), (.19*s, 1.48*s)]
        liq = [(0, .04), (.33*s, .06), (.52*s, .22*s), (.58*s, .5*s), (.5*s, .74*s), (0, .74*s)]
    elif shape == 'tall':
        prof = [(0, 0), (.32*s, .02), (.36*s, .1*s), (.36*s, 1.0*s), (.3*s, 1.18*s), (.13*s, 1.3*s), (.12*s, 1.55*s), (.16*s, 1.6*s), (.16*s, 1.65*s)]
        liq = [(0, .04), (.32*s, .06), (.32*s, .95*s), (0, .95*s)]
    else:  # heart / flask
        prof = [(0, 0), (.25*s, .02), (.6*s, .25*s), (.62*s, .45*s), (.35*s, .85*s), (.15*s, 1.05*s), (.14*s, 1.35*s), (.18*s, 1.4*s), (.18*s, 1.46*s)]
        liq = [(0, .04), (.23*s, .06), (.56*s, .27*s), (.56*s, .45*s), (.42*s, .7*s), (0, .7*s)]
    g = setmat(lathe(prof, name='bottle'), GLASS())
    sol = g.modifiers.new('t', 'SOLIDIFY'); sol.thickness = 0.02
    l = setmat(lathe(liq, name='liq'), mat('liq', hexc(col), 0, .35, emit=hexc(col), estr=.18, sss=0))
    top = prof[-1][1]
    if cap == 'cork':
        c = setmat(cyl(.15*s, .18*s, .22*s, (0, 0, top+.06*s)), noise_bump(mat('cork', hexc('#a8794a'), 0, .7), 120, .4))
    else:
        c = setmat(cyl(.2*s, .2*s, .12*s, (0, 0, top+.03*s)), GOLD())
        setmat(sph(.12*s, (0, 0, top+.17*s)), GEM(col, 3))
    setmat(torus(prof[-3][0]+.02*s, .03*s, (0, 0, prof[-3][1])), GOLD())
    # parıltı kabarcıkları
    for i in range(5):
        a = random.random()*6.28; rr = random.random()*.3*s
        setmat(sph(.025*s+.02*s*random.random(), (rr*math.cos(a), rr*math.sin(a), .15+random.random()*.45*s), seg=12), GLOW('#ffffff', 3))
    return 'pot'

def elixir(col, kind=0):
    # süslü iksir: altın kafesli şişe
    potion(col, 1.0, ['flask', 'tall', 'round'][kind % 3], cap='gold')
    if kind % 3 == 0:
        for i in range(4):
            a = i*math.pi/2+math.pi/4
            setmat(cyl(.025, .025, .5, (.5*math.cos(a), .5*math.sin(a), .38), 12, (0, 0, 0)), GOLD())
        setmat(torus(.56, .04, (0, 0, .2)), GOLD())
    else:
        setmat(torus(.4 if kind % 3 == 1 else .6, .045, (0, 0, .5)), GOLD())
        for z in [.2, .8]: setmat(torus(.38 if kind % 3 == 1 else .5, .03, (0, 0, z)), GOLD())

def socket_stone(col, seg=8, shape=0):
    # takılan taş: büyük kesik değerli taş, altın taç yuva, arkada dönen ışık halkası
    r = .78
    if shape == 0: g = gemcut(r, .32, .78, seg)
    elif shape == 1: g = gemcut(r, .25, .62, 6, table=.45); g.scale = (1, .78, 1)
    elif shape == 2: g = gemcut(r, .42, .92, 10, table=.6)
    else: g = gemcut(r, .3, .72, 4, table=.5)
    g.location = (0, 0, 0); g.rotation_euler = (math.radians(-90), 0, 0)
    setmat(g, GEM(col, 2.2))
    setmat(torus(.8, .06, (0, .08, 0), (math.pi/2, 0, 0)), GOLD())
    setmat(torus(.9, .035, (0, .14, 0), (math.pi/2, 0, 0)), GOLD())
    for i in range(6):
        a = i*math.pi/3+math.pi/6
        p = setmat(cyl(.075, .02, .38, (.8*math.cos(a), -.05, .8*math.sin(a)), 10), GOLD())
        p.rotation_euler = Euler_tilt(a, 0); p.rotation_euler = (math.radians(-60), 0, -a+math.pi/2)
        setmat(sph(.06, (.92*math.cos(a), .14, .92*math.sin(a)), seg=12), GOLD())
    h = setmat(torus(1.05, .02, (0, .3, 0), (math.pi/2, 0, 0)), GLOW(col, 5))
    for i in range(5):
        a = random.random()*6.28
        setmat(sph(.035, (1.0*math.cos(a), -.3, 1.0*math.sin(a)), seg=10), GLOW('#ffffff', 8))

def ore(vein, base='#3a342e', gemmy=False):
    o = setmat(displace(sph(.75, sc=(1.15, .9, .8), ico=4), .28, .5), noise_bump(mat('rock', hexc(base), 0, .85), 40, .6, mix(hexc(base), (0, 0, 0, 1), .5), 4))
    random.seed(hash(vein) % 1000)
    for i in range(16):
        a = random.random()*6.28; b = random.uniform(-.4, 1.2)
        p = Vector((math.cos(a)*math.cos(b), math.sin(a)*math.cos(b), math.sin(b)))*.62
        if gemmy:
            c = prism(.1, .22, .12, tuple(p), (0, 0, 0)); c.rotation_euler = p.to_track_quat('Z', 'Y').to_euler(); setmat(c, GEM(vein, 1.3))
        else:
            n = setmat(displace(sph(.1+random.random()*.12, tuple(p), ico=2), .05, .2), mat('vein', hexc(vein), 1, .22, emit=hexc(vein), estr=.25))

def crystals(col, n=7, e=2.5):
    random.seed(hash(col) % 1000)
    setmat(displace(sph(.55, (0, 0, -.25), (1.2, 1, .45), ico=3), .15, .5), noise_bump(mat('rock', hexc('#3a3640'), 0, .9), 30, .5))
    for i in range(n):
        a = i/n*6.28+random.random()*.4; tilt = .25+random.random()*.45 if i else 0
        h = (1.4 if i == 0 else .6+random.random()*.6); r = .2 if i == 0 else .1+random.random()*.08
        rot = Euler_tilt(a, tilt)
        setmat(prism(r, h, r*1.6, (math.cos(a)*.25*(i > 0), math.sin(a)*.25*(i > 0), -.1), rot), GEM(col, e))

def Euler_tilt(a, t):
    v = Vector((math.cos(a)*math.sin(t), math.sin(a)*math.sin(t), math.cos(t)))
    return v.to_track_quat('Z', 'Y').to_euler()

def pelt(col, col2):
    # sarılmış post, deri bağla
    r = setmat(displace(cyl(.45, .45, 1.6, (0, 0, 0), 48, (0, math.pi/2, 0)), .06, .08), noise_bump(mat('fur', hexc(col), 0, .9, sss=.2), 220, .9, hexc(col2), 6))
    sub(r, 1)
    for x in [-.45, .45]:
        setmat(torus(.47, .05, (x, 0, 0), (0, math.pi/2, 0)), LEATHER('#4a2a16'))
    # sarmal iç kenar
    setmat(sph(.36, (.82, 0, 0), (.15, 1, 1)), noise_bump(mat('in', hexc('#c9a884'), 0, .7), 50, .3))
    setmat(sph(.36, (-.82, 0, 0), (.15, 1, 1)), noise_bump(mat('in', hexc('#c9a884'), 0, .7), 50, .3))

def horn(col='#efe4c8', n=1, curve=0.9, length=1.6, wrap='#5a2a18', tip='#3a2a1a'):
    for k in range(n):
        R0 = .22 if n == 1 else .13
        o = lathe([(R0*(1-(i/24)**1.3)+.004, -length/2+length*i/24) for i in range(25)], 24, 'horn')
        sd = o.modifiers.new('bend', 'SIMPLE_DEFORM'); sd.deform_method = 'BEND'; sd.angle = curve; sd.deform_axis = 'Y'
        o.location = ((k-(n-1)/2)*.38, 0, .2)
        o.rotation_euler = (0, (k-(n-1)/2)*.25, 0)
        m = mat('ivory', hexc(col), 0, .35, coat=.6)
        nt = m.node_tree; p = nt.nodes['Principled BSDF']
        gr = nt.nodes.new('ShaderNodeTexGradient'); mp = nt.nodes.new('ShaderNodeMapping'); tc = nt.nodes.new('ShaderNodeTexCoord')
        mp.inputs['Rotation'].default_value = (0, math.pi/2, 0)
        nt.links.new(tc.outputs['Generated'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], gr.inputs['Vector'])
        rmp = nt.nodes.new('ShaderNodeValToRGB'); rmp.color_ramp.elements[0].color = hexc(col); rmp.color_ramp.elements[1].color = hexc(tip)
        rmp.color_ramp.elements[0].position = .55
        nt.links.new(gr.outputs['Fac'], rmp.inputs['Fac']); nt.links.new(rmp.outputs['Color'], p.inputs['Base Color'])
        setmat(o, noise_bump(m, 70, .15))
        if wrap:
            setmat(cyl(.24 if n == 1 else .15, .23 if n == 1 else .14, .3, (o.location.x, 0, -.5)), LEATHER(wrap))

def bone():
    setmat(cyl(.1, .1, 1.3, (0, 0, 0), 24, (0, math.pi/2, 0)), noise_bump(mat('bone', hexc('#ece2c8'), 0, .55), 40, .3, hexc('#c8b48a'), 5))
    for x in [-.68, .68]:
        for y in [-.12, .12]:
            setmat(sph(.17, (x, y, 0)), noise_bump(mat('bone', hexc('#ece2c8'), 0, .55), 40, .3, hexc('#c8b48a'), 5))

def spool():
    setmat(cyl(.42, .42, .1, (0, 0, -.5), 48), WOOD('#6a3e1e')); setmat(cyl(.42, .42, .1, (0, 0, .5), 48), WOOD('#6a3e1e'))
    setmat(cyl(.12, .12, 1.1, (0, 0, 0)), WOOD('#6a3e1e'))
    s = setmat(cyl(.34, .34, .9, (0, 0, 0), 48), stripes(mat('silk', hexc('#f6f2ff'), 0, .2, coat=1, emit=hexc('#e8e0ff'), estr=.4), hexc('#d8cfee'), 40, 'Z'))
    # sarkan iplik
    c = setmat(cyl(.015, .015, .9, (.36, -.1, -.35), 8, (.2, -.1, 0)), mat('th', hexc('#ffffff'), 0, .2, emit=hexc('#ffffff'), estr=.6))

def scroll(ribbon, seal='#b01818', parch='#e8d4a4', glow=None):
    p = setmat(cyl(.32, .32, 1.5, (0, 0, 0), 48, (0, math.pi/2, 0)), noise_bump(mat('par', hexc(parch), 0, .7), 25, .15, hexc('#c4a46a'), 3))
    # açık kısım
    flap = cube(1.4, .02, .55, (0, -.3, -.42), (math.radians(-15), 0, 0)); setmat(flap, noise_bump(mat('par', hexc(parch), 0, .7), 25, .15, hexc('#c4a46a'), 3)); bevel(flap, .005, 2)
    for x in [-.83, .83]:
        setmat(cyl(.1, .1, .16, (x, 0, 0), 24, (0, math.pi/2, 0)), WOOD('#4a2a14'))
        setmat(sph(.13, (x*1.12, 0, 0)), GOLD())
    setmat(torus(.34, .05, (0, 0, 0), (0, math.pi/2, 0)), CLOTH(ribbon))
    w = setmat(cyl(.2, .2, .07, (0, -.32, -.02), 32, (math.pi/2, 0, 0)), mat('wax', hexc(seal), 0, .35, coat=.5))
    bevel(w, .02)
    if glow:
        for i in range(4):
            setmat(sph(.04, (random.uniform(-.6, .6), -.36, random.uniform(-.7, -.2)), seg=10), GLOW(glow, 8))

def orb(col, ring='gold', claws=False):
    setmat(sph(.55, (0, 0, .25)), mat('orb', hexc(col), 0, .05, emit=hexc(col), estr=.9, coat=1, alpha=.75))
    setmat(sph(.25, (0, 0, .25)), GLOW(col, 10))
    gm = GOLD() if ring == 'gold' else SILVER()
    setmat(torus(.62, .05, (0, 0, .25), (math.pi/2, 0, 0)), gm)
    setmat(torus(.62, .04, (0, 0, .25), (math.pi/2, 0, math.pi/2)), gm)
    b = setmat(cyl(.42, .3, .3, (0, 0, -.42), 48), gm); bevel(b, .03)
    if claws:
        for i in range(5):
            a = i*2*math.pi/5
            c = setmat(cyl(.08, .0, .7, (.5*math.cos(a), .5*math.sin(a), -.1), 16), mat('cl', hexc('#2a1a12'), .6, .3))
            c.rotation_euler = Euler_tilt(a+math.pi, -.5)

def book(cover, emblem, trim='gold', glow=0):
    t = GOLD() if trim == 'gold' else SILVER()
    c = setmat(cube(1.1, .28, 1.4, (0, 0, 0)), LEATHER(cover)); bevel(c, .05, 4)
    pg = setmat(cube(1.0, .24, 1.32, (.04, 0, 0)), noise_bump(mat('pg', hexc('#eee0c0'), 0, .8), 300, .1))
    sp = setmat(cyl(.15, .15, 1.42, (-.55, 0, 0), 24), LEATHER(cover))
    for z in [-.45, 0, .45]: setmat(cyl(.17, .17, .06, (-.55, 0, z), 24), t)
    for x in [-.5, .5]:
        for z in [-.65, .65]:
            k = setmat(cube(.18, .3, .18, (x, 0, z)), t); bevel(k, .02)
    f = setmat(cyl(.3, .3, .04, (.03, -.15, 0), 32, (math.pi/2, 0, 0)), t); bevel(f, .01)
    g = gemcut(.2, .08, .15, 8); g.location = (.03, -.19, 0); g.rotation_euler = (-math.pi/2, 0, 0); setmat(g, GEM(emblem, 2.5 + glow))
    setmat(torus(.34, .025, (.03, -.15, 0), (math.pi/2, 0, 0)), t)

def chest(gem, wood='#6a3a1c', metal='gold'):
    m = GOLD() if metal == 'gold' else (IRON() if metal == 'iron' else SILVER())
    b = setmat(cube(1.5, .95, .75, (0, 0, -.2)), WOOD(wood)); bevel(b, .03)
    lid = setmat(cyl(.48, .48, 1.5, (0, 0, .17), 48, (0, math.pi/2, 0)), WOOD(wood)); lid.scale = (1, 1, 1)
    # kapağın alt yarısını gizlemek için kutu üstte, silindir yarısı kutuda kalır
    for x in [-.6, 0, .6]:
        setmat(torus(.5, .045, (x, 0, .17), (0, math.pi/2, 0)), m)
        s = setmat(cube(.1, 1.0, .78, (x, 0, -.2)), m); bevel(s, .01)
    setmat(cube(1.56, 1.0, .08, (0, 0, .17)), m)
    lk = setmat(cube(.32, .1, .4, (0, -.52, .05)), m); bevel(lk, .03)
    g = gemcut(.14, .06, .1, 8); g.location = (0, -.6, .08); g.rotation_euler = (-math.pi/2, 0, 0); setmat(g, GEM(gem, 3))
    for i in range(4):
        setmat(sph(.035, (random.uniform(-.7, .7), random.uniform(-.6, -.4), random.uniform(.3, .8)), seg=10), GLOW(gem, 8))

def gift():
    b = setmat(cube(1.2, 1.2, 1.0, (0, 0, -.1)), noise_bump(mat('pap', hexc('#c0262c'), 0, .45, coat=.4), 60, .05)); bevel(b, .03)
    rib = mat('rib', hexc('#f2d27a'), .7, .25)
    setmat(cube(.2, 1.24, 1.04, (0, 0, -.1)), rib); setmat(cube(1.24, .2, 1.04, (0, 0, -.1)), rib)
    for a in [0.6, -0.6]:
        t = setmat(torus(.26, .07, (a*.45, 0, .6), (0, a, 0)), rib); t.scale = (1, .45, 1)
    setmat(sph(.12, (0, 0, .45)), rib)
    for i in range(5):
        a = random.random()*6.28
        setmat(sph(.05, (.62*math.cos(a), -.62, random.uniform(-.5, .3)), seg=10), GLOW('#ffffff', 5))

def pouch():
    p = setmat(displace(sph(.62, (0, 0, -.1), (1, 1, .95), ico=4), .05, .3), LEATHER('#7a4a24'))
    setmat(cyl(.2, .34, .35, (0, 0, .62), 32), LEATHER('#7a4a24'))
    setmat(torus(.23, .05, (0, 0, .5)), mat('cord', hexc('#c9a040'), .2, .5))
    for i in range(6):
        a = i*1.05; c = setmat(cyl(.17, .17, .04, (.4*math.cos(a), -.55+.1*math.sin(a), -.45+.05*i), 32, (1.2, .2*i, 0)), GOLD())
    for i in range(3):
        setmat(cyl(.17, .17, .04, (-.1+.2*i, -.15, .8+.04*i), 32, (.4, .3*i, 0)), GOLD())

def rod():
    setmat(cyl(.09, .035, 2.6, (0, 0, 0), 16, (0, math.radians(45), 0)), WOOD('#8a5a2a'))
    setmat(cyl(.12, .12, .6, (-.75, 0, -.75), 16, (0, math.radians(45), 0)), LEATHER('#3a2414'))
    setmat(cyl(.26, .26, .2, (-.48, -.15, -.48), 32, (math.pi/2, 0, 0)), SILVER())
    for t in [.2, .55, .85]: setmat(torus(.04, .012, (-.9+2.6*t*.7071, 0, -.9+2.6*t*.7071)), GOLD())
    ln = setmat(cyl(.006, .006, 1.2, (.92, 0, .3), 6), mat('ln', hexc('#ffffff'), 0, .3, emit=hexc('#ffffff'), estr=.5))
    setmat(sph(.14, (.92, 0, -.32)), mat('bob', hexc('#d02a1c'), 0, .3))
    setmat(sph(.14, (.92, 0, -.14)), mat('bob2', hexc('#f0f0f0'), 0, .3))

def pickaxe():
    h = setmat(cyl(.12, .1, 2.0, (0, 0, -.2), 16, (0, math.radians(-30), 0)), WOOD('#8a5a2a'))
    setmat(cyl(.08, .08, .4, (.38, 0, -1.0), 16, (0, math.radians(-30), 0)), LEATHER('#3a2414'))
    hd = cyl(.2, .02, 1.0, (-.6, 0, .9), 24, (0, -math.pi/2, 0)); sd = hd.modifiers.new('b', 'SIMPLE_DEFORM'); sd.deform_method = 'BEND'; sd.angle = .6; sd.deform_axis = 'Y'
    setmat(hd, IRON())
    hd2 = cyl(.2, .02, .9, (.25, 0, 1.25), 24, (0, math.pi/2-.55, 0)); setmat(hd2, IRON())
    setmat(cube(.42, .4, .42, (-.18, 0, 1.05), (0, math.radians(-30), 0)), IRON())

def fish(col, belly, fin, size=1.0, gold=False):
    s = size
    body = sph(.5, (0, 0, 0), (1.25*s, .32*s, .48*s), 48)
    m = mat('fish', hexc(col), 1 if gold else .25, .25 if gold else .3, coat=1)
    nt = m.node_tree; p = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); r = nt.nodes.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color = hexc(belly); r.color_ramp.elements[1].color = hexc(col); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .6
    nt.links.new(tc.outputs['Generated'], sp.inputs[0]); nt.links.new(sp.outputs['Z'], r.inputs['Fac']); nt.links.new(r.outputs['Color'], p.inputs['Base Color'])
    vt = nt.nodes.new('ShaderNodeTexVoronoi'); vt.inputs['Scale'].default_value = 60; bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .15
    nt.links.new(vt.outputs['Distance'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], p.inputs['Normal'])
    setmat(body, m)
    fm = mat('fin', hexc(fin), .6 if gold else 0, .4, trans=.3)
    t = setmat(cube(.02, .5*s, .45*s, (-.78*s, 0, 0), (0, 0, math.pi/2)), fm); t.scale = (.4*s, .02, .45*s); t.rotation_euler = (0, 0, 0)
    tb = bmesh.new(); a = tb.verts.new((-.55*s, 0, 0)); b = tb.verts.new((-.95*s, 0, .32*s)); c = tb.verts.new((-.88*s, 0, 0)); d = tb.verts.new((-.95*s, 0, -.32*s))
    tb.faces.new((a, b, c, d)); bpy.data.objects.remove(t); tail = mesh_from_bm(tb, 'tail'); setmat(tail, fm); tail.modifiers.new('s', 'SOLIDIFY').thickness = .03
    db = bmesh.new(); a = db.verts.new((-.25*s, 0, .2*s)); b = db.verts.new((.15*s, 0, .22*s)); c = db.verts.new((-.15*s, 0, .42*s))
    db.faces.new((a, b, c)); dor = mesh_from_bm(db, 'dor'); setmat(dor, fm); dor.modifiers.new('s', 'SOLIDIFY').thickness = .02
    setmat(sph(.075*s, (.42*s, -.1*s, .07*s), seg=16), mat('eyew', hexc('#f0d890'), 0, .3))
    setmat(sph(.05*s, (.43*s, -.15*s, .07*s), seg=16), mat('eye', hexc('#080808'), 0, .05, coat=1))

# ---------------- liste ----------------
ITEMS = {
 'p_red_s': lambda: potion('#c8100c', .8), 'p_red_m': lambda: potion('#c8100c', .95, 'flask'), 'p_red_l': lambda: potion('#c8100c', 1.1, 'round'),
 'p_red_xl': lambda: potion('#d0081c', 1.15, 'tall', cap='gold'),
 'p_blue_s': lambda: potion('#1040d8', .8), 'p_blue_m': lambda: potion('#1040d8', .95, 'flask'), 'p_blue_l': lambda: potion('#1848e0', 1.1, 'round'),
 'p_white': lambda: potion('#c8c0ff', 1.1, 'flask', cap='gold'),
 'x_dg_atk': lambda: elixir('#ff5a3a', 0), 'x_dg_def': lambda: elixir('#4a8aff', 0), 'x_dg_life': lambda: elixir('#4ad07a', 0),
 'x_crit': lambda: elixir('#ffb43a', 1), 'x_pen': lambda: elixir('#ef7a2a', 1), 'x_expring': lambda: elixir('#8fd0ff', 2), 'x_glove': lambda: elixir('#e0b04a', 2),
 'x_green': lambda: elixir('#5ad07a', 1), 'x_purple': lambda: elixir('#b070ff', 1), 'x_wolf': lambda: elixir('#c8281c', 2), 'x_shield': lambda: elixir('#f0c840', 0),
 'st_def': lambda: socket_stone('#5a8aff', 8, 0), 'st_metin': lambda: socket_stone('#c8ccd8', 6, 3), 'st_crit': lambda: socket_stone('#e0303a', 8, 2),
 'st_pen': lambda: socket_stone('#ef7a2a', 6, 1), 'st_spd': lambda: socket_stone('#f0d24a', 10, 2), 'st_mon': lambda: socket_stone('#3ad070', 8, 0),
 'st_hp': lambda: socket_stone('#e060a8', 6, 1), 'st_skill': lambda: socket_stone('#4ad0ff', 10, 0), 'st_boss': lambda: socket_stone('#ffa030', 4, 3),
 'st_dodge': lambda: socket_stone('#a8f090', 8, 1),
 'm_copper': lambda: ore('#d07a3a'), 'm_silver': lambda: ore('#e4e8f0'), 'm_goldore': lambda: ore('#f0c040'), 'm_jade': lambda: ore('#30c08a', '#4a4a44', True),
 'm_soul': lambda: crystals('#9a5aff'), 'm_ice': lambda: crystals('#8ae4ff', 8, 1.5), 'm_erlik': lambda: crystals('#ff2a1c', 6, 3),
 'm_fur': lambda: pelt('#6a6c70', '#a0a2a6'), 'm_mfur': lambda: pelt('#c08a2a', '#ffd070'),
 'm_claw': lambda: horn('#e8dcc0', 3, 1.2, 1.0, '#4a2a16', '#2a2018'), 'm_orc': lambda: horn('#efe4c8', 1, .9, 1.7, '#6a2a18', '#8a6a4a'),
 'm_bone': bone, 'm_silk': spool,
 's_bless': lambda: scroll('#2a62d6', '#c89a2a', glow='#8ac8ff'), 's_manual': lambda: scroll('#8a1c1c', '#b01818', '#dcc490'), 's_tele': lambda: scroll('#2a9a5a', '#1a6a4a', glow='#5affb0'),
 'e_change': lambda: orb('#2fd0a0'), 'e_add': lambda: orb('#ffb030'), 'e_rare': lambda: orb('#ff3a2a', 'gold', True),
 'b_skill': lambda: book('#5a3418', '#3a8aff'), 'b_soul': lambda: book('#3a1a5a', '#c070ff', glow=2),
 'b_hunt': lambda: book('#2a4a2a', '#5ad07a', 'silver'), 'b_metin': lambda: book('#1a3a4a', '#9fe8ff', 'silver'), 'b_skin': lambda: book('#3a3e44', '#c0c8d0', 'silver'),
 'b_eye': lambda: book('#5a3a10', '#ffb43a', 'silver'), 'b_life': lambda: book('#5a1a22', '#ff5a6a', 'silver'), 'b_lead': lambda: book('#3a2a5a', '#c49cff', 'silver'),
 'b_ride': lambda: book('#6a4020', '#e0a050'), 'b_forget': lambda: book('#2a2a30', '#e8e8f0', 'silver'),
 'box_mk': lambda: chest('#ffd040', '#6a3a1c', 'gold'), 'box_sp': lambda: chest('#d060ff', '#2a1a2e', 'silver'), 'box_tp': lambda: chest('#ff3a2a', '#2a1410', 'iron'),
 'box_fr': lambda: chest('#8ae4ff', '#3a4a5a', 'silver'), 'box_fi': lambda: chest('#ff7a2a', '#4a1a10', 'gold'), 'xm_gift': gift, 'box_gold': pouch,
 'tool_rod': rod, 'tool_pick': pickaxe,
 'f_carp': lambda: fish('#a07a3a', '#f0dca0', '#c0602a'), 'f_trout': lambda: fish('#6a8a8a', '#f0d8d0', '#d07a7a', .95), 'f_pike': lambda: fish('#4a6a2a', '#e0e8c0', '#8aa03a', 1.1),
 'f_gold': lambda: fish('#f0b830', '#fff0a0', '#ffcc50', 1, True), 'f_catfish': lambda: fish('#4a4038', '#a09080', '#3a3028', 1.1), 'f_sturgeon': lambda: fish('#5a6a7a', '#d8dce0', '#4a5868', 1.2),
}

VIEW = {'pot': (60, 0, 25), 'default': (65, 0, 30)}

def frame_and_render(idn):
    sc = bpy.context.scene
    objs = [o for o in sc.objects if o.type == 'MESH']
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    cam = sc.camera
    # bakış: hafif yukarıdan, 3/4
    rx, ry, rz = VIEW['default']
    if idn.startswith('f_') or idn.startswith('tool'): rx, rz = 75, 15
    if idn.startswith('st_'): rx, rz = 72, 22
    if idn.startswith('b_'): rx, rz = 80, 28
    cam.rotation_euler = (math.radians(rx), math.radians(ry), math.radians(rz))
    M = cam.rotation_euler.to_matrix(); right = M @ Vector((1, 0, 0)); up = M @ Vector((0, 1, 0)); fwd = M @ Vector((0, 0, -1))
    xs, ys, cs = [], [], Vector((0, 0, 0)); n = 0
    for o in objs:
        ev = o.evaluated_get(dg); me = ev.to_mesh()
        for v in me.vertices:
            w = ev.matrix_world @ v.co; xs.append(w.dot(right)); ys.append(w.dot(up)); cs += w; n += 1
        ev.to_mesh_clear()
    cx = (min(xs)+max(xs))/2; cy = (min(ys)+max(ys))/2; span = max(max(xs)-min(xs), max(ys)-min(ys))
    cam.data.ortho_scale = span*1.12
    c3 = cs/n; depth = c3.dot(fwd)
    cam.location = right*cx + up*cy + fwd*(depth-10)
    sc.render.filepath = os.path.join(OUT, idn+'.png')
    bpy.ops.render.render(write_still=True)

for idn, fn in ITEMS.items():
    if ONLY and idn not in ONLY: continue
    random.seed(hash(idn) % 9999)
    reset(); fn(); frame_and_render(idn)
    print('OK', idn, flush=True)
