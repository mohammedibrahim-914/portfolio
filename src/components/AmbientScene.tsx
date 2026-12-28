"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function AmbientScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 100);
    camera.position.z = 24;

    const geometry = new THREE.BufferGeometry();
    const count = window.innerWidth < 650 ? 48 : 92;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const red = new THREE.Color("#38bdf8");
    const gold = new THREE.Color("#34d399");
    const blue = new THREE.Color("#6366f1");
    for (let i = 0; i < count; i += 1) {
      const angle = i * 2.399963229728653;
      const radius = 3.5 + Math.sqrt(i / count) * 23;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.58;
      positions[i * 3 + 2] = -((i * 17) % 24);
      const tint = i % 9 === 0 ? gold : i % 3 === 0 ? red : blue;
      colors[i * 3] = tint.r;
      colors[i * 3 + 1] = tint.g;
      colors[i * 3 + 2] = tint.b;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(geometry, new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, opacity: 0.48, depthWrite: false, sizeAttenuation: true }));
    scene.add(particles);

    const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.075, wireframe: true });
    const orbit = new THREE.Mesh(new THREE.IcosahedronGeometry(6.5, 1), orbitMaterial);
    orbit.position.set(-12, 1.5, -10);
    orbit.rotation.set(0.4, 0.2, -0.2);
    scene.add(orbit);

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.15));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const render = (time: number) => {
      particles.rotation.z = reducedMotion ? 0 : time * 0.006;
      orbit.rotation.x = 0.4 + (reducedMotion ? 0 : Math.sin(time * 0.12) * 0.055);
      orbit.rotation.y = 0.2 + (reducedMotion ? 0 : time * 0.025);
      renderer.render(scene, camera);
    };
    if (reducedMotion) render(0);
    else {
      const animate = (now: number) => {
        render(now / 1000);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      orbit.geometry.dispose();
      orbitMaterial.dispose();
      particles.material.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas className="site-atmosphere" ref={canvasRef} aria-hidden="true" />;
}
