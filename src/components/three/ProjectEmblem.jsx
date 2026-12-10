import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../../lib/gsapSetup';

const accent = () => {
  const [r, g, b] = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().split(/\s+/).map(Number);
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
};

/** One small live emblem per project: network, lattice or gyroscope. */
const build = (kind, material, soft) => {
  const group = new THREE.Group();

  if (kind === 0) {
    const geometry = new THREE.IcosahedronGeometry(1.1, 1);
    group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), soft));
    const dot = new THREE.SphereGeometry(0.07, 12, 12);
    const positions = geometry.attributes.position;
    const seen = new Set();
    for (let i = 0; i < positions.count; i += 1) {
      const key = [positions.getX(i), positions.getY(i), positions.getZ(i)].map((n) => n.toFixed(3)).join();
      if (seen.has(key)) continue;
      seen.add(key);
      const node = new THREE.Mesh(dot, material);
      node.position.set(positions.getX(i), positions.getY(i), positions.getZ(i));
      group.add(node);
    }
  } else if (kind === 1) {
    const cube = new THREE.BoxGeometry(0.34, 0.34, 0.34);
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          if (Math.abs(x) + Math.abs(y) + Math.abs(z) === 0) continue;
          const mesh = new THREE.Mesh(cube, (x + y + z) % 2 ? material : soft);
          mesh.position.set(x * 0.55, y * 0.55, z * 0.55);
          group.add(mesh);
        }
      }
    }
  } else {
    [0, 1, 2].forEach((i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75 + i * 0.22, 0.025, 10, 90), i === 1 ? material : soft);
      ring.rotation.set(i * 1.0, i * 0.6, 0);
      ring.userData.speed = 0.5 + i * 0.25;
      group.add(ring);
    });
    group.add(new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 24), material));
  }
  return group;
};

const ProjectEmblem = ({ kind = 0, className = '' }) => {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
    camera.position.z = 5.2;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x221610, 2));
    const key = new THREE.DirectionalLight(0xffffff, 2.5);
    key.position.set(2, 3, 4);
    scene.add(key);

    const color = accent();
    const material = new THREE.MeshStandardMaterial({ color, metalness: 0.35, roughness: 0.3 });
    const soft = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, wireframe: false });
    const group = build(kind, material, soft);
    scene.add(group);

    const pointer = { x: 0, y: 0 };
    const move = (event) => {
      const r = host.getBoundingClientRect();
      pointer.x = ((event.clientX - r.left) / r.width - 0.5) * 2;
      pointer.y = ((event.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', move, { passive: true });

    const reduced = prefersReducedMotion();
    let t = 0;
    let frame = 0;
    const draw = () => {
      group.rotation.y = t * 0.4 + pointer.x * 0.6;
      group.rotation.x = Math.sin(t * 0.3) * 0.3 + pointer.y * 0.4;
      group.children.forEach((child) => {
        if (child.userData.speed) child.rotation.z = t * child.userData.speed;
      });
      renderer.render(scene, camera);
    };
    const loop = () => {
      t += 0.016;
      draw();
      frame = window.requestAnimationFrame(loop);
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      draw();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const visibility = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (entry.isIntersecting && !reduced) frame = window.requestAnimationFrame(loop);
    });
    visibility.observe(host);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      resizeObserver.disconnect();
      visibility.disconnect();
      scene.traverse((node) => {
        node.geometry?.dispose();
      });
      material.dispose();
      soft.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [kind]);

  return <div ref={hostRef} aria-hidden="true" className={`relative ${className}`} />;
};

export default ProjectEmblem;
