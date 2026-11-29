"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const AmbientMatchaFluid = dynamic(
  () => import("./AmbientMatchaFluid").then((module) => module.AmbientMatchaFluid),
  { ssr: false },
);

export function LazyMatchaFluid({ flavor }: { flavor: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [activeFlavor, setActiveFlavor] = useState(flavor);

  useEffect(() => {
    const onFlavorChange = (event: Event) => {
      const nextFlavor = (event as CustomEvent<string>).detail;
      if (nextFlavor) setActiveFlavor(nextFlavor);
    };
    window.addEventListener("myvytamin:flavorchange", onFlavorChange);
    return () => window.removeEventListener("myvytamin:flavorchange", onFlavorChange);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoad(true);
        observer.disconnect();
      }
    }, { rootMargin: "140px 0px", threshold: 0.01 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="matcha-fluid-backdrop" data-flavor={activeFlavor} aria-hidden="true" ref={ref}>
      <div className="matcha-fluid-fallback" />
      {shouldLoad ? <AmbientMatchaFluid /> : null}
    </div>
  );
}

