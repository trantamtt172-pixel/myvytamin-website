"use client";

import { useEffect, useRef } from "react";
import fragment from "./matcha-fluid.wgsl";

export function AmbientMatchaFluid() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const browser = navigator as Navigator & {
      gpu?: unknown;
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };

    if (reducedMotion || !browser.gpu || browser.connection?.saveData || (browser.deviceMemory ?? 8) <= 2) return;

    let cancelled = false;
    let visible = false;
    let pageVisible = !document.hidden;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let pointerInfluence = 0;
    let disposeGpu: (() => void) | null = null;
    let activeGpu: { dispose: () => void } | null = null;
    let pauseLoop: (() => void) | null = null;
    let resumeLoop: (() => void) | null = null;

    const root = host.closest(".matcha-section") ?? host;
    const flavorContainer = host.closest(".matcha-fluid-backdrop");
    const getFlavorValue = () => {
      const flavor = flavorContainer?.getAttribute("data-flavor");
      return flavor === "berry" ? 1 : flavor === "ube" ? 2 : 0;
    };
    let flavorValue = getFlavorValue();
    const flavorObserver = new MutationObserver(() => {
      flavorValue = getFlavorValue();
    });
    if (flavorContainer) flavorObserver.observe(flavorContainer, { attributes: true, attributeFilter: ["data-flavor"] });

    function trackPointer(event: PointerEvent) {
      const bounds = root.getBoundingClientRect();
      const inside = event.clientX >= bounds.left && event.clientX <= bounds.right &&
        event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      if (!inside) {
        pointerInfluence = 0;
        return;
      }
      pointerX = (event.clientX - bounds.left) / Math.max(1, bounds.width);
      pointerY = (event.clientY - bounds.top) / Math.max(1, bounds.height);
      pointerInfluence = event.pointerType === "touch" ? 0.65 : 1;
    }

    function clearPointer() {
      pointerInfluence = 0;
    }

    function onPageVisibility() {
      pageVisible = !document.hidden;
      if (pageVisible && visible) resumeLoop?.();
      else pauseLoop?.();
    }

    window.addEventListener("pointermove", trackPointer, { passive: true });
    window.addEventListener("pointerup", clearPointer, { passive: true });
    document.addEventListener("visibilitychange", onPageVisibility);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (!disposeGpu) void createRenderer();
        else resumeLoop?.();
      } else {
        pauseLoop?.();
      }
    }, { threshold: 0.01 });

    observer.observe(root);

    async function createRenderer() {
      try {
        const activeHost = hostRef.current;
        if (!activeHost) return;
        const vgpu = await import("vgpu");
        const gpu = await vgpu.init();
        activeGpu = gpu;
        if (cancelled) {
          gpu.dispose();
          activeGpu = null;
          return;
        }

        const canvas = activeHost.querySelector("canvas");
        if (!canvas) {
          gpu.dispose();
          activeGpu = null;
          return;
        }
        const compact = window.matchMedia("(max-width: 600px)").matches ||
          window.devicePixelRatio > 2.5 ||
          (navigator.hardwareConcurrency || 8) <= 4 ||
          (browser.deviceMemory ?? 8) <= 4;
        const fps = compact ? 18 : 24;
        const output = vgpu.surface(gpu, canvas, { dpr: compact ? [1, 1.08] : [1, 1.3] });
        const shader = vgpu.effect(gpu, fragment, {
          set: { params: { time: 0, pointerX: 0.5, pointerY: 0.5, influence: 0, flavor: 0, padding0: 0, padding1: 0, padding2: 0 } },
        });
        const clock = vgpu.clock(gpu);
        type RenderFrame = Parameters<NonNullable<Parameters<typeof vgpu.frame>[1]>>[0];
        const paint = (frame: RenderFrame) => {
          shader.set({
            params: {
              time: clock.time,
              pointerX,
              pointerY,
              influence: pointerInfluence,
              flavor: flavorValue,
              padding0: 0,
              padding1: 0,
              padding2: 0,
            },
          });
          frame.pass(output, shader);
        };

        let loop: ReturnType<typeof vgpu.frameLoop> | null = null;
        pauseLoop = () => {
          loop?.stop();
          loop = null;
        };
        resumeLoop = () => {
          if (cancelled || !visible || !pageVisible || loop) return;
          loop = vgpu.frameLoop(gpu, paint, { fps });
        };

        vgpu.frame(gpu, paint);
        activeHost.dataset.ready = "true";
        disposeGpu = () => {
          pauseLoop?.();
          const currentGpu = activeGpu;
          activeGpu = null;
          currentGpu?.dispose();
        };
        void gpu.lost.then(() => {
          if (cancelled) return;
          pauseLoop?.();
          activeHost.dataset.ready = "false";
        });
        resumeLoop();
      } catch {
        pauseLoop?.();
        activeGpu?.dispose();
        activeGpu = null;
        if (hostRef.current) hostRef.current.dataset.ready = "false";
      }
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      flavorObserver.disconnect();
      window.removeEventListener("pointermove", trackPointer);
      window.removeEventListener("pointerup", clearPointer);
      document.removeEventListener("visibilitychange", onPageVisibility);
      disposeGpu?.();
    };
  }, []);

  return (
    <div className="matcha-fluid-gpu-layer" ref={hostRef}>
      <canvas className="matcha-fluid-canvas" aria-hidden="true" />
    </div>
  );
}

