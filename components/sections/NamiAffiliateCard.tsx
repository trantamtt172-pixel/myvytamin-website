"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { type Locale, text } from "@/data/locale";
import styles from "./AmazonFavorites.module.css";

const CODE = "SILVIA15";

type NamiProduct = {
  name: string;
  copy: string;
  image: string;
  imageAlt: string;
  href: string;
};

export function NamiAffiliateCard({
  item,
  locale,
  name,
  description,
}: {
  item: NamiProduct;
  locale: Locale;
  name: string;
  description: string;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  function updatePointer(event: ReactPointerEvent<HTMLElement>) {
    const card = cardRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    card.style.setProperty("--foil-x", (x * 100) + "%");
    card.style.setProperty("--foil-y", (y * 100) + "%");
    if (event.pointerType === "mouse") {
      card.style.transform = "perspective(1100px) rotateX(" + ((0.5 - y) * 1.8) + "deg) rotateY(" + ((x - 0.5) * 1.8) + "deg) translateY(-3px)";
    }
  }

  function resetPointer() {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "";
    card.style.setProperty("--foil-x", "50%");
    card.style.setP¶»§q«^