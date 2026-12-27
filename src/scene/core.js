// The core: a faceted silver shell broken into six pieces, one for each project, around a soft
// moving centre. The centre, lattice, rings and small solids come from the first version of this site.
import {
  AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, Color, EdgesGeometry, Euler, Group, IcosahedronGeometry,
  LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial, OctahedronGeometry, PerspectiveCamera, PMREMGenerator,
  PointLight, Points, PointsMaterial, Quaternion, Scene, SphereGeometry, TorusGeometry, TorusKnotGeometry, Vector3, WebGLRenderer,
} from 'three';
import { COLORS } from './colors';
import { S } from './state';

const R = 1.6;
const DEPTH = 10;
const TURN = new Quaternion().setFromEuler(new Euler(0.42, 0.5, 0.18));
const SIDES = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]].map((v) => new Vector3(...v).applyQuaternion(TURN));
const FRONT = new Vector3(-0.42, 0.16, 0.9).normalize();
const HELD = SIDES.map((side) => new Quaternion().setFromUnitVectors(side, FRONT));
const colours = Object.values(COLORS).map((hex) => new Color(hex));
const ease = (t) => t * t * (3 - 2 * t);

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
  };
  const seen = 2 * DEPTH * Math.tan((35 * Math.PI) / 360); // window height in scene units

  // ---- pointer: the shell opens a little when you come close, and a drag spins it ----
  const mouse = { x: 0, y: 0, sx: 0, sy: 0, near: 0 };
  const drag = { on: false, last: 0, speed: 0, turn: 0 };
  const reach = (event) => {
    const far = Math.hypot(event.clientX - S.x * wide, event.clientY - S.y * tall);
    return Math.max(0, 1 - far / (S.size * tall * 0.75));
  };
  addEventListener('pointermove', (event) => {
    mouse.x = (event.clientX / wide) * 2 - 1;
    mouse.y = (event.clientY / tall) * 2 - 1;
    mouse.goal = event.pointerType === 'mouse' ? reach(event) : 0;
    if (drag.on) { drag.speed = (event.clientX - drag.last) * 0.006; drag.last = event.clientX; }
  }, { passive: true });
  addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.target.closest('a, button, input, textarea, p, h1, h2, h3, li') || reach(event) < 0.25) return;
    drag.on = true;
    drag.last = event.clientX;
    event.preventDefault();
  });
  const drop = () => { drag.on = false; };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);

  // ---- one frame ----
  const colour = colours[0].clone();
  const goal = new Color();
  const free = new Quaternion();
  const held = new Quaternion();
  const tilt = new Quaternion();
  const angles = new Euler();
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

    world.position.set((S.x - 0.5) * seen * camera.aspect, (0.5 - S.y) * seen, 0);
    world.scale.setScalar((S.size * seen) / (2 * R));

    free.setFromEuler(angles.set(0.28 + Math.sin(clock * 0.21) * 0.14, turned + drag.turn, 0.1));
    const low = Math.max(0, Math.min(5, Math.floor(S.piece)));
    const high = Math.min(5, low + 1);
    held.slerpQuaternions(HELD[low], HELD[high], ease(Math.min(1, Math.max(0, S.piece - low))));
    ball.quaternion.slerpQuaternions(free, held, S.focus);
    ball.quaternion.premultiply(tilt.setFromEuler(angles.set(mouse.sy * 0.22, mouse.sx * 0.3, 0)));
    around.quaternion.setFromEuler(angles.set(mouse.sy * 0.12, mouse.sx * 0.18 + turned * 0.35 + drag.turn * 0.5, 0));

    const gap = S.open + mouse.near * 0.1 * (1 - S.focus);
    pieces.forEach((piece, i) => {
      const chosen = S.focus * Math.max(0, 1 - Math.abs(S.piece - i) * 1.6);
      const out = gap * (1 + Math.sin(clock * 0.9 + i * 1.1) * 0.06) + chosen * 0.85;
      piece.position.copy(piece.userData.centre).addScaledVector(SIDES[i], out);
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

    const whose = S.tint < 0 ? Math.floor(clock / 4.5) % 6 : Math.round(S.tint);
    colour.lerp(goal.copy(colours[Math.min(5, whose)]), delta ? 1 - Math.exp(-delta * 2.6) : 1);
    heart.color.copy(colour);
    heart.emissive.copy(colour).multiplyScalar(0.42 * S.dim);
    lamp.color.copy(colour);
    lamp.intensity = 26 * S.dim;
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
    renderer.render(scene, camera);
  };

  // ---- the loop: rests when nothing is in view, and lowers sharpness on slow machines ----
  let last = 0;
  let slow = 0;
  let frames = 0;
  let resting = false;
  const inView = () => {
    const half = S.size * tall * 1.05;
    return S.dim > 0.01 && S.x * wide > -half && S.x * wide < wide + half && S.y * tall > -half && S.y * tall < tall + half;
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
    draw(calm.matches ? 0 : Math.max(0, Math.min(0.05, passed / 1000)));
    slow += passed;
    frames += 1;
    if (frames === 45) {
      const each = slow / frames;
      const before = sharp;
      if (each > 23) sharp = Math.max(0.6, sharp * 0.84);
      else if (each < 17.4) sharp = Math.min(Math.min(devicePixelRatio, 1.5), sharp * 1.06);
      if (Math.abs(before - sharp) > 0.03) fit();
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
  return { get sharp() { return sharp; } };
};
