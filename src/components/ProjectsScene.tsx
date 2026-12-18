"use client";

import { useEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";

function makeProjectObject(index: number) {
  const group = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xf0c35f, emissive: 0x704112, emissiveIntensity: 0.28, metalness: 0.22, roughness: 0.34, transparent: true, opacity: 0.9 });
  const red = new THREE.MeshStandardMaterial({ color: 0xf05a54, emissive: 0x641319, emissiveIntensity: 0.32, metalness: 0.18, roughness: 0.36, transparent: true, opacity: 0.9 });
  const blue = new THREE.MeshStandardMaterial({ color: 0x83a9d4, emissive: 0x152d4a, emissiveIntensity: 0.2, metalness: 0.24, roughness: 0.36, transparent: true, opacity: 0.86 });

  if (index === 0) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.09, 10, 42), gold);
    ring.rotation.x = Math.PI * 0.34;
    group.add(ring);
    const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), red);
    leaf.position.z = 0.08;
    group.add(leaf);
  } else if (index === 1) {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 40), gold);
    coin.rotation.x = Math.PI / 2;
    group.add(coin);
    const face = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 8, 36), red);
    face.position.z = 0.09;
    group.add(face);
  } else if (index === 2) {
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), red);
    group.add(core);
    const orbitA = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.022, 6, 48), blue);
    orbitA.rotation.x = Math.PI * 0.45;
    group.add(orbitA);
    const orbitB = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.022, 6, 48), gold);
    orbitB.rotation.y = Math.PI * 0.45;
    group.add(orbitB);
  } else {
    const points = [[-0.36, 0.32], [0.36, 0.32], [-0.36, -0.32], [0.36, -0.32]] as const;
    const linePoints = points.map(([x, y]) => new THREE.Vector3(x, y, 0));
    const lineGeometry = new THREE.BufferGeometry().setFromPoints([linePoints[0], linePoints[1], linePoints[3], linePoints[2], linePoints[0]]);
    group.add(new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color: 0xe4bd69, transparent: true, opacity: 0.62 })));
    points.forEach(([x, y], pointIndex) => {
      const node = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.25, 0.25), pointIndex === 2 ? red : blue);
      node.position.set(x, y, 0.06);
      node.rotation.z = Math.PI / 4;
      group.add(node);
    });
  }

  group.scale.setScalar(36);
  return group;
}

export function ProjectsScene({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      canvas.hidden = true;
      return;
    }

    const scene = new THREE.Scene();
    const width = Math.max(stage.clientWidth, 1);
    const height = Math.max(stage.clientHeight, 1);
    const camera = new THREE.OrthographicCamera(0, width, height, 0, 0.1, 320);
    camera.position.z = 160;
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 2.2));
    const light = new THREE.PointLight(0xf5d58b, 65, 280);
    light.position.set(width * 0.8, height * 0.25, 90);
    scene.add(light);

    const groups = Array.from({ length: 4 }, (_, index) => {
      const group = makeProjectObject(index);
      scene.add(group);
      return group;
    });
    const baseY: number[] = [];
    const resize = () => {
      const nextWidth = Math.max(stage.clientWidth, 1);
      const nextHeight = Math.max(stage.clientHeight, 1);
      camera.left = 0;
      camera.right = nextWidth;
      camera.top = nextHeight;
      camera.bottom = 0;
      camera.position.set(0, 0, 160);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      renderer.setSize(nextWidth, nextHeight, false);
      light.position.set(nextWidth * 0.8, nextHeight * 0.25, 90);
      const stageRect = stage.getBoundingClientRect();
      stage.querySelectorAll<HTMLElement>(".project-visual").forEach((visual, index) => {
        if (index >= groups.length) return;
        const rect = visual.getBoundingClientRect();
        groups[index].position.set(rect.left - stageRect.left + rect.width * 0.76, nextHeight - (rect.top - stageRect.top + rect.height * 0.42), 2);
        baseY[index] = groups[index].position.y;
      });
      renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    stage.querySelectorAll(".project-visual").forEach((visual) => observer.observe(visual));
    window.addEventListener("resize", resize, { passive: true });
    resize();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    if (!reducedMotion) {
      const animate = (now: number) => {
        const time = now * 0.00035;
        groups.forEach((group, index) => {
          group.rotation.y = time * (index % 2 ? -1 : 1) + index * 0.7;
          group.rotation.x = Math.sin(time + index * 1.8) * 0.22;
          group.position.y = baseY[index] + Math.sin(time * 2 + index) * 5;
        });
        renderer.render(scene, camera);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      groups.forEach((group) => group.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      }));
      renderer.dispose();
    };
  }, []);

  return <div className="project-stage" ref={stageRef}><canvas ref={canvasRef} className="project-scene-layer" aria-hidden="true" />{children}</div>;
}
