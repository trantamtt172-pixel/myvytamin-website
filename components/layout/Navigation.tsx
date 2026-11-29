"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/data/brand";
import { localePath, type Locale, text } from "@/data/locale";
import { Button } from "@/components/ui/Button";

export function Navigation({ locale = "de" }: { locale?: Locale }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const links = [
    ["Matcha", "/#matcha"],
    [text(locale, "Hausgemacht", "Homemade"), "/#homemade"],
    ["Cakes", "/#cakes"],
    [text(locale, "Favoriten", "Favorites"), "/favorites"],
    ["Pop-up", "/#popup"],
    ["Catering", "/#catering"],
  ] as const;

  function closeMenu() {
    setMobileOpen(false);
  }

  return (
    <header className="site-nav">
      <Link className="nav-logo" href={localePath(locale)} aria-label={text(locale, "Zur Myvytamin Startseite", "Go to the Myvytamin homepage")} onClick={closeMenu}>
        <span className="nav-logo-mark" aria-hidden="true">
          <Image src="/assets/images/original/myvytamin-logo-large.png" alt="" fill sizes="42px" priority />
        </span>
        {brand.name}
      </Link>
      <button
        className="nav-menu-toggle"
        type="button"
        aria-label={mobileOpen ? text(locale, "Menü schließen", "Close menu") : text(locale, "Menü öffnen", "Open menu")}
        aria-expanded={mobileOpen}
        aria-controls="primary-navigation"
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav id="primary-navigation" className={mobileOpen ? "nav-open" : ""} aria-label={text(locale, "Hauptnavigation", "Main navigation")}>
        {links.map(([label, href]) => (
          <a key={href} href={localePath(locale, href)} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <a className="mobile-nav-cta" href={localePath(locale, "/#anfrage")} onClick={closeMenu}>
          {text(locale, "Anfragen", "Enquire")}
        </a>
      </nav>
      <div className="nav-actions">
        <div className="language-switch" aria-label={text(locale, "Sprache auswählen", "Choose language")}>
          <Link className={locale === "de" ? "active" : ""} href="/" onClick={closeMenu}>DE</Link>
          <Link className={locale === "en" ? "active" : ""} href="/en" onClick={closeMenu}>EN</Link>
        </div>
        <Button href="/#anfrage" variant="primary">{text(locale, "Anfragen", "Enquire")}</Button>
      </div>
    </header>
  );
}

