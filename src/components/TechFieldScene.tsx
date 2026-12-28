"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function TechFieldScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      canvas.dataset.unavailable = "true";
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0c0e, 0.048);

    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 120);
    camera.position.set(0, 7.2, 16.5);
    camera.lookAt(0, -1.2, -2);

    const group = new THREE.Group();
    group.position.y = -2.2;
    scene.add(group);

    // Precision architectural lattice terrain
    const segmentsX = 56;
    const segmentsZ = 40;
    const width = 42;
    const depth = 30;
    const planeGeo = new THREE.PlaneGeometry(width, depth, segmentsX, segmentsZ);
    planeGeo.rotateX(-Math.PI / 2);

    const basePositions = new Float32Array(planeGeo.attributes.position.array);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(planeGeo, wireframeMat);
    group.add(mesh);

    // Crisp vertex points layered on the same lattice
    const vertexCount = planeGeo.attributes.position.count;
    const pointColors = new Float32Array(vertexCount * 3);
    const silver = new THREE.Color(0xc8cbd2);
    const cobalt = new THREE.Color(0x4d8eff);

    for (let i = 0; i < vertexCount; i += 1) {
      const px = basePositions[i * 3];
      const pz = basePositions[i * 3 + 2];
      const isAccent = Math.abs(px) < 10 && Math.abs(pz + 1) < 6 && i % 11 === 0;
      const color = isAccent ? cobalt : silver;
      pointColors[i * 3] = color.r;
      pointColors[i * 3 + 1] = color.g;
      pointColors[i * 3 + 2] = color.b;
    }

    const pointsGeo = planeGeo.clone();
    pointsGeo.setAttribute("color", new THREE.BufferAttribute(pointColors, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    group.add(points);

    // Minimalist rotating calibration rings floating above the lattice
    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, 1.8, -5.5);
    scene.add(ringGroup);

    const outerRingGeo = new THREE.TorusGeometry(4.6, 0.012, 8, 140);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.14,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.set(Math.PI * 0.44, 0.18, 0);
    ringGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(3.2, 0.014, 8, 120);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x4d8eff,
      transparent: true,
      opacity: 0.34,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.set(Math.PI * 0.36, -0.4, 0.25);
    ringGroup.add(innerRing);

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let scrollProgress = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = reducedQuery.matches;

    const updateGeometry = (t: number) => {
      const meshPos = planeGeo.attributes.position.array as Float32Array;
      const ptsPos = pointsGeo.attributes.position.array as Float32Array;
      const cursorWorldX = pointerCurrent.x * 13;
      const cursorWorldZ = -pointerCurrent.y * 9 - 2;

      for (let i = 0; i < vertexCount; i += 1) {
        const idx = i * 3;
        const bx = basePositions[idx];
        const bz = basePositions[idx + 2];

        const waveA = Math.sin(bx * 0.22 + t * 0.45) * 0.65;
        const waveB = Math.cos(bz * 0.26 + t * 0.35) * 0.55;
        const ridge = Math.sin((bx + bz) * 0.14 - t * 0.28) * 0.42;

        const dx = bx - cursorWorldX;
        const dz = bz - cursorWorldZ;
        const distSq = dx * dx + dz * dz;
        const ripple = Math.exp(-distSq * 0.035) * 1.45;

        const y = waveA + waveB + ridge + ripple;
        meshPos[idx + 1] = y;
        ptsPos[idx + 1] = y;
      }

      planeGeo.attributes.position.needsUpdate = true;
      pointsGeo.attributes.position.needsUpdate = true;
    };

    const renderFrame = (t: number, dt: number) => {
      const smoothing = 1 - Math.exp(-3.1 * dt);
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * smoothing;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * smoothing;

      updateGeometry(reducedMotion ? 0 : t);

      camera.position.x = pointerCurrent.x * 1.85;
      camera.position.y = 7.2 + pointerCurrent.y * 0.9 - scrollProgress * 1.4;
      camera.lookAt(0, -1.2 - scrollProgress * 0.8, -2);

      ringGroup.rotation.y = (reducedMotion ? 0 : t * 0.08) + pointerCurrent.x * 0.18;
      ringGroup.rotation.x = pointerCurrent.y * 0.08;
      innerRing.rotation.z = reducedMotion ? 0.25 : 0.25 + t * 0.12;
      outerRing.rotation.z = reducedMotion ? 0 : -t * 0.06;

      renderer.render(scene, camera);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      pointerTarget.x = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(((event.clientY - rect.top) / rect.height - 0.5) * -2, -1, 1);
    };

    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    const onScroll = () => {
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1);
    };

    let raf = 0;
    let lastNow = performance.now();
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const animate = (now: number) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      renderFrame(now * 0.001, dt);
      raf = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const syncLoop = () => {
      if (reducedMotion) {
        stopLoop();
        renderFrame(0, 1 / 60);
        return;
      }
      if (isVisible && isTabVisible) {
        if (!raf) {
          lastNow = performance.now();
          raf = requestAnimationFrame(animate);
        }
      } else {
        stopLoop();
      }
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.01 },
    );
    visibilityObserver.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) onPointerLeave();
      syncLoop();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedQuery.addEventListener("change", onMotionChange);

    syncLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedQuery.removeEventListener("change", onMotionChange);
      planeGeo.dispose();
      wireframeMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="hero-canvas-wrap" ref={containerRef} aria-hidden="true">
      <canvas ref={canvasRef} className="hero-canvas" />
    </div>
  );
}
