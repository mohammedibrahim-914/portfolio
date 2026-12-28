"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type PortraitPhase = "idle" | "drawing" | "resolving" | "complete";

export function GenerativePortrait() {
  const frameRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<PortraitPhase>("idle");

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
    let meshStep = 8;
    let portraitCanvas: HTMLCanvasElement | null = null;
    let photoRows: number[] = [];
    let photoRowIndex = 0;
    let previousMeshRow: Float32Array | null = null;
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
      portraitCanvas = sampler;
      imagePixels = samplerContext.getImageData(0, 0, sampler.width, sampler.height);
      rowStep = Math.max(2, Math.round(height / 220));
      meshStep = Math.max(7, Math.round(width / 42));
      previousMeshRow = new Float32Array(Math.ceil(width / meshStep) + 1);
      previousMeshRow.fill(255);
      const rowCount = Math.ceil(height / rowStep);
      const center = Math.floor(rowCount / 2);
      photoRows = [center];
      for (let distance = 1; photoRows.length < rowCount; distance += 1) {
        if (center - distance >= 0) photoRows.push(center - distance);
        if (center + distance < rowCount) photoRows.push(center + distance);
      }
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
      context.fillStyle = "#0b0c0e";
      context.fillRect(0, 0, width, height);
    };

    const drawBiometricMesh = () => {
      if (!imagePixels || !previousMeshRow) return;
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
          context.strokeStyle = Math.round(y / rowStep) % 5 === 0 ? "#4d8eff" : "#c8cbd2";
          context.beginPath();
          context.moveTo(start, y + 0.5);
          context.lineTo(x, y + 0.5);
          context.stroke();
        }
      }

      context.beginPath();
      context.lineWidth = 0.45;
      for (let meshIndex = 0, meshX = 0; meshX < width; meshIndex += 1, meshX += meshStep) {
        const sampleX = Math.min(pixelWidth - 1, Math.floor(meshX));
        const offset = (pixelY * pixelWidth + sampleX) * 4;
        const luminance = pixels[offset] * 0.2126 + pixels[offset + 1] * 0.7152 + pixels[offset + 2] * 0.0722;
        if (luminance <= 232 && previousMeshRow[meshIndex] <= 232) {
          context.moveTo(meshX, y - rowStep / 2);
          context.lineTo(meshX, y + rowStep / 2);
        }
        if (luminance < 150 && meshIndex % 3 === 0 && Math.round(y / rowStep) % 4 === 0) {
          context.fillStyle = "rgba(77,142,255,.88)";
          context.fillRect(meshX - 0.7, y - 0.7, 1.4, 1.4);
        }
        previousMeshRow[meshIndex] = luminance;
      }
      context.globalAlpha = 0.5;
      context.strokeStyle = Math.round(y / rowStep) % 4 === 0 ? "#4d8eff" : "#c8cbd2";
      context.stroke();
      context.globalAlpha = 1;
      nextRow += rowStep;

      if (nextRow < height) frameId = requestAnimationFrame(drawBiometricMesh);
      else {
        resolveTimer = window.setTimeout(() => {
          setPhase("resolving");
          frameId = requestAnimationFrame(drawPhotoBands);
        }, 380);
      }
    };

    const drawPhotoBands = () => {
      if (!portraitCanvas) {
        setPhase("complete");
        return;
      }
      for (let band = 0; band < 3 && photoRowIndex < photoRows.length; band += 1) {
        const y = photoRows[photoRowIndex] * rowStep;
        const bandHeight = Math.min(rowStep, height - y);
        context.drawImage(portraitCanvas, 0, y, portraitCanvas.width, bandHeight, 0, y, width, bandHeight);
        photoRowIndex += 1;
      }
      if (photoRowIndex < photoRows.length) frameId = requestAnimationFrame(drawPhotoBands);
      else finishTimer = window.setTimeout(() => setPhase("complete"), 120);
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
      frameId = requestAnimationFrame(drawBiometricMesh);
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
      <span className="portrait-scan-overlay" aria-hidden="true" />
    </figure>
  );
}
