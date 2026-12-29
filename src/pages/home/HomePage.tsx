import styles from "./HomePage.module.css";
import { AboutSection } from "./ui/AboutSection";
import { CatalogSection } from "./ui/CatalogSection";
import { NewSection } from "./ui/NewSection";
import { StatsSection } from "./ui/StatsSection";

export function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.body}>
        <AboutSection />
        <NewSection />
        <CatalogSection />
      </div>
      <StatsSection />
    </div>
  );
}