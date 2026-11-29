"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LazyMatchaFluid } from "@/components/sections/LazyMatchaFluid";
import { media } from "@/data/media";
import { matchaProducts } from "@/data/products";
import { type Locale, text } from "@/data/locale";

const englishCopies = [
  "The clear Myvytamin classic: creamy, green, smooth and served over ice.",
  "Fruity, sweet and fresh â€“ strawberry, mango and matcha over ice.",
  "Earthy matcha, creamy ube and a color you will not forget.",
] as const;

const flavorImages = [
  media.posters.hero,
  media.posters.strawberryMatcha,
  media.posters.ube,
] as const;

export function MatchaProducts({ locale = "de" }: { locale?: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFlavor = matchaProducts[activeIndex];

  return (
    <section
      className={"section matcha-section flavor-" + activeFlavor.accent}
      id="matcha"
      data-flavor={activeFlavor.accent}
    >
      <LazyMatchaFluid flavor={activeFlavor.accent} />
      <div className="matcha-content">
        <SectionHeading
          eyebrow="FIND YOUR FLAVOR"
          title={text(locale, "Matcha, aber persÃ¶nlich.", "Matcha, made personal.")}
        >
          {text(locale, "Cremig, fruchtig oder ganz bewusst anders - such dir den Matcha-Moment aus, der zu dir passt.", "Creamy, fruity or beautifully different â€“ find the matcha momen¶»§q«^