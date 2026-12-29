import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer} id="contacts">
      <img className={styles.logo} src="/DRONES.svg" alt="Drones" />

      <nav className={styles.nav} aria-label="Меню у футері">
        <a href="#catalog" className={styles.link}>
          Каталог
        </a>
        <a href="#about" className={styles.link}>
          Про нас
        </a>
        <a href="#contacts" className={styles.link}>
          Контакти
        </a>
        <span className={styles.link}>Кошик</span>
        <span className={styles.link}>Кабінет</span>
      </nav>

      <p className={styles.copy}>
        © {new Date().getFullYear()} Drones. Всі права захищені.
      </p>
    </footer>
  );
}