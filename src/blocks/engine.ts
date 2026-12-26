// One box of 720 blocks draws every model on the site. When the page asks for a new model,
// the same blocks fly from where they are to where they are needed next.
import {
  AmbientLight,
  Color,
  DirectionalLight,
  DynamicDrawUsage,
  HemisphereLight,
  InstancedBufferAttribute,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Quaternion,
  Raycaster,
  Scene,
  ShadowMaterial,
  Sphere,
  Vector2,
  Vector3,
  WebGLRenderer,
  Euler,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BLOCKS } from './types';
import type { Model, Put } from './types';

const FOV = 24;
const FLIGHT = 1.25;
const TONES = 6;

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
/** The same "random" number for the same block every time. */
const chance = (i: number, salt = 0) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export interface EngineOptions {
  canvas: HTMLCanvasElement;
  labels?: HTMLElement;
  still: boolean;
  /** Reads the six block colours of the current room. */
  tones: () => string[];
}

export const createEngine = ({ canvas, labels, still, tones }: EngineOptions) => {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  let ratio = Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2);
  // Reading the shader log makes the page wait for the graphics card, so it is only read while developing.
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== 'production';
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 1, 600);
  const sun = new DirectionalLight(0xfff6e8, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(coarse ? 1024 : 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 5;
  const fill = new DirectionalLight(0xdfeaff, 0.55);
  scene.add(new AmbientLight(0xffffff, 0.75), new HemisphereLight(0xffffff, 0xb9a896, 0.9), sun, sun.target, fill, fill.target);

  const geometry = new RoundedBoxGeometry(1, 1, 1, coarse ? 1 : 2, 0.07);
  const material = new MeshStandardMaterial({ roughness: 0.62, metalness: 0 });
  const mesh = new InstancedMesh(geometry, material, BLOCKS);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.instanceColor = new InstancedBufferAttribute(new Float32Array(BLOCKS * 3), 3);
  mesh.instanceColor.setUsage(DynamicDrawUsage);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.boundingSphere = new Sphere(new Vector3(), 1e4);
  const floor = new Mesh(new PlaneGeometry(900, 900), new ShadowMaterial({ opacity: 0.24 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  floor.receiveShadow = true;
  scene.add(mesh, floor);

  // Nine numbers a block: centre, size, turn. `now` is drawn, `goal` is asked for, `start` is where a flight began.
  const now = new Float32Array(BLOCKS * 9);
  const goal = new Float32Array(BLOCKS * 9);
  const start = new Float32Array(BLOCKS * 9);
  const hue = new Float32Array(BLOCKS * 3);
  const hueGoal = new Float32Array(BLOCKS * 3);
  const hueStart = new Float32Array(BLOCKS * 3);
  const push = new Float32Array(BLOCKS * 3);
  const speed = new Float32Array(BLOCKS * 3);
  let pushed = false;

  const palette = Array.from({ length: TONES }, () => new Color());
  const readTones = () => tones().forEach((value, i) => palette[i]?.set(value));

  const put: Put = (i, x, y, z, w, h, d, tone, ry = 0, rx = 0, rz = 0) => {
    const at = i * 9;
    goal[at] = x;
    goal[at + 1] = y + h / 2;
    goal[at + 2] = z;
    goal[at + 3] = w;
    goal[at + 4] = h;
    goal[at + 5] = d;
    goal[at + 6] = rx;
    goal[at + 7] = ry;
    goal[at + 8] = rz;
    const colour = palette[tone] ?? palette[0];
    hueGoal[i * 3] = colour.r;
    hueGoal[i * 3 + 1] = colour.g;
    hueGoal[i * 3 + 2] = colour.b;
  };

  let model: Model | null = null;
  let frame: HTMLElement | null = null;
  let begun = -1;
  let clock = 0;
  let last = 0;
  let raf = 0;
  let visible = true;
  let quiet = 0;
  let first = true;

  // Camera: angles, distance and where on the canvas the model should sit.
  const view = { az: 0.6, el: 0.45, d: 80, cx: 0, cy: 0, cz: 0, ox: 0, oy: 0 };
  const aim = { ...view };
  const turn = { x: 0, y: 0, vx: 0 };
  let width = 1;
  let height = 1;

  const corner = new Vector3();
  const right = new Vector3();
  const up = new Vector3();
  const out = new Vector3();
  const axes = (az: number, el: number) => {
    out.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    right.set(Math.cos(az), 0, -Math.sin(az));
    up.crossVectors(out, right);
  };

  /** Stands the camera so the model fills its frame on the page, whatever the frame's shape. */
  const fit = () => {
    if (!model || !frame) return;
    const box = frame.getBoundingClientRect();
    const own = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const [x0, y0, z0, x1, y1, z1] = model.bounds;
    const [az, el] = model.view(box.width / box.height);
    axes(az, el);
    const focal = height / 2 / Math.tan(MathUtils.degToRad(FOV / 2));
    const centre = new Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const corners = [x0, x1].flatMap((x) => [y0, y1].flatMap((y) => [z0, z1].map((z) => new Vector3(x, y, z))));
    // Two passes: the first finds the drawn middle of the model, the second centres on it.
    let d = 0;
    for (let pass = 0; pass < 3; pass += 1) {
      d = 0;
      for (const point of corners) {
        corner.copy(point).sub(centre);
        const depth = corner.dot(out);
        d = Math.max(d, depth + (Math.abs(corner.dot(right)) * focal * 2) / box.width, depth + (Math.abs(corner.dot(up)) * focal * 2) / box.height);
      }
      let [left, rightmost, low, high] = [1e9, -1e9, 1e9, -1e9];
      for (const point of corners) {
        corner.copy(point).sub(centre);
        const k = 1 / (d - corner.dot(out));
        const u = corner.dot(right) * k;
        const v = corner.dot(up) * k;
        left = Math.min(left, u);
        rightmost = Math.max(rightmost, u);
        low = Math.min(low, v);
        high = Math.max(high, v);
      }
      centre.addScaledVector(right, ((left + rightmost) / 2) * d).addScaledVector(up, ((low + high) / 2) * d);
    }
    Object.assign(aim, {
      az,
      el,
      d,
      cx: centre.x,
      cy: centre.y,
      cz: centre.z,
      ox: box.left + box.width / 2 - own.left - width / 2,
      oy: box.top + box.height / 2 - own.top - height / 2,
    });
    if (first || still) Object.assign(view, aim);
    const reach = Math.max(x1 - x0, z1 - z0, y1 - y0) * 0.75 + 4;
    const shade = sun.shadow.camera;
    shade.left = shade.bottom = -reach;
    shade.right = shade.top = reach;
    shade.near = 1;
    shade.far = reach * 5;
    shade.updateProjectionMatrix();
    const middle = new Vector3((x0 + x1) / 2, 0, (z0 + z1) / 2);
    sun.target.position.copy(middle);
    sun.position.copy(middle).add(new Vector3(-0.55, 1.15, 0.6).normalize().multiplyScalar(reach * 2.4));
    fill.target.position.copy(middle);
    fill.position.copy(middle).add(new Vector3(1, 0.4, 0.3).multiplyScalar(reach));
  };

  const matrix = new Matrix4();
  const spot = new Vector3();
  const turnOf = new Quaternion();
  const size = new Vector3();
  const euler = new Euler();

  const place = (dt: number) => {
    const flight = begun < 0 ? 1e9 : clock - begun;
    const flying = flight < FLIGHT && !still;
    const follow = still ? 1 : 1 - Math.exp(-dt * 13);
    let moving = flying;
    for (let i = 0; i < BLOCKS; i += 1) {
      const at = i * 9;
      const c = i * 3;
      if (flying) {
        const wait = (i / BLOCKS) * 0.32 + chance(i) * 0.18;
        const e = ease(MathUtils.clamp((flight - wait) / (FLIGHT - 0.5), 0, 1));
        const lift = Math.sin(Math.PI * e);
        for (let k = 0; k < 6; k += 1) now[at + k] = start[at + k] + (goal[at + k] - start[at + k]) * e;
        now[at + 1] += lift * (3 + chance(i, 1) * 9);
        now[at] += lift * (chance(i, 2) - 0.5) * 7;
        now[at + 2] += lift * (chance(i, 3) - 0.5) * 7;
        for (let k = 6; k < 9; k += 1) now[at + k] = start[at + k] + (goal[at + k] - start[at + k]) * e + lift * (chance(i, k) - 0.5) * 5;
        for (let k = 0; k < 3; k += 1) hue[c + k] = hueStart[c + k] + (hueGoal[c + k] - hueStart[c + k]) * e;
      } else {
        for (let k = 0; k < 9; k += 1) {
          const gap = goal[at + k] - now[at + k];
          if (Math.abs(gap) > 0.002) moving = true;
          now[at + k] += gap * follow;
        }
        for (let k = 0; k < 3; k += 1) hue[c + k] += (hueGoal[c + k] - hue[c + k]) * follow;
      }
      if (pushed) {
        for (let k = 0; k < 3; k += 1) {
          speed[c + k] += (-push[c + k] * 70 - speed[c + k] * 8) * dt;
          push[c + k] += speed[c + k] * dt;
        }
      }
      spot.set(now[at] + push[c], Math.max(now[at + 1] + push[c + 1], now[at + 4] / 2), now[at + 2] + push[c + 2]);
      size.set(Math.max(now[at + 3], 0.001), Math.max(now[at + 4], 0.001), Math.max(now[at + 5], 0.001));
      euler.set(now[at + 6] + push[c + 2] * 0.12, now[at + 7], now[at + 8] - push[c] * 0.12);
      matrix.compose(spot, turnOf.setFromEuler(euler), size);
      mesh.setMatrixAt(i, matrix);
    }
    if (pushed) {
      pushed = push.some((value) => Math.abs(value) > 0.004) || speed.some((value) => Math.abs(value) > 0.02);
      if (!pushed) {
        push.fill(0);
        speed.fill(0);
      }
      moving = true;
    }
    (mesh.instanceColor as InstancedBufferAttribute).array.set(hue);
    (mesh.instanceColor as InstancedBufferAttribute).needsUpdate = true;
    mesh.instanceMatrix.needsUpdate = true;
    return moving;
  };

  const look = (dt: number) => {
    const follow = still ? 1 : 1 - Math.exp(-dt * 5.5);
    let moving = false;
    (Object.keys(view) as (keyof typeof view)[]).forEach((key) => {
      const gap = aim[key] - view[key];
      if (Math.abs(gap) > 0.001) moving = true;
      view[key] += gap * follow;
    });
    if (!dragging) {
      turn.x += turn.vx * dt;
      turn.vx *= Math.exp(-dt * 3);
      turn.x *= Math.exp(-dt * 1.1);
      turn.y *= Math.exp(-dt * 1.1);
      if (Math.abs(turn.x) + Math.abs(turn.y) > 0.002) moving = true;
    }
    axes(view.az + turn.x, MathUtils.clamp(view.el + turn.y, 0.08, 1.45));
    camera.position.set(view.cx, view.cy, view.cz).addScaledVector(out, view.d);
    camera.up.copy(up);
    camera.lookAt(view.cx, view.cy, view.cz);
    camera.near = Math.max(1, view.d - 90);
    camera.far = view.d + 160;
    camera.setViewOffset(width, height, -view.ox, -view.oy, width, height);
    camera.updateMatrixWorld();
    return moving;
  };

  // Names that float beside parts of a model. The same facts are always in the page text too.
  let tags: HTMLElement[] = [];
  let half: number[] = [];
  const setLabels = () => {
    if (!labels) return;
    const wanted = model?.labels ?? [];
    while (tags.length < wanted.length) {
      const tag = document.createElement('span');
      labels.appendChild(tag);
      tags.push(tag);
    }
    tags.splice(wanted.length).forEach((tag) => tag.remove());
    wanted.forEach(({ text, strong }, i) => {
      tags[i].textContent = text;
      if (strong) tags[i].dataset.strong = '';
      else delete tags[i].dataset.strong;
    });
    half = tags.map((tag) => tag.offsetWidth / 2 + 6);
  };
  const moveLabels = () => {
    if (!labels || !model?.labels) return;
    labels.style.opacity = begun >= 0 && clock - begun < FLIGHT * 0.8 && !still ? '0' : '1';
    model.labels.forEach(({ at }, i) => {
      spot.set(at[0], at[1], at[2]).project(camera);
      // Names stay on the screen even when their part of the model touches its edge.
      const x = MathUtils.clamp(((spot.x + 1) / 2) * width, half[i], Math.max(half[i], width - half[i]));
      tags[i].style.transform = `translate(${x}px, ${((1 - spot.y) / 2) * height}px) translate(-50%, -50%)`;
    });
  };

  // Pointer: point at blocks, click them, drag to turn the model.
  const ray = new Raycaster();
  const mouse = new Vector2();
  const ground = new Plane(new Vector3(0, 1, 0), -0.5);
  const hit = new Vector3();
  let dragging = false;
  let pressed: { x: number; y: number; at: number } | null = null;
  let pointer: { x: number; y: number } | null = null;
  // A resting mouse must not keep steering, or it would undo the walk buttons.
  let pointed = false;

  const cast = (clientX: number, clientY: number) => {
    const own = canvas.getBoundingClientRect();
    mouse.set(((clientX - own.left) / own.width) * 2 - 1, 1 - ((clientY - own.top) / own.height) * 2);
    ray.setFromCamera(mouse, camera);
    const [found] = ray.intersectObject(mesh);
    const onGround = ray.ray.intersectPlane(ground, hit);
    return { block: found?.instanceId ?? -1, point: found?.point ?? onGround ?? null, ground: onGround };
  };

  /** Knocks the blocks around a point; springs bring them back. */
  const knock = (point: Vector3, force: number, reach: number) => {
    if (still) return;
    for (let i = 0; i < BLOCKS; i += 1) {
      const dx = now[i * 9] - point.x;
      const dy = now[i * 9 + 1] - point.y;
      const dz = now[i * 9 + 2] - point.z;
      const far = Math.hypot(dx, dy, dz);
      if (far > reach) continue;
      const power = (force * (1 - far / reach)) / Math.max(far, 0.6);
      speed[i * 3] += dx * power;
      speed[i * 3 + 1] += (Math.abs(dy) + 1.2) * power;
      speed[i * 3 + 2] += dz * power;
      pushed = true;
    }
  };

  const onMove = (event: PointerEvent) => {
    pointer = { x: event.clientX, y: event.clientY };
    pointed = true;
    if (pressed && !model?.onPoint) {
      const dx = event.clientX - pressed.x;
      if (!dragging && Math.abs(dx) > 6) dragging = true;
      if (dragging) {
        turn.x -= event.movementX * 0.006;
        turn.vx = -event.movementX * 0.18;
        if (event.pointerType === 'mouse') turn.y = MathUtils.clamp(turn.y + event.movementY * 0.004, -0.5, 0.6);
      }
    }
    wake();
  };
  const onDown = (event: PointerEvent) => {
    pressed = { x: event.clientX, y: event.clientY, at: performance.now() };
    pointer = { x: event.clientX, y: event.clientY };
    pointed = true;
    if (event.pointerType === 'mouse') frame?.setPointerCapture(event.pointerId);
    wake();
  };
  const onUp = (event: PointerEvent) => {
    const quick = pressed && !dragging && Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) < 8;
    pressed = null;
    dragging = false;
    if (!quick || !model) return;
    const { block, point } = cast(event.clientX, event.clientY);
    if (block >= 0 && model.onPick?.(block)) return;
    if (point && !model.onPoint) knock(point, 26, 7);
    wake();
  };
  const onLeave = () => {
    pointer = null;
    pressed = null;
    dragging = false;
  };

  const step = (time: number) => {
    raf = 0;
    if (!visible) return;
    const dt = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
    last = time;
    clock += dt;
    if (!model) return;

    if (pointer && frame && !dragging && (begun < 0 || clock - begun > FLIGHT)) {
      const { block, ground: point } = cast(pointer.x, pointer.y);
      if (pointed && model.onPoint && point) model.onPoint(point.x, point.z);
      pointed = false;
      const grab = block >= 0 && model.canPick?.(block);
      frame.style.cursor = grab ? 'pointer' : model.onPoint ? 'crosshair' : 'grab';
    }

    model.draw(put, still ? model.stillAt ?? 0 : clock, dt);
    const a = place(dt);
    const b = look(dt);
    moveLabels();
    renderer.render(scene, camera);

    // A slow device gets fewer pixels rather than fewer frames.
    if (dt > 0.034 && clock > 3) quiet += 1;
    else quiet = Math.max(0, quiet - 0.2);
    if (quiet > 24 && ratio > 1) {
      quiet = 0;
      ratio = Math.max(1, ratio * 0.75);
      resize();
    }
    if (!still && (a || b || pressed || model.live)) wake();
    else last = 0;
  };
  const wake = () => {
    if (!raf && visible) raf = requestAnimationFrame(step);
  };

  const resize = () => {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = FOV;
    camera.updateProjectionMatrix();
    fit();
    wake();
  };

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    if (visible) wake();
  });
  seen.observe(canvas);

  /** Before the first model the blocks lie in a loose heap, so the first thing a visitor sees is a build. */
  const heap = () => {
    for (let i = 0; i < BLOCKS; i += 1) {
      const angle = chance(i, 4) * Math.PI * 2;
      const far = Math.sqrt(chance(i, 5)) * 15;
      const at = i * 9;
      now.set([Math.cos(angle) * far, 0.5 + (1 - far / 15) * chance(i, 6) * 9, Math.sin(angle) * far, 0.95, 0.95, 0.95, chance(i, 7) * 3, chance(i, 8) * 3, chance(i, 9) * 3], at);
    }
    hue.set(hueGoal);
  };

  const setFrame = (next: HTMLElement | null) => {
    if (frame === next) return;
    if (frame) {
      frame.removeEventListener('pointermove', onMove);
      frame.removeEventListener('pointerdown', onDown);
      frame.removeEventListener('pointerup', onUp);
      frame.removeEventListener('pointerleave', onLeave);
      frame.removeEventListener('pointercancel', onLeave);
      observer.unobserve(frame);
    }
    frame = next;
    onLeave();
    if (!frame) return;
    frame.addEventListener('pointermove', onMove);
    frame.addEventListener('pointerdown', onDown);
    frame.addEventListener('pointerup', onUp);
    frame.addEventListener('pointerleave', onLeave);
    frame.addEventListener('pointercancel', onLeave);
    observer.observe(frame);
  };

  return {
    /** Prepares the materials without holding up the page. Wait for it before the first `show`. */
    ready: () => renderer.compileAsync(scene, camera),
    /** `build` starts the very first model from a loose heap instead of standing finished.
        Same `key`: the blocks slide to their new places. New `key`: they take off and rebuild. */
    show(next: Model, build = false) {
      const rebuild = model?.key !== next.key;
      model = next;
      readTones();
      setLabels();
      fit();
      model.draw(put, still ? model.stillAt ?? 0 : clock, 0);
      if (first && build) heap();
      else if (first) {
        now.set(goal);
        hue.set(hueGoal);
      }
      if (rebuild && (build || !first)) {
        start.set(now);
        hueStart.set(hue);
        begun = clock;
        if (first && !still) turn.x = -0.7;
      }
      // Arriving on a finished model: one soft wave to show that the picture is alive.
      if (first && !build) {
        const [x0, , z0, x1, , z1] = next.bounds;
        knock(new Vector3((x0 + x1) / 2, -2, (z0 + z1) / 2), 5, 26);
      }
      first = false;
      wake();
    },
    setFrame,
    recolour() {
      readTones();
      wake();
    },
    refit() {
      fit();
      wake();
    },
    /** Draws one finished picture straight away. Used to make the still images. */
    picture() {
      Object.assign(view, aim);
      model?.draw(put, model.stillAt ?? 0, 0);
      begun = -1;
      now.set(goal);
      hue.set(hueGoal);
      place(0);
      look(0);
      moveLabels();
      renderer.render(scene, camera);
      return canvas;
    },
    destroy() {
      cancelAnimationFrame(raf);
      observer.disconnect();
      seen.disconnect();
      setFrame(null);
      geometry.dispose();
      material.dispose();
      floor.geometry.dispose();
      (floor.material as ShadowMaterial).dispose();
      mesh.dispose();
      renderer.dispose();
    },
  };
};

export type Engine = ReturnType<typeof createEngine>;
