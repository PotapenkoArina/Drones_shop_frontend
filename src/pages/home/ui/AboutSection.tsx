import { Button } from "../../../shared/ui/Button";
import styles from "../HomePage.module.css";

export function AboutSection() {
  return (
    <section
      className={`${styles.section} ${styles.about}`}
      id="about"
      aria-labelledby="about-title"
    >
      <h2 id="about-title" className={styles.title}>
        Про нас
      </h2>
      <p className={styles.aboutText}>
        Ми — команда, що об’єднує технології та надійність. Пропонуємо дрони й
        тепловізори, перевірені у найскладніших умовах. Обираємо тільки те, чому
        довіряємо самі.
      </p>
      <Button variant="outline" arrow>
        Читати більше
      </Button>
    </section>
  );
}