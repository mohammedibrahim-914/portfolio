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
    scene.fog = new THREE.FogExp2(0x0e0f11, 0.042);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(10.5, 9.5, 13.5);
    camera.lookAt(0, -0.5, 0);

    // Studio hardware lighting
    scene.add(new THREE.AmbientLight(0xd4d6dc, 0.55));

    const keyLight = new THREE.DirectionalLight(0xf3f2ee, 1.9);
    keyLight.position.set(8, 16, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8a92a2, 0.9);
    rimLight.position.set(-14, 6, -10);
    scene.add(rimLight);

    // Signal vermilion light that tracks the cursor across the matrix
    const cursorLight = new THREE.PointLight(0xff4d1c, 22, 14, 1.7);
    cursorLight.position.set(0, 2.5, 0);
    scene.add(cursorLight);

    // Single-draw-call InstancedMesh: precision architectural micro-pillars
    const cols = 40;
    const rows = 40;
    const count = cols * rows;
    const spacing = 0.72;
    const pillarGeo = new THREE.BoxGeometry(0.18, 1, 0.18);
    pillarGeo.translate(0, 0.5, 0);

    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.38,
      metalness: 0.62,
    });

    const mesh = new THREE.InstancedMesh(pillarGeo, pillarMat, count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    const baseX = new Float32Array(count);
    const baseZ = new Float32Array(count);
    const distFromCenter = new Float32Array(count);
    const dummy = new THREE.Object3D();
    const baseColor = new THREE.Color(0x2a2d34);
    const peakColor = new THREE.Color(0xf3f2ee);
    const accentColor = new THREE.Color(0xff4d1c);
    const tempColor = new THREE.Color();

    let idx = 0;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const x = (c - (cols - 1) / 2) * spacing;
        const z = (r - (rows - 1) / 2) * spacing;
        baseX[idx] = x;
        baseZ[idx] = z;
        distFromCenter[idx] = Math.hypot(x, z);
        dummy.position.set(x, 0, z);
        dummy.scale.set(1, 0.25, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        mesh.setColorAt(idx, baseColor);
        idx += 1;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    scene.add(mesh);

    const pointerTarget = { x: 0.15, y: 0.1 };
    const pointerCurrent = { x: 0.15, y: 0.1 };
    const raycaster = new THREE.Raycaster();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const cursorWorld = new THREE.Vector3(1.5, 0, 0);
    const cursorWorldSmooth = new THREE.Vector3(1.5, 0, 0);
    const ndc = new THREE.Vector2();

    // Shockwave pulse triggered on click
    let pulseOriginX = 0;
    let pulseOriginZ = 0;
    let pulseAge = 99;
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

    const updateInstances = (t: number) => {
      for (let i = 0; i < count; i += 1) {
        const x = baseX[i];
        const z = baseZ[i];
        const radial = distFromCenter[i];

        // Circular vignette fade so matrix reads as a sculpted instrument
        const mask = Math.max(0, 1 - Math.pow(radial / 15.2, 2.2));
        if (mask < 0.02) {
          dummy.position.set(x, -1, z);
          dummy.scale.set(0.01, 0.01, 0.01);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
          continue;
        }

        const wave =
          Math.sin(radial * 0.55 - t * 1.15) * 0.55 +
          Math.cos(x * 0.34 + t * 0.55) * 0.32 +
          Math.sin(z * 0.32 - t * 0.45) * 0.28;

        const cdx = x - cursorWorldSmooth.x;
        const cdz = z - cursorWorldSmooth.z;
        const cursorDistSq = cdx * cdx + cdz * cdz;
        const cursorLift = Math.exp(-cursorDistSq * 0.09) * 2.25;

        // Expanding shockwave ring on click
        let pulseLift = 0;
        if (pulseAge < 3.2) {
          const pd = Math.hypot(x - pulseOriginX, z - pulseOriginZ);
          const ringRadius = pulseAge * 7.5;
          const ringWidth = Math.exp(-Math.pow(pd - ringRadius, 2) * 0.38);
          pulseLift = ringWidth * Math.exp(-pulseAge * 1.05) * 2.8;
        }

        const height = Math.max(0.12, (1.1 + wave + cursorLift + pulseLift) * mask);

        dummy.position.set(x, 0, z);
        dummy.scale.set(1, height, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);

        const energy = THREE.MathUtils.clamp((height - 0.5) / 2.2, 0, 1);
        const accentMix = THREE.MathUtils.clamp(cursorLift * 0.36 + pulseLift * 0.48, 0, 1);
        tempColor.copy(baseColor).lerp(peakColor, energy * 0.55).lerp(accentColor, accentMix);
        mesh.setColorAt(i, tempColor);
      }

      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    };

    const renderFrame = (t: number, dt: number) => {
      const smooth = 1 - Math.exp(-3.4 * dt);
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * smooth;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * smooth;
      cursorWorldSmooth.lerp(cursorWorld, 1 - Math.exp(-5.0 * dt));

      if (!reducedMotion && pulseAge < 4) {
        pulseAge += dt;
      }

      cursorLight.position.set(cursorWorldSmooth.x, 2.8, cursorWorldSmooth.z);

      updateInstances(reducedMotion ? 0.6 : t);

      camera.position.x = 10.5 + pointerCurrent.x * 2.2;
      camera.position.y = 9.5 + pointerCurrent.y * 1.3 - scrollProgress * 2.6;
      camera.position.z = 13.5 - scrollProgress * 2.4;
      camera.lookAt(0, -0.4 - scrollProgress * 0.8, 0);

      renderer.render(scene, camera);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = THREE.MathUtils.clamp(-(((event.clientY - rect.top) / rect.height) * 2 - 1), -1, 1);
      pointerTarget.x = nx;
      pointerTarget.y = ny;

      ndc.set(nx, ny);
      raycaster.setFromCamera(ndc, camera);
      raycaster.ray.intersectPlane(groundPlane, cursorWorld);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (event.clientY > rect.bottom) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      ndc.set(nx, ny);
      raycaster.setFromCamera(ndc, camera);
      const hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(groundPlane, hit)) {
        pulseOriginX = hit.x;
        pulseOriginZ = hit.z;
        pulseAge = 0;
      }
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
        renderFrame(0.6, 1 / 60);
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
      syncLoop();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedQuery.addEventListener("change", onMotionChange);

    syncLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedQuery.removeEventListener("change", onMotionChange);
      pillarGeo.dispose();
      pillarMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="hero-canvas-wrap" ref={containerRef} aria-hidden="true">
      <canvas ref={canvasRef} className="hero-canvas" />
    </div>
  );
}
