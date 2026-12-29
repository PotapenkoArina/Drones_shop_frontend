import styles from "../HomePage.module.css";

const stats = [
  { value: "1K+", label: "Успішних відправок" },
  { value: "1.5K+", label: "Задоволених клієнтів" },
  { value: "24/7", label: "Підтримка клієнтів" },
];

export function StatsSection() {
  return (
    <section className={styles.stats} aria-label="Статистика">
      <ul className={styles.statsList}>
        {stats.map((item) => (
          <li key={item.label} className={styles.statsItem}>
            <strong className={styles.statsValue}>{item.value}</strong>
            <span className={styles.statsLabel}>{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}