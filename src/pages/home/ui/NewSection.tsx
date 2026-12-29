import { Button } from "../../../shared/ui/Button";
import styles from "../HomePage.module.css";
import { newProducts } from "../model/newProducts";

export function NewSection() {
  return (
    <section className={styles.section} id="new" aria-labelledby="new-title">
      <h2 id="new-title" className={styles.title}>
        Нове на сайті
      </h2>
      <ul className={styles.newGrid}>
        {newProducts.map((product) => (
          <li
            key={product.id}
            className={`${styles.newCard} ${styles[product.theme]}`}
          >
            <img className={styles.newDrone} src={product.image} alt="" />
            <div className={styles.newFooter}>
              <div>
                <h3 className={styles.newName}>{product.name}</h3>
                <p className={styles.newSubtitle}>{product.subtitle}</p>
                <p className={styles.newPrice}>{product.priceFrom}</p>
              </div>
              <Button variant="outlineLight" arrow>
                Купити
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}