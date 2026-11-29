"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { media } from "@/data/media";
import { matchaProducts } from "@/data/products";
import { type Locale, text } from "@/data/locale";

const englishCopies = [
  "The clear Myvytamin classic: creamy, green, smooth and served over ice.",
  "Fruity, sweet and fresh – strawberry, mango and matcha over ice.",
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
      <div className="matcha-content">
        <SectionHeading
          eyebrow="FIND YOUR FLAVOR"
          title={text(locale, "Matcha, aber persönlich.", "Matcha, made personal.")}
        >
          {text(locale, "Cremig, fruchtig oder ganz bewusst anders - such dir den Matcha-Moment aus, der zu dir passt.", "Creamy, fruity or beautifully different – find the matcha moment that feels like you.")}
        </SectionHeading>
        <div className="product-layout">
          <div className="signature-video" data-flavor={activeFlavor.accent}>
            <Image
              key={flavorImages[activeIndex]}
              src={flavorImages[activeIndex]}
              alt={text(locale, activeFlavor.name, activeFlavor.name)}
              fill
              sizes="(max-width: 900px) 90vw, 45vw"
            />
            <span className="flavor-image-label">{text(locale, activeFlavor.name, activeFlavor.name)}</span>
          </div>
          <div className="product-list" role="group" aria-label={text(locale, "Geschmacksrichtungen auswählen", "Choose a flavor")}>
            {matchaProducts.map((item, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={item.name}
                  type="button"
                  className={"product-card " + item.accent + (active ? " is-active" : "")}
                  aria-pressed={active}
                  onClick={() => {
                    setActiveIndex(index);
                    window.dispatchEvent(new CustomEvent("myvytamin:flavorchange", { detail: item.accent }));
                  }}
                >
                  <span>{item.taste}</span>
                  <h3>{item.name}</h3>
                  <p>{locale === "en" ? englishCopies[index] : item.copy}</p>
                  <span className="flavor-select-hint" aria-hidden="true">
                    {active ? text(locale, "Ausgewählt", "Selected") : text(locale, "Auswählen", "Explore")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

