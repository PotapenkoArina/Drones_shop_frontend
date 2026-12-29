import { ButtonLink } from "../../../shared/ui/Button";
import styles from "./HeroContent.module.css";

// Вміст великого хедера (variant="hero") на головній сторінці
export function HeroContent() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <h1 id="hero-title" className={styles.title}>
        <span>Технології</span>
        <span>які змінюють реальність</span>
      </h1>

      <img
        className={styles.drone}
        src="/images/hero-drone.svg"
        alt="Квадрокоптер"
      />

      <div className={styles.side}>
        <p className={styles.text}>
          Передові технології в одному місці. Обирай найкраще для найважливішого.
        </p>
        <ButtonLink href="#catalog">До каталогу</ButtonLink>
      </div>
    </section>
  );
}