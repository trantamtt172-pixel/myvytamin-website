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
    if (flavorContainer) flavorObserver.observe(flavorContainer, ¶»§q«^