"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { createSpring, registerD3Motion } from "@/lib/d3motion-core.js";

declare global {
  interface Window {
    __D3_EXPORTING__?: boolean;
  }
}

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      canvas.dataset.unavailable = "true";
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 0, 7.1);
    scene.add(new THREE.AmbientLight(0xffffff, 1.35));

    const key = new THREE.DirectionalLight(0xf7f7f5, 3.2);
    key.position.set(-3.5, 4.2, 5);
    scene.add(key);
    const blueLight = new THREE.PointLight(0x173c67, 32, 8, 2);
    blueLight.position.set(-2, 1.5, 2.8);
    scene.add(blueLight);
    const goldLight = new THREE.PointLight(0xe4bd69, 20, 7, 2);
    goldLight.position.set(2.3, 1.6, 2.2);
    scene.add(goldLight);
    const redLight = new THREE.PointLight(0xd6534b, 12, 6, 2);
    redLight.position.set(-2.5, -1.8, 1.4);
    scene.add(redLight);
    const rimLight = new THREE.PointLight(0xf4f0e8, 14, 8, 2);
    rimLight.position.set(3, -2, 1);
    scene.add(rimLight);

    const sculpture = new THREE.Group();
    scene.add(sculpture);
    const body = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.82, 1),
      new THREE.MeshPhysicalMaterial({ color: 0x9d2937, metalness: 0.34, roughness: 0.27, clearcoat: 1, clearcoatRoughness: 0.15, emissive: 0x370b15, emissiveIntensity: 0.25 }),
    );
    sculpture.add(body);

    const cageShape = new THREE.IcosahedronGeometry(1.2, 1);
    const cageEdges = new THREE.EdgesGeometry(cageShape);
    cageShape.dispose();
    const cage = new THREE.LineSegments(
      cageEdges,
      new THREE.LineBasicMaterial({ color: 0xe4bd69, transparent: true, opacity: 0.74 }),
    );
    cage.rotation.set(0.34, -0.2, 0.12);
    sculpture.add(cage);

    const orbitOne = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.012, 8, 220),
      new THREE.MeshStandardMaterial({ color: 0xe4bd69, metalness: 0.72, roughness: 0.32 }),
    );
    orbitOne.rotation.set(0.83, 0.14, -0.38);
    sculpture.add(orbitOne);

    const orbitTwo = new THREE.Mesh(
      new THREE.TorusGeometry(1.27, 0.014, 8, 220),
      new THREE.MeshStandardMaterial({ color: 0xd6534b, metalness: 0.38, roughness: 0.28, emissive: 0x48111a, emissiveIntensity: 0.2 }),
    );
    orbitTwo.rotation.set(1.34, -0.48, 0.56);
    sculpture.add(orbitTwo);

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 32, 32),
      new THREE.MeshPhysicalMaterial({ color: 0xf0c766, metalness: 0.24, roughness: 0.16, clearcoat: 1, emissive: 0x9c5619, emissiveIntensity: 0.5 }),
    );
    sculpture.add(core);

    const satelliteTrack = new THREE.Group();
    sculpture.add(satelliteTrack);
    const satellite = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xf0d38e, metalness: 0.7, roughness: 0.2 }),
    );
    satellite.position.set(1.44, 0, 0);
    satelliteTrack.add(satellite);

    const pointerX = createSpring(0, "follow");
    const pointerY = createSpring(0, "follow");
    let targetX = 0;
    let targetY = 0;
    let lastFrame = performance.now();
    let raf = 0;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
      renderer.setPixelRatio(ratio);
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const paint = (t: number, px: number, py: number) => {
      sculpture.rotation.set(Math.sin(t * 0.21) * 0.075 + py * 0.14, t * 0.12 + px * 0.2, Math.sin(t * 0.16) * 0.045);
      body.rotation.set(Math.sin(t * 0.34) * 0.1, -t * 0.2, Math.cos(t * 0.28) * 0.08);
      cage.rotation.set(0.34 + Math.sin(t * 0.16) * 0.08, -0.2 - t * 0.14, 0.12 + t * 0.08);
      orbitOne.rotation.z = -0.38 + t * 0.055;
      orbitTwo.rotation.y = -0.48 + t * 0.04;
      satelliteTrack.rotation.set(0.35 + Math.sin(t * 0.18) * 0.06, 0.24, t * 0.22);
      core.scale.setScalar(1 + (reducedMotion ? 0 : Math.sin(t * 1.2) * 0.025));
      renderer.render(scene, camera);
    };

    registerD3Motion({ duration: 8, fps: 60, width: 1920, height: 1080, autoPlay: false, renderAt: (t: number) => { paint(t, 0, 0); return false; } });

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      targetX = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      targetY = THREE.MathUtils.clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    };
    const onPointerLeave = () => { targetX = 0; targetY = 0; };
    const onMotionPreference = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) onPointerLeave();
    };
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", onMotionPreference);

    const loop = (now: number) => {
      const dt = Math.min((now - lastFrame) / 1000, 1 / 30);
      lastFrame = now;
      if (!window.__D3_EXPORTING__) {
        pointerX.setTarget(targetX);
        pointerY.setTarget(targetY);
        paint(now / 1000, reducedMotion ? 0 : pointerX.step(dt), reducedMotion ? 0 : pointerY.step(dt));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      motionQuery.removeEventListener("change", onMotionPreference);
      sculpture.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, []);

  return <div className="hero-scene"><canvas ref={canvasRef} aria-hidden="true" /><div className="scene-fallback" aria-hidden="true"><span /><i /></div><div className="scene-caption">A little curiosity goes a long way <span>✳</span></div></div>;
}
