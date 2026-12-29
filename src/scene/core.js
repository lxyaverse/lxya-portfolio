// The core: a faceted silver shell broken into six pieces, one for each project, around a soft
// moving centre. When a piece is held to the front it lifts away like a lid, and the centre breaks into
// small cubes that build the project itself. Further down the page the same cubes pour out and become the
// ground under it (see ground.js). The centre, lattice, rings and small solids come from the first version of this site.
import {
  AdditiveBlending, AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, DoubleSide,
  EdgesGeometry, Euler, Group, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial, OctahedronGeometry, PerspectiveCamera, PMREMGenerator,
  PointLight, Points, PointsMaterial, Quaternion, RepeatWrapping, Scene, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, TorusGeometry, TorusKnotGeometry, Vector3, WebGLRenderer,
} from 'three';
import { skillGroups } from '../data/about';
import { beat, notes } from '../parts/sound';
import { COLORS } from './colors';
import { FLOOR, lay, NEAR, SLOPE } from './ground';
import { build } from './shapes';
import { S } from './state';

const R = 1.6;
const DEPTH = 10;
const TURN = new Quaternion().setFromEuler(new Euler(0.42, 0.5, 0.18));
const SIDES = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]].map((v) => new Vector3(...v).applyQuaternion(TURN));
const FRONT = new Vector3(-0.1, 0.08, 1).normalize();
const LID = new Vector3(-1.95, 1.3, 0.7); // where the lifted piece hangs
const skills = skillGroups.flatMap((group) => group.skills.map((skill) => skill.name));
const HELD = SIDES.map((side) => new Quaternion().setFromUnitVectors(side, FRONT));
const colours = [...Object.values(COLORS), '#c9cdd2'].map((hex) => new Color(hex)); // the seventh is silver, for when no project is meant
const ease = (t) => t * t * (3 - 2 * t);
const part = (t) => ease(Math.min(1, Math.max(0, t)));

const noise = (v) => {
  const n = Math.sin(v.x * 127.1 + v.y * 311.7 + v.z * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

/** Cuts a chiselled ball into six thick pieces along its own facets. */
const cut = () => {
  const p = new IcosahedronGeometry(R, 3).attributes.position;
  const parts = SIDES.map(() => []);
  for (let i = 0; i < p.count; i += 3) {
    const face = [0, 1, 2].map((k) => {
      const v = new Vector3().fromBufferAttribute(p, i + k);
      const key = new Vector3(Math.round(v.x * 500), Math.round(v.y * 500), Math.round(v.z * 500));
      return v.multiplyScalar(0.955 + noise(key) * 0.09);
    });
    const middle = new Vector3().add(face[0]).add(face[1]).add(face[2]).normalize();
    let best = 0;
    SIDES.forEach((side, s) => { if (side.dot(middle) > SIDES[best].dot(middle)) best = s; });
    parts[best].push(face);
  }
  return parts.map((faces) => {
    const name = (v) => `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`;
    const edges = new Map();
    faces.forEach((face) => face.forEach((a, k) => {
      const b = face[(k + 1) % 3];
      const key = [name(a), name(b)].sort().join('|');
      edges.set(key, { a, b, times: (edges.get(key)?.times ?? 0) + 1 });
    }));
    const outer = [];
    const inner = [];
    const put = (list, ...points) => points.forEach((v) => list.push(v.x, v.y, v.z));
    const deep = (v) => v.clone().multiplyScalar(0.84);
    faces.forEach(([a, b, c]) => { put(outer, a, b, c); put(inner, deep(a), deep(c), deep(b)); });
    edges.forEach(({ a, b, times }) => { if (times === 1) put(inner, a, deep(a), b, b, deep(a), deep(b)); });
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array([...outer, ...inner]), 3));
    geometry.addGroup(0, outer.length / 3, 0);
    geometry.addGroup(outer.length / 3, inner.length / 3, 1);
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    const centre = geometry.boundingBox.getCenter(new Vector3());
    geometry.translate(-centre.x, -centre.y, -centre.z);
    return { geometry, centre };
  });
};

/** Words on a small canvas, for the ribbon and the globe. */
const print = (width, height, paint) => {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  paint(canvas.getContext('2d'));
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return map;
};

