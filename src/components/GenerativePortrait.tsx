"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type PortraitPhase = "idle" | "drawing" | "resolving" | "complete";

export function GenerativePortrait() {
  const frameRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<PortraitPhase>("idle");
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
    let resolveTimer = 0;
    let finishTimer = 0;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let nextRow = 0;
    let rowStep = 2;
    let imagePixels: ImageData | null = null;

    const preparePortrait = () => {
      const sourceWidth = source.naturalWidth;
      const sourceHeight = source.naturalHeight;
      const scale = Math.max(width / sourceWidth, height / sourceHeight);
      const cropWidth = width / scale;
      const cropHeight = height / scale;
      const cropLeft = (sourceWidth - cropWidth) / 2;
      const cropTop = 0;
      const sampler = document.createElement("canvas");
      sampler.width = Math.max(1, Math.ceil(width));
      sampler.height = Math.max(1, Math.ceil(height));
      const samplerContext = sampler.getContext("2d", { willReadFrequently: true });
      if (!samplerContext) return false;
      samplerContext.drawImage(source, cropLeft, cropTop, cropWidth, cropHeight, 0, 0, sampler.width, sampler.height);
      imagePixels = samplerContext.getImageData(0, 0, sampler.width, sampler.height);
      rowStep = Math.max(2, Math.round(height / 220));
      return true;
    };

    const sizeCanvas = () => {
      const bounds = frame.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      ratio = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.fillStyle = "#0a1726";
      context.fillRect(0, 0, width, height);
    };

    const drawGoldStrands = () => {
      if (!imagePixels) return;
      const pixels = imagePixels.data;
      const pixelWidth = imagePixels.width;
      const y = nextRow;
      const pixelY = Math.min(imagePixels.height - 1, Math.floor(y));
      let x = 0;

      context.lineWidth = 0.7;
      context.lineCap = "round";
      while (x < width) {
        const sampleX = Math.min(pixelWidth - 1, Math.floor(x));
        const offset = (pixelY * pixelWidth + sampleX) * 4;
        const luminance = pixels[offset] * 0.2126 + pixels[offset + 1] * 0.7152 + pixels[offset + 2] * 0.0722;
        if (luminance > 232) {
          x += 1.5;
          continue;
        }

        const start = x;
        let brightnessTotal = 0;
        let samples = 0;
        while (x < width) {
          const currentX = Math.min(pixelWidth - 1, Math.floor(x));
          const currentOffset = (pixelY * pixelWidth + currentX) * 4;
          const currentLuminance = pixels[currentOffset] * 0.2126 + pixels[currentOffset + 1] * 0.7152 + pixels[currentOffset + 2] * 0.0722;
          if (currentLuminance > 232) break;
          brightnessTotal += currentLuminance;
          samples += 1;
          x += 1.5;
        }

        if (x - start > 1) {
          const averageLight = brightnessTotal / Math.max(1, samples);
          context.globalAlpha = 0.45 + (1 - averageLight / 232) * 0.5;
          context.strokeStyle = "#e8c66a";
          context.beginPath();
          context.moveTo(start, y + 0.5);
          context.lineTo(x, y + 0.5);
          context.stroke();
        }
      }
      context.globalAlpha = 1;
      nextRow += rowStep;
      setProgress(Math.min(99, Math.round((nextRow / height) * 100)));

      if (nextRow < height) frameId = requestAnimationFrame(drawGoldStrands);
      else {
        setProgress(100);
        resolveTimer = window.setTimeout(() => {
          setPhase("resolving");
          finishTimer = window.setTimeout(() => setPhase("complete"), 850);
        }, 380);
      }
    };

    const begin = () => {
      if (started) return;
      started = true;
      sizeCanvas();
      if (!preparePortrait()) {
        setPhase("complete");
        return;
      }
      setPhase("drawing");
      frameId = requestAnimationFrame(drawGoldStrands);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (source.complete && source.naturalWidth) begin();
      else {
        source.onload = begin;
        source.onerror = () => setPhase("complete");
      }
    }, { threshold: 0.18 });
    observer.observe(frame);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.clearTimeout(resolveTimer);
      window.clearTimeout(finishTimer);
      source.onload = null;
      source.onerror = null;
    };
  }, []);

  return (
    <figure ref={frameRef} className={`about-portrait portrait-generator phase-${phase}`}>
      <Image src="/mohammed-ibrahim.jpg" alt="Portrait photograph of Mohammed Ibrahim" fill priority sizes="(max-width: 700px) 82vw, 360px" />
      <canvas className="portrait-generation-canvas" ref={canvasRef} aria-hidden="true" />
      <figcaption className="portrait-render-status" aria-live="polite" aria-atomic="true">
        <span className="render-status-light" />
        <span>{phase === "resolving" ? "RESOLVING PORTRAIT" : "SKETCHING IN GOLD"}</span>
        <b>{String(progress).padStart(2, "0")}%</b>
      </figcaption>
    </figure>
  );
}
