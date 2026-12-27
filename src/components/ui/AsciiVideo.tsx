"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const ASCII_RAMP = " .:-=+*#%@";

interface AsciiVideoProps {
  src: string;
  cols?: number;
  className?: string;
  ariaLabel?: string;
}

export default function AsciiVideo({
  src,
  cols = 76,
  className,
  ariaLabel = "Animated ASCII cheetah",
}: AsciiVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sampleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!video || !canvas || !ctx) return;

    const sampleCanvas =
      sampleCanvasRef.current ?? document.createElement("canvas");
    sampleCanvasRef.current = sampleCanvas;
    const sCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
    if (!sCtx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    let isDark = document.documentElement.classList.contains("dark");
    let disposed = false;

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const drawFrame = () => {
      if (disposed || !video.videoWidth || !video.videoHeight) return;

      const aspect = video.videoHeight / video.videoWidth;
      // Monospace glyphs are roughly twice as tall as they are wide
      const charAspect = 0.56;
      const rows = Math.max(12, Math.round(cols * aspect * charAspect));

      if (sampleCanvas.width !== cols || sampleCanvas.height !== rows) {
        sampleCanvas.width = cols;
        sampleCanvas.height = rows;
      }

      sCtx.drawImage(video, 0, 0, cols, rows);
      const imageData = sCtx.getImageData(0, 0, cols, rows).data;

      // Measure corner luminance to decide if background is light or dark
      const sampleAt = (x: number, y: number) => {
        const idx = (y * cols + x) * 4;
        return (
          0.299 * imageData[idx] +
          0.587 * imageData[idx + 1] +
          0.114 * imageData[idx + 2]
        );
      };
      const bgLum =
        (sampleAt(0, 0) +
          sampleAt(cols - 1, 0) +
          sampleAt(0, rows - 1) +
          sampleAt(cols - 1, rows - 1)) /
        4;
      const lightBg = bgLum > 128;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const cellW = rect.width / cols;
      const cellH = rect.height / rows;
      const fontSize = Math.max(5, Math.min(cellH * 1.18, cellW * 1.9));

      ctx.font = `600 ${fontSize.toFixed(1)}px var(--font-jetbrains-mono), "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const baseRgb = isDark ? "147, 197, 253" : "29, 78, 216";

      for (let y = 0; y < rows; y++) {
        const py = (y + 0.5) * cellH;
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const lum =
            0.299 * imageData[i] +
            0.587 * imageData[i + 1] +
            0.114 * imageData[i + 2];

          // Normalize so subject is always high intensity (1) and background is 0
          const rawIntensity = lightBg ? (255 - lum) / 255 : lum / 255;
          // Push contrast gently so the cheetah silhouette stays crisp
          const intensity = Math.max(0, Math.min(1, (rawIntensity - 0.14) / 0.72));
          if (intensity < 0.08) continue;

          const charIdx = Math.min(
            ASCII_RAMP.length - 1,
            Math.floor(intensity * ASCII_RAMP.length)
          );
          const ch = ASCII_RAMP[charIdx];
          if (ch === " ") continue;

          const alpha = (0.28 + intensity * 0.72).toFixed(2);
          ctx.fillStyle = `rgba(${baseRgb}, ${alpha})`;
          ctx.fillText(ch, (x + 0.5) * cellW, py);
        }
      }
    };

    const tick = () => {
      if (disposed) return;
      if (video.readyState >= 2) {
        drawFrame();
      }
      if (!reduceMotion) {
        raf = requestAnimationFrame(tick);
      }
    };

    const startPlayback = () => {
      if (!reduceMotion) {
        video.play().catch(() => {});
      }
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onLoadedData = () => {
      drawFrame();
      startPlayback();
    };

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("canplay", startPlayback);

    if (video.readyState >= 2) {
      onLoadedData();
    }

    const resizeObserver = new ResizeObserver(() => {
      drawFrame();
    });
    resizeObserver.observe(canvas);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("canplay", startPlayback);
    };
  }, [cols]);

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cn(
        "relative w-full overflow-hidden select-none",
        className
      )}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="sr-only"
      />
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{
          maskImage:
            "radial-gradient(ellipse 92% 90% at 50% 50%, #000 62%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 90% at 50% 50%, #000 62%, transparent 100%)",
        }}
      />
    </div>
  );
}
