"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function GenerativePortrait() {
  const frameRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendering, setRendering] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!frame || !canvas || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const source = new window.Image();
    source.decoding = "async";
    source.src = "/mohammed-ibrahim.jpg";
    let started = false;
    let frameId = 0;
    let lastProgressUpdate = 0;
    let finishedTimer = 0;
    let startTime = 0;
    let width = 0;
    let height = 0;
    let ratio = 1;

    const resizeCanvas = () => {
      const bounds = frame.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      ratio = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (now: number) => {
      const duration = 3000;
      const amount = clamp((now - startTime) / duration);
      const strands = 164;
      const strandHeight = height / strands;
      const scale = Math.max(width / source.naturalWidth, height / source.naturalHeight);
      const sourceWidth = width / scale;
      const sourceHeight = height / scale;
      const sourceLeft = (source.naturalWidth - sourceWidth) / 2;

      context.clearRect(0, 0, width, height);
      context.fillStyle = "#0a1726";
      context.fillRect(0, 0, width, height);

      for (let index = 0; index < strands; index += 1) {
        const beginsAt = (index / strands) * 0.68;
        const strandProgress = clamp((amount - beginsAt) / 0.32);
        if (strandProgress <= 0) continue;

        const y = index * strandHeight;
        const visibleWidth = width * strandProgress;
        const reversed = index % 2 === 1;
        const imageWidth = sourceWidth * strandProgress;
        const sourceX = reversed ? sourceLeft + sourceWidth - imageWidth : sourceLeft;
        const destinationX = reversed ? width - visibleWidth : 0;
        const imageY = (index / strands) * sourceHeight;
        context.drawImage(source, sourceX, imageY, imageWidth, sourceHeight / strands + 1, destinationX, y, visibleWidth, strandHeight + 1);

        if (strandProgress < 1) {
          const cursorX = reversed ? destinationX : visibleWidth;
          const glow = context.createLinearGradient(cursorX - 28, y, cursorX + 3, y);
          glow.addColorStop(0, "rgba(214,83,75,0)");
          glow.addColorStop(0.68, "rgba(214,83,75,.62)");
          glow.addColorStop(1, "rgba(244,211,135,.96)");
          context.beginPath();
          context.moveTo(cursorX - 28, y + strandHeight / 2);
          context.lineTo(cursorX + 2, y + strandHeight / 2);
          context.strokeStyle = glow;
          context.lineWidth = 1.4;
          context.shadowColor = "rgba(239,90,84,.75)";
          context.shadowBlur = 9;
          context.stroke();
          context.shadowBlur = 0;
        }
      }

      if (amount < 1) frameId = requestAnimationFrame(draw);
      else {
        setProgress(100);
        finishedTimer = window.setTimeout(() => setRendering(false), 180);
      }

      if (now - lastProgressUpdate > 70) {
        lastProgressUpdate = now;
        setProgress(Math.min(99, Math.floor(amount * 100)));
      }
    };

    const begin = () => {
      if (started) return;
      started = true;
      setRendering(true);
      resizeCanvas();
      startTime = performance.now();
      frameId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        if (source.complete && source.naturalWidth) begin();
        else {
          source.onload = begin;
          source.onerror = () => observer.disconnect();
        }
      }
    }, { threshold: 0.18 });
    observer.observe(frame);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.clearTimeout(finishedTimer);
      source.onload = null;
      source.onerror = null;
    };
  }, []);

  return (
    <figure ref={frameRef} className={`about-portrait portrait-generator ${rendering ? "is-rendering" : ""}`}>
      <Image src="/mohammed-ibrahim.jpg" alt="Portrait photograph of Mohammed Ibrahim" fill priority sizes="(max-width: 700px) 82vw, 360px" />
      <canvas className="portrait-generation-canvas" ref={canvasRef} aria-hidden="true" />
      <figcaption className="portrait-render-status" aria-live="polite" aria-atomic="true">
        <span className="render-status-light" />
        <span>PORTRAIT RENDER</span>
        <b>{String(progress).padStart(2, "0")}%</b>
      </figcaption>
    </figure>
  );
}
