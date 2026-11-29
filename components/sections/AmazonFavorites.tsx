import Image from "next/image";
import { brand } from "@/data/brand";
import { affiliateProducts } from "@/data/products";
import { type Locale, text } from "@/data/locale";
import { FloatingMatchaParticles } from "@/components/ui/FloatingMatchaParticles";
import styles from "./AmazonFavorites.module.css";
import { NamiAffiliateCard } from "./NamiAffiliateCard";

export function AmazonFavorites({ locale = "de" }: { locale?: Locale }) {
  return (
    <section className={`section ${styles.section}`} id="favorites">
      <header className={styles.hero}>
        <FloatingMatchaParticles />
        <div className={styles.brandMark} aria-hidden="true">
          <Image src="/assets/images/original/myvytamin-logo-large.png" alt="" fill sizes="72px" priority />
        </div>
        <div className={styles.heroCopy}>
          <p>SHOP MY SETUP</p>
          <h1>{locale === "en" ? <>My favorite things<br />for home.</> : <>Meine Lieblings-<br />sachen fÃ¼r zuhause.</>}</h1>
          <span>{text(locale, "FÃ¼r Matcha-Momente, Iced Drinks und eine schÃ¶ne Kitchen-Corner.", "For matcha moments, iced drinks and a beautiful kitchen corner.")}</span>
        </div>
        <a className={styles.tiktok} href={brand.tiktokUrl} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">â™ª</span> {text(locale, "Folge", "Follow")} {brand.tiktok}
        </a>
      </header>

      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>MYVYTAMIN ¶»§q«^