import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const readColor = (name) => {
  const [r, g, b] = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
    .split(/\s+/)
    .map(Number);
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
};

/**
 * The hero's WebGL centrepiece: a morphing iridescent core inside a wire shell,
 * circled by rings, small solids and a particle field. Drag to spin it.
 */
const Scene3D = () => {
  const hostRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
      setFailed(true);
      return undefined;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.domElement.style.position = 'absolute';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = 8;

    const world = new THREE.Group();
    scene.add(world);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x221610, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 5);
    const rim = new THREE.PointLight(0xffffff, 40);
    rim.position.set(-4, -1, 2);
    const cool = new THREE.PointLight(0x7f9cff, 30);
    cool.position.set(3, -3, 1);
    scene.add(key, rim, cool);

    const coreMaterial = new THREE.MeshPhysicalMaterial({
      metalness: 0.3,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
      iridescence: 1,
      iridescenceIOR: 1.6,
      flatShading: true,
    });
    const coreGeometry = new THREE.IcosahedronGeometry(1.35, 12);
    const basePositions = coreGeometry.attributes.position.array.slice();
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    world.add(core);

    const wireMaterial = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.22 });
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.05, 1), wireMaterial);
    world.add(shell);

    const ringMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55 });
    const rings = [
      [2.45, 1.25, 0.2],
      [2.8, 1.9, -0.7],
    ].map(([radius, x, y]) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.008, 8, 160), ringMaterial);
      ring.rotation.set(x, y, 0);
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), ringMaterial);
      bead.position.x = radius;
      const arm = new THREE.Group();
      arm.add(bead);
      ring.add(arm);
      world.add(ring);
      return { ring, arm };
    });

    const solidMaterial = new THREE.MeshPhysicalMaterial({ metalness: 0.4, roughness: 0.3, clearcoat: 1 });
    const solids = [
      [new THREE.TorusKnotGeometry(0.2, 0.065, 96, 12), [-2.35, 1.55, 0.4]],
      [new THREE.OctahedronGeometry(0.3), [2.4, 1.35, -0.3]],
      [new THREE.BoxGeometry(0.34, 0.34, 0.34), [2.15, -1.7, 0.8]],
      [new THREE.TorusGeometry(0.24, 0.09, 16, 40), [-2.2, -1.5, 0.6]],
    ].map(([geometry, position]) => {
      const mesh = new THREE.Mesh(geometry, solidMaterial);
      mesh.position.set(...position);
      mesh.userData.y = position[1];
      world.add(mesh);
      return mesh;
    });

    const count = 500;
    const points = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(2.6 + Math.random() * 2);
      points.set([v.x, v.y, v.z], i * 3);
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(points, 3));
    const dustMaterial = new THREE.PointsMaterial({ size: 0.028, transparent: true, opacity: 0.7 });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    world.add(dust);

    const paint = () => {
      const accent = readColor('--accent');
      const ink = readColor('--ink');
      coreMaterial.color.copy(accent);
      coreMaterial.emissive.copy(accent).multiplyScalar(0.12);
      solidMaterial.color.copy(accent).lerp(ink, 0.25);
      ringMaterial.color.copy(accent);
      wireMaterial.color.copy(ink);
      dustMaterial.color.copy(accent).lerp(ink, 0.4);
      rim.color.copy(accent);
    };

    const pointer = { x: 0, y: 0 };
    const spin = { x: 0, y: 0, velocity: 0 };
    let dragging = false;
    let lastX = 0;

    const onPointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      if (dragging) {
        spin.velocity = (event.clientX - lastX) * 0.008;
        lastX = event.clientX;
      }
    };
    const onPointerDown = (event) => {
      dragging = true;
      lastX = event.clientX;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    const morph = (t) => {
      const attribute = coreGeometry.attributes.position;
      const out = attribute.array;
      for (let i = 0; i < out.length; i += 3) {
        const x = basePositions[i];
        const y = basePositions[i + 1];
        const z = basePositions[i + 2];
        const s =
          1 + 0.11 * Math.sin(x * 3.1 + t * 1.3) * Math.sin(y * 2.7 + t) + 0.07 * Math.sin(z * 3.2 + t * 1.7);
        out[i] = x * s;
        out[i + 1] = y * s;
        out[i + 2] = z * s;
      }
      attribute.needsUpdate = true;
    };

    const draw = (t) => {
      const away = Math.min(window.scrollY / (window.innerHeight * 0.9), 1);
      world.position.y = away * 1.6;
      world.scale.setScalar(1 - away * 0.35);
      dust.material.opacity = 0.7 * (1 - away * 0.6);
      morph(t);
      spin.y += spin.velocity;
      spin.velocity *= 0.93;
      world.rotation.y += (spin.y + pointer.x * 0.35 - world.rotation.y) * 0.06;
      world.rotation.x += (pointer.y * 0.22 - world.rotation.x) * 0.05;
      core.rotation.y = t * 0.18;
      shell.rotation.set(t * 0.07, -t * 0.11, 0);
      dust.rotation.y = t * 0.025;
      rings.forEach(({ ring, arm }, i) => {
        arm.rotation.z = t * (i ? -0.5 : 0.7);
        ring.rotation.y += i ? -0.0012 : 0.0016;
      });
      solids.forEach((mesh, i) => {
        mesh.rotation.x = t * (0.4 + i * 0.1);
        mesh.rotation.y = t * 0.5;
        mesh.position.y = mesh.userData.y + Math.sin(t * 1.1 + i * 1.7) * 0.16;
      });
      renderer.render(scene, camera);
    };

    const clock = new THREE.Clock();
    let elapsed = 1.5;
    let frame = 0;
    let onScreen = true;

    const loop = () => {
      elapsed += Math.min(clock.getDelta(), 0.05);
      draw(elapsed);
      frame = window.requestAnimationFrame(loop);
    };
    const start = () => {
      if (!reduced && !frame && onScreen) {
        clock.getDelta();
        frame = window.requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = host;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = camera.aspect < 1 ? 8.4 / camera.aspect : 8.4;
      camera.updateProjectionMatrix();
      draw(elapsed);
    };

    paint();
    resize();

    let resizeFrame = 0;
    const resizeObserver = new ResizeObserver(() => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(resize);
    });
    resizeObserver.observe(host);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibility.observe(host);
    const theme = new MutationObserver(() => {
      paint();
      draw(elapsed);
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    host.addEventListener('pointerdown', onPointerDown);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      window.cancelAnimationFrame(resizeFrame);
      visibility.disconnect();
      theme.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      host.removeEventListener('pointerdown', onPointerDown);
      scene.traverse((node) => {
        node.geometry?.dispose();
        node.material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  if (failed) {
    return <div className="m-auto h-2/3 w-2/3 rounded-full bg-accent/30 blur-2xl" />;
  }

  return <div ref={hostRef} className="relative h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />;
};

export default Scene3D;
