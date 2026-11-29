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
    card.style.setProperty("--foil-y", "50%");
  }

  async function copyCode() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CODE);
      } else {
        const input = document.createElement("textarea");
        input.value = CODE;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const success = document.execCommand("copy");
        input.remove();
        if (!success) throw new Error("Clipboard copy failed");
      }
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("failed");
      window.setTimeout(() => setCopyState("idle"), 2400);
    }
  }

  const copyLabel = copyState === "copied"
    ? text(locale, "Kopiert!", "Copied!")
    : copyState === "failed"
      ? text(locale, "Bitte manuell kopieren", "Please copy manually")
      : text(locale, "Code kopieren", "Copy code");

  return (
    <article
      ref={cardRef}
      className={styles.card + " " + styles.featured}
      data-premium="nami"
      onPointerMove={updatePointer}
      onPointerLeave={resetPointer}
      onPointerDown={updatePointer}
    >
      <div className={styles.image}>
        <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 720px) 100vw, 480px" />
      </div>
      <div className={styles.copy}>
        <span>{text(locale, "EXKLUSIVER VORTEIL", "EXCLUSIVE PERK")}</span>
        <h3>{name}</h3>
        <p>{description}</p>
        <div
          className={styles.discountCode}
          aria-label={text(locale, "Rabattcode SILVIA15 für 15 Prozent auf die erste Bestellung", "Discount code SILVIA15 for 15 percent off your first order")}
        >
          <span>{text(locale, "DEIN CODE", "YOUR CODE")}</span>
          <strong>{CODE}</strong>
          <em>{text(locale, "15 % auf die erste Bestellung", "15% off your first order")}</em>
          <button
            className={styles.discountCopy}
            type="button"
            onClick={copyCode}
            aria-label={copyLabel}
            aria-live="polite"
          >
            {copyLabel}
          </button>
        </div>
        <a className={styles.link} href={item.href} target="_blank" rel="sponsored noopener noreferrer">
          {text(locale, "Ansehen", "View")} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