/** A dark studio with a few bright panels. This is all the metal has to reflect. */
const studio = (renderer) => {
  const room = new Scene();
  const panel = (w, h, x, y, z, power, tint = 0xffffff) => {
    const mesh = new Mesh(new BoxGeometry(w, h, 0.1), new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(power) }));
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(7, 3, -2, 8, 3, 5);
  panel(1.1, 9, -8, 1, 3, 11, 0xeaf0ff);
  panel(0.8, 9, 8, 0, -2, 12);
  panel(5, 1.2, 4, -7, 4, 1.6);
  panel(2.4, 2.4, 5, 5, 7, 2.2);
  const maker = new PMREMGenerator(renderer);
  const map = maker.fromScene(room, 0.03).texture;
  maker.dispose();
  room.traverse((node) => { node.geometry?.dispose(); node.material?.dispose(); });
  return map;
};

/** Lets the page breathe between two heavy steps. */
const pause = () => new Promise((done) => { setTimeout(done, 16); });

export const start = async (canvas) => {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const CUBES = matchMedia('(min-width: 56rem)').matches ? 2600 : 1400;
  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 40);
  camera.position.z = DEPTH;
  await pause();
  scene.environment = studio(renderer);
  await pause();
  scene.add(new AmbientLight(0xffffff, 0.06));

  const world = new Group();
  const ball = new Group();
  world.add(ball);
  scene.add(world);

  const metal = new MeshStandardMaterial({ color: 0xbfc4ca, metalness: 1, roughness: 0.2 });
  const inside = new MeshStandardMaterial({ color: 0x3a3d42, metalness: 0.25, roughness: 0.55, envMapIntensity: 0.25 });
  const pieces = cut().map(({ geometry, centre }) => {
    const mesh = new Mesh(geometry, [metal, inside]);
    mesh.userData.centre = centre;
    ball.add(mesh);
    return mesh;
  });

  await pause();
  const heart = new MeshStandardMaterial({ metalness: 0.1, roughness: 0.32, flatShading: true });
  const heartShape = new IcosahedronGeometry(0.98, 9);
  const rest = heartShape.attributes.position.array.slice();
  const centre = new Mesh(heartShape, heart);
  ball.add(centre);
  const lamp = new PointLight(0xffffff, 26, 9, 1.6);
  ball.add(lamp);
  // A soft light behind the shell, so its edge stands out from the black.
  const glow = new Sprite(new SpriteMaterial({
    map: print(256, 256, (pen) => {
      const light = pen.createRadialGradient(128, 128, 0, 128, 128, 128);
      [[0, 1], [0.3, 0.55], [0.5, 0.2], [0.75, 0.05], [1, 0]].forEach(([at, much]) => light.addColorStop(at, `rgb(255 255 255 / ${much})`));
      pen.fillStyle = light;
      pen.fillRect(0, 0, 256, 256);
    }),
    blending: AdditiveBlending, transparent: true, depthWrite: false,
  }));
  glow.renderOrder = -1;
  world.add(glow);

  // The centre in small cubes. They build whichever project is held to the front, and later the ground.
  await pause();
  const shapes = build(CUBES);
  const cubeLook = new MeshStandardMaterial({ metalness: 0.15, roughness: 0.42, envMapIntensity: 0.7, vertexColors: true });
  const box = new BoxGeometry(1, 1, 1);
  const shade = new BufferAttribute(new Float32Array(box.attributes.position.count * 3).fill(1), 3); // darkens the foot of each column
  box.setAttribute('color', shade);
  const cubes = new InstancedMesh(box, cubeLook, CUBES);
  cubes.instanceColor = new InstancedBufferAttribute(new Float32Array(CUBES * 3), 3);
  cubes.frustumCulled = false;
  const seeds = Array.from({ length: CUBES }, () => {
    const way = new Vector3().randomDirection();
    return { x: way.x, y: way.y, z: way.z, wait: Math.random(), reach: 0.5 + Math.random() };
  });
  let land;
  const order = seeds.map((seed, i) => [seed.wait, i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i); // which cube goes where
  world.add(cubes);
  const front = new DirectionalLight(0xffffff, 0);
  front.position.set(-2, 3.5, 5);
  scene.add(front);

  // The ribbon and the globe are made after the first picture is up. See extras().
  let strip;
  let band;
  let bandShape;
  let bandLook;
  let flat;
  let globe;
  const labels = [];

  await pause();
  const around = new Group();
  world.add(around);
  const lattice = new IcosahedronGeometry(2.2, 1);
  const lineLook = new LineBasicMaterial({ color: 0x9aa0a7, transparent: true });
  const dotLook = new PointsMaterial({ color: 0xf5f5f5, size: 0.055, transparent: true });
  const net = new Group();
  net.add(new LineSegments(new EdgesGeometry(lattice), lineLook), new Points(lattice, dotLook));
  around.add(net);
  const ringLook = new MeshBasicMaterial({ color: 0xc9cdd2, transparent: true });
  const rings = [[2.62, 1.25, 0.2], [2.98, 1.9, -0.7]].map(([radius, x, y]) => {
    const ring = new Mesh(new TorusGeometry(radius, 0.006, 6, 150), ringLook);
    ring.rotation.set(x, y, 0);
    const arm = new Group();
    const bead = new Mesh(new SphereGeometry(0.055, 14, 14), ringLook);
    bead.position.x = radius;
    arm.add(bead);
    ring.add(arm);
    around.add(ring);
    return { ring, arm };
  });
  const solids = [
    [new TorusKnotGeometry(0.2, 0.065, 90, 10), [-2.5, 1.6, 0.4]],
    [new OctahedronGeometry(0.28), [2.6, 1.4, -0.3]],
    [new BoxGeometry(0.32, 0.32, 0.32), [2.3, -1.8, 0.8]],
    [new TorusGeometry(0.23, 0.085, 14, 36), [-2.35, -1.6, 0.6]],
  ].map(([geometry, at]) => {
    const mesh = new Mesh(geometry, metal);
    mesh.position.set(...at);
    mesh.userData.y = at[1];
    around.add(mesh);
    return mesh;
  });
  const spots = new Float32Array(260 * 3);
  for (let i = 0; i < 260; i += 1) spots.set(new Vector3().randomDirection().multiplyScalar(2.4 + Math.random() * 2.2).toArray(), i * 3);
  const dustShape = new BufferGeometry();
  dustShape.setAttribute('position', new BufferAttribute(spots, 3));
  const dustLook = new PointsMaterial({ color: 0xc9cdd2, size: 0.02, transparent: true });
  const dust = new Points(dustShape, dustLook);
  around.add(dust);

  const extras = async () => {
    // The ribbon: every tool I list, printed on a silver band that turns around the core.
    await document.fonts?.load('800 60px Anybody').catch(() => {});
    strip = print(4096, 128, (pen) => {
      pen.fillStyle = '#d9dce0';
      pen.fillRect(0, 0, 4096, 128);
      pen.fillStyle = '#050505';
      pen.font = '800 74px Anybody, "Arial Black", sans-serif';
      pen.textBaseline = 'middle';
      let x = 30;
      for (const name of skills) {
        const next = x + pen.measureText(name).width + 64;
        if (next > 4096) break;
        pen.fillText(name, x, 68);
        x = next;
      }
      if (x < 4066) pen.fillRect(x, 60, 4066 - x, 8);
    });
    strip.wrapS = RepeatWrapping;
    bandShape = new CylinderGeometry(2.2, 2.2, 0.42, 120, 1, true);
    flat = bandShape.attributes.position.array.slice();
    bandLook = new MeshBasicMaterial({ map: strip, side: DoubleSide, transparent: true });
    const ribbon = new Mesh(bandShape, bandLook);
    ribbon.visible = false;
    world.add(ribbon);
    await pause();
    await renderer.compileAsync(ribbon, camera, scene);
    band = ribbon;

    // The globe: the same tools, each at its own place around the core.
    const all = new Group();
    all.visible = false;
    for (let i = 0; i < skills.length; i += 1) {
      const name = skills[i];
      if (i % 3 === 0) await pause();
      const y = 1 - ((i + 0.5) / skills.length) * 2;
      const ring = Math.sqrt(1 - y * y);
      const angle = i * 2.39996;
      const short = name.split(/,| \(/)[0];
      const map = print(512, 72, (pen) => {
        pen.font = '700 44px Anybody, "Arial Black", sans-serif';
        const width = Math.min(480, pen.measureText(short).width);
        pen.fillStyle = 'rgb(5 5 5 / .86)';
        pen.fillRect(256 - width / 2 - 14, 2, width + 28, 68);
        pen.textAlign = 'center';
        pen.textBaseline = 'middle';
        pen.fillStyle = '#ffffff';
        pen.fillText(short, 256, 38, 480);
      });
      const label = new Sprite(new SpriteMaterial({ map, transparent: true, depthWrite: false }));
      label.position.set(Math.cos(angle) * ring, y * 0.86, Math.sin(angle) * ring).multiplyScalar(2.5);
      label.userData = { up: 0, face: new Quaternion().setFromUnitVectors(label.position.clone().normalize(), new Vector3(0, 0, 1)) };
      all.add(label);
      labels.push(label);
    }
    world.add(all);
    globe = all;
  };

  // ---- size and sharpness ----
  let wide = 1;
  let tall = 1;
  let sharp = Math.min(devicePixelRatio, 1.5);
  const fit = () => {
    wide = innerWidth;
    tall = innerHeight;
    renderer.setPixelRatio(sharp);
    renderer.setSize(wide, tall, false);
    camera.aspect = wide / tall;
    camera.updateProjectionMatrix();
    if (land?.aspect !== camera.aspect) { land = lay(CUBES, camera.aspect); land.aspect = camera.aspect; }
  };
  const seen = 2 * DEPTH * Math.tan((35 * Math.PI) / 360); // window height in scene units

  // ---- pointer: the shell opens a little when you come close, and a drag spins it ----
  const mouse = { x: 0, y: 0, sx: 0, sy: 0, near: 0 };
  const drag = { on: false, last: 0, speed: 0, turn: 0, far: 0 };
  const words = 'a, button, input, textarea, label, p, h1, h2, h3, li, .demo, .cover, .menu';
  const onWords = (target) => target.closest?.(words) && !target.closest('.hero-name');
  const burst = { now: 0, speed: 0 };
  const ring = { x: 0, z: 0, age: 9 };
  const point = { x: 0, z: 0, on: 0 };
  /** Where a place in the window lies on the ground. */
  const under = (x, y) => {
    const slant = Math.tan((35 * Math.PI) / 360);
    const s = (FLOOR + 0.25 + (NEAR - DEPTH) * SLOPE) / (-y * slant - SLOPE);
    return y > 0 && s > 6 && s < 24 ? { x: x * slant * camera.aspect * s, z: DEPTH - s } : null;
  };
  const reach = (event) => {
    const far = Math.hypot(event.clientX - S.x * wide, event.clientY - S.y * tall + S.tied * scrollY);
    return Math.max(0, 1 - far / (S.size * tall * 0.75));
  };
  addEventListener('pointermove', (event) => {
    mouse.x = (event.clientX / wide) * 2 - 1;
    mouse.y = (event.clientY / tall) * 2 - 1;
    mouse.goal = event.pointerType === 'mouse' ? reach(event) : 0;
    mouse.on = event.pointerType === 'mouse';
    if (drag.on) { drag.speed = (event.clientX - drag.last) * 0.006; drag.far += Math.abs(event.clientX - drag.last); drag.last = event.clientX; }
    document.documentElement.classList.toggle('core-near', drag.on || (mouse.goal > 0.25 && !onWords(event.target)));
  }, { passive: true });
  addEventListener('pointerdown', (event) => {
    drag.far = 0;
    if (event.pointerType !== 'mouse' || onWords(event.target) || reach(event) < 0.25) return;
    drag.on = true;
    drag.last = event.clientX;
    event.preventDefault();
  });
  const drop = () => { drag.on = false; };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  // A click on the core throws its pieces apart. They come back on a spring.
  addEventListener('click', (event) => {
    if (calm.matches || drag.far > 8 || onWords(event.target)) return;
    if (S.field > 0.6) { // on the ground a click sends a ring outwards
      const at = under((event.clientX / wide) * 2 - 1, (event.clientY / tall) * 2 - 1);
      if (at) Object.assign(ring, { x: at.x, z: at.z, age: 0 });
    }
    if (reach(event) < 0.3) return;
    burst.speed = Math.min(16, burst.speed + 11);
  });

  // ---- one frame ----
  const colour = colours[0].clone();
  const goal = new Color();
  const white = new Color(0xffffff);
  const free = new Quaternion();
  const held = new Quaternion();
  const tilt = new Quaternion();
  const angles = new Euler();
  const away = new Vector3();
  const back = new Quaternion();
  const matrix = cubes.instanceMatrix.array;
  const tint = cubes.instanceColor.array;
  const one = [0, 0, 0, 0];
  const two = [0, 0, 0, 0];
  let footed = 1;
  let clock = 0;
  let turned = 0;

  const draw = (delta) => {
    clock += delta;
    const soft = 1 - Math.exp(-delta * 5);
    mouse.sx += (mouse.x - mouse.sx) * soft;
    mouse.sy += (mouse.y - mouse.sy) * soft;
    mouse.near += ((mouse.goal || 0) - mouse.near) * soft;
    drag.turn += drag.speed;
    drag.speed *= 0.94;
    turned += delta * 0.16 * S.spin;
    burst.speed += (-burst.now * 70 - burst.speed * 6.5) * delta;
    burst.now += burst.speed * delta;
    const blown = Math.max(-0.12, burst.now);
    const thump = delta ? beat() : 0;

    // Further back it is also larger, so its size in the window stays what the page asked for.
    const deep = 1 + S.far * 0.95;
    const size = (S.size * seen * deep) / (2 * R);
    world.position.set((S.x - 0.5) * seen * camera.aspect * deep, (0.5 - S.y + (S.tied * scrollY) / tall) * seen * deep, DEPTH * (1 - deep));
    world.scale.setScalar(size);
    camera.position.set(mouse.sx * 0.45 * S.field, -mouse.sy * 0.2 * S.field, DEPTH);

    free.setFromEuler(angles.set(0.28 + Math.sin(clock * 0.21) * 0.14, turned + drag.turn, 0.1));
    const low = Math.max(0, Math.min(5, Math.floor(S.piece)));
    const high = Math.min(5, low + 1);
    held.slerpQuaternions(HELD[low], HELD[high], ease(Math.min(1, Math.max(0, S.piece - low))));
    ball.quaternion.slerpQuaternions(free, held, S.focus);
    ball.quaternion.premultiply(tilt.setFromEuler(angles.set(mouse.sy * 0.22, mouse.sx * 0.3, 0)));
    around.quaternion.setFromEuler(angles.set(mouse.sy * 0.12, mouse.sx * 0.18 + turned * 0.35 + drag.turn * 0.5, 0));

    const gap = Math.max(0, S.open + mouse.near * 0.1 * (1 - S.focus) + thump * 0.13 + blown * 0.9);
    back.copy(ball.quaternion).invert();
    away.copy(LID).applyQuaternion(back);
    pieces.forEach((piece, i) => {
      const chosen = S.focus * Math.max(0, 1 - Math.abs(S.piece - i) * 1.6);
      const out = gap * (1 + Math.sin(clock * 0.9 + i * 1.1) * 0.06);
      piece.position.copy(piece.userData.centre).addScaledVector(SIDES[i], out).lerp(away, ease(chosen));
      piece.rotation.set(gap * Math.sin(i * 2.1) * 0.55, gap * Math.cos(i * 1.7) * 0.55, chosen * Math.sin(clock * 0.5) * 0.12);
      piece.scale.setScalar(1 - Math.min(0.12, gap * 0.06));
    });

    const shape = heartShape.attributes.position;
    const a = shape.array;
    for (let i = 0; i < a.length; i += 3) {
      const x = rest[i];
      const y = rest[i + 1];
      const z = rest[i + 2];
      const s = 1 + 0.1 * Math.sin(x * 4.2 + clock * 1.3) * Math.sin(y * 3.7 + clock) + 0.06 * Math.sin(z * 4.4 + clock * 1.7);
      a[i] = x * s;
      a[i + 1] = y * s;
      a[i + 2] = z * s;
    }
    shape.needsUpdate = true;
    centre.rotation.y = clock * 0.18;
    glow.scale.setScalar(R * (3.7 + S.open * 0.9 + thump * 0.8));
    glow.position.z = -1.2;
    glow.material.opacity = 0.34 * S.dim * (1 + thump * 0.8);
    centre.scale.setScalar(Math.max(0.001, (1 - ease(Math.min(1, S.focus * 1.25))) * (1 + thump * 0.16 + blown * 0.12)));
    centre.visible = S.focus < 0.8;

    const laid = part(S.field);
    cubes.visible = S.focus > 0.01 || S.field > 0.005;
    front.intensity = Math.max(2 * S.focus, 3 * S.field) * Math.max(S.dim, S.field);
    front.position.set(-2 - laid * 3, 3.5 + laid * 2.5, 5 - laid * 3.7); // the ground is lit from above, so its columns keep dark sides
    if (cubes.visible) {
      cubes.rotation.set((0.2 + mouse.sy * 0.25) * (1 - laid), (Math.sin(clock * 0.4) * 0.38 - 0.3 + mouse.sx * 0.45 + drag.turn) * (1 - laid), 0);
      const from = shapes[low];
      const to = shapes[high];
      const between = Math.min(1, Math.max(0, S.piece - low));
      const scene1 = land.scenes[Math.max(0, Math.min(5, Math.floor(S.scene)))];
      const scene2 = land.scenes[Math.max(0, Math.min(5, Math.floor(S.scene) + 1))];
      const passed = S.scene - Math.floor(S.scene);
      const lit = colours[Math.min(6, S.tint < 0 ? 6 : Math.round(S.tint))];
      ring.age += delta;
      const aim = S.field > 0.3 && mouse.on ? under(mouse.x, mouse.y) : null;
      if (aim) { point.x += (aim.x - point.x) * soft; point.z += (aim.z - point.z) * soft; }
      point.on += ((aim ? 1 : 0) - point.on) * soft;
      const song = delta && S.field > 0.5 ? notes() : null;
      for (let i = 0; i < CUBES; i += 1) {
        const seed = seeds[i];
        const k = i * 5;
        const t = part(between * 1.7 - seed.wait * 0.7);
        const grown = part(S.focus * 1.7 - seed.wait * 0.7);
        const loose = Math.sin(t * Math.PI) * 0.75 * seed.reach + Math.max(0, blown) * 1.5 * seed.reach;
        let x = (from[k] + (to[k] - from[k]) * t) * grown + seed.x * (loose + (1 - grown) * 0.8);
        let y = (from[k + 1] + (to[k + 1] - from[k + 1]) * t) * grown + seed.y * (loose + (1 - grown) * 0.8);
        let z = (from[k + 2] + (to[k + 2] - from[k + 2]) * t) * grown + seed.z * (loose + (1 - grown) * 0.8);
        let sx = (from[k + 3] + (to[k + 3] - from[k + 3]) * t) * grown * (1 + thump * 0.4 * seed.wait);
        let sy = sx;
        const tone = (from[k + 4] + (to[k + 4] - from[k + 4]) * t) * (0.8 + seed.wait * 0.4);
        let red = colour.r * tone;
        let green = colour.g * tone;
        let blue = colour.b * tone;
        let roll = (loose + 1 - grown) * 4 * seed.reach; // turns about its own axis only while it travels

        const down = S.field > 0 ? part(S.field * 1.6 - seed.reach * 0.4) : 0;
        if (down > 0) {
          const cell = land.cells[order[i]];
          let wideTo = 0;
          let highTo = 0;
          let gx = x * size + world.position.x;
          let gz = z * size + world.position.z;
          let floor = FLOOR;
          if (cell) {
            const turning = part(passed * 1.9 - cell.wait * 0.9);
            scene1(cell, clock, one);
            let height = one[0];
            let [, r, g, b] = one;
            if (turning > 0) {
              scene2(cell, clock, two);
              height += (two[0] - height) * turning;
              r += (two[1] - r) * turning; g += (two[2] - g) * turning; b += (two[3] - b) * turning;
            }
            // The ground answers the pointer, a click and the song.
            const near = point.on * Math.exp(-((cell.x - point.x) ** 2 + (cell.z - point.z) ** 2) / 0.9);
            const wave = ring.age < 3 ? Math.exp(-(((Math.hypot(cell.x - ring.x, cell.z - ring.z) - ring.age * 6.5) / 0.55) ** 2) - ring.age * 1.1) : 0;
            const sound = song ? song[Math.min(song.length - 1, Math.floor((Math.abs(cell.gx) / (cell.wide + 1)) * song.length))] * Math.exp(-cell.gz * 0.16) : 0;
            height = height * cell.rise * (1 + thump * 0.25) + near * 0.42 + wave * 0.85 + sound * 0.9;
            const more = near * 0.35 + wave * 0.9 + sound * 0.7;
            r = (r + lit.r * more) * cell.fade; g = (g + lit.g * more) * cell.fade; b = (b + lit.b * more) * cell.fade;
            wideTo = land.step * 0.9;
            highTo = height;
            gx = cell.x;
            gz = cell.z;
            floor = FLOOR + (NEAR - cell.z) * SLOPE + height / 2;
            red += (r - red) * down; green += (g - green) * down; blue += (b - blue) * down;
          }
          const arc = Math.sin(down * Math.PI);
          x += ((gx - world.position.x) / size - x) * down + seed.x * arc * 1.1;
          y += ((floor - world.position.y) / size - y) * down + Math.abs(seed.y) * arc * 0.9;
          z += ((gz - world.position.z) / size - z) * down + seed.z * arc * 0.6;
          sx += (wideTo / size - sx) * down;
          sy += (highTo / size - sy) * down;
          roll = roll * (1 - down) + arc * 2.4 * seed.reach;
        }
        const c = Math.cos(roll);
        const s = Math.sin(roll);
        const m = i * 16;
        matrix[m] = sx * c; matrix[m + 1] = sx * s; matrix[m + 2] = 0; matrix[m + 3] = 0;
        matrix[m + 4] = -sy * s * c; matrix[m + 5] = sy * c * c; matrix[m + 6] = sy * s; matrix[m + 7] = 0;
        matrix[m + 8] = sx * s * s; matrix[m + 9] = -sx * c * s; matrix[m + 10] = sx * c; matrix[m + 11] = 0;
        matrix[m + 12] = x; matrix[m + 13] = y; matrix[m + 14] = z; matrix[m + 15] = 1;
        tint[i * 3] = red; tint[i * 3 + 1] = green; tint[i * 3 + 2] = blue;
      }
      cubes.instanceMatrix.needsUpdate = true;
      cubes.instanceColor.needsUpdate = true;
      const foot = 1 - laid * 0.8;
      if (Math.abs(foot - footed) > 0.01) {
        footed = foot;
        const p = box.attributes.position;
        for (let i = 0; i < p.count; i += 1) if (p.getY(i) < 0) shade.setXYZ(i, foot, foot, foot);
        shade.needsUpdate = true;
      }
    }

    const whose = S.tint < 0 ? Math.floor(clock / 4.5) % 6 : Math.round(S.tint);
    colour.lerp(goal.copy(colours[Math.min(6, whose)]), delta ? 1 - Math.exp(-delta * 2.6) : 1);
    heart.color.copy(colour);
    heart.emissive.copy(colour).multiplyScalar(0.42 * S.dim);
    lamp.color.copy(colour);
    lamp.intensity = 26 * S.dim * (1 + thump * 0.9) * deep ** 1.6;
    lamp.distance = 9 * deep;
    glow.material.color.copy(colour);
    cubeLook.emissive.copy(colour).multiplyScalar(0.07 * S.dim * (1 - laid));
    cubeLook.envMapIntensity = 0.7 * S.dim * (1 - laid * 0.55);
    metal.envMapIntensity = S.dim;

    around.visible = S.lines > 0.01;
    const spread = 1 + S.open * 0.34;
    net.scale.setScalar(spread);
    net.rotation.set(clock * 0.05, -clock * 0.07, 0);
    lineLook.opacity = 0.34 * S.lines;
    dotLook.opacity = 0.85 * S.lines;
    ringLook.opacity = 0.42 * S.lines;
    dustLook.opacity = 0.6 * S.lines;
    dust.rotation.y = clock * 0.025;
    rings.forEach(({ ring, arm }, i) => { arm.rotation.z = clock * (i ? -0.4 : 0.55); ring.scale.setScalar(spread); });
    solids.forEach((mesh, i) => {
      mesh.scale.setScalar(Math.max(0.001, S.lines));
      mesh.rotation.set(clock * (0.3 + i * 0.08), clock * 0.4, 0);
      mesh.position.y = mesh.userData.y + Math.sin(clock * 0.9 + i * 1.7) * 0.14;
    });

    if (band) band.visible = S.band > 0.01;
    if (band?.visible) {
      const p = bandShape.attributes.position;
      for (let i = 0; i < p.count; i += 1) p.array[i * 3 + 1] = flat[i * 3 + 1] + Math.sin(Math.atan2(flat[i * 3 + 2], flat[i * 3]) * 2 + clock * 0.7) * 0.16;
      p.needsUpdate = true;
      strip.offset.x = -clock * 0.022 - drag.turn * 0.1 - scrollY * 0.00012;
      bandLook.opacity = Math.min(1, S.band * 1.4);
      bandLook.color.setScalar(0.35 + 0.65 * S.dim);
      band.scale.setScalar(0.7 + 0.3 * S.band + S.open * 0.12 + blown * 0.2);
      band.rotation.set(0.3 + mouse.sy * 0.15, 0, -0.34 + mouse.sx * 0.1);
    }

    if (globe) globe.visible = S.globe > 0.01;
    if (globe?.visible) {
      const chosen = labels[S.skill];
      free.setFromEuler(angles.set(mouse.sy * 0.25 + Math.sin(clock * 0.5) * 0.12, mouse.sx * 0.35 + Math.sin(clock * 0.33) * 0.3, 0));
      held.copy(chosen.userData.face).premultiply(free);
      globe.quaternion.slerp(held, delta ? 1 - Math.exp(-delta * 4.5) : 1);
      labels.forEach((label) => {
        const depth = away.copy(label.position).applyQuaternion(globe.quaternion).z / 2.5;
        const on = label === chosen;
        label.userData.up += ((on ? 1 : 0) - label.userData.up) * (delta ? 0.12 : 1);
        const height = (0.33 + label.userData.up * 0.2) * S.globe;
        label.scale.set((height * 512) / 72, height, 1);
        label.material.opacity = (on ? 1 : 0.16 + 0.55 * Math.max(0, depth)) * S.globe * S.dim;
        label.material.color.copy(on ? colour : white);
      });
    }
    renderer.render(scene, camera);
  };

  // ---- the loop: rests when nothing is in view, and lowers sharpness on slow machines ----
  let last = 0;
  let slow = 0;
  let frames = 0;
  let resting = false;
  let refit = false;
  const inView = () => {
    if (S.field > 0.005) return true;
    const half = S.size * tall * 1.05;
    const y = S.y * tall - S.tied * scrollY;
    return S.dim > 0.01 && S.x * wide > -half && S.x * wide < wide + half && y > -half && y < tall + half;
  };
  const step = (now) => {
    requestAnimationFrame(step);
    const passed = now - last;
    last = now;
    if (document.hidden || passed > 400) return;
    if (!inView()) {
      if (!resting) { renderer.clear(); resting = true; }
      return;
    }
    resting = false;
    if (refit) { refit = false; fit(); } // a new size empties the canvas, so it has to come right before a picture
    draw(calm.matches ? 0 : Math.max(0, Math.min(0.05, passed / 1000)));
    slow += passed;
    frames += 1;
    if (frames === 45) {
      const each = slow / frames;
      const before = sharp;
      if (each > 23) sharp = Math.max(0.6, sharp * 0.84);
      else if (each < 17.4) sharp = Math.min(Math.min(devicePixelRatio, 1.5), sharp * 1.06);
      if (Math.abs(before - sharp) > 0.03) refit = true;
      slow = 0;
      frames = 0;
    }
  };

  addEventListener('resize', fit);
  fit();
  await pause();
  await renderer.compileAsync(scene, camera);
  draw(0);
  await pause();
  last = performance.now();
  requestAnimationFrame(step);
  setTimeout(() => extras().catch((error) => console.warn('The ribbon and globe could not start.', error)), 400);
  return { get sharp() { return sharp; } };
};
