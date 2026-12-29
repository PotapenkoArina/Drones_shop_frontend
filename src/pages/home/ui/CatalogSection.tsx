import { catalogProducts } from "../../../entities/product/model/mockProducts";
import { ProductCard } from "../../../entities/product/ui/ProductCard";
import { Button } from "../../../shared/ui/Button";
import styles from "../HomePage.module.css";

export function CatalogSection() {
  return (
    <section
      className={styles.section}
      id="catalog"
      aria-labelledby="catalog-title"
    >
      <h2 id="catalog-title" className={styles.title}>
        Каталог
      </h2>
      <ul className={styles.catalogGrid}>
        {catalogProducts.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <div className={styles.action}>
        <Button arrow>Дивитись всі</Button>
      </div>
    </section>
  );
}