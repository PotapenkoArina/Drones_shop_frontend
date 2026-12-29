import type { Product } from "../model/types";
import styles from "./ProductCard.module.css";

const formatPrice = (value: number) =>
  `${new Intl.NumberFormat("uk-UA").format(value)} ₴`;

export function ProductCard({ product }: { product: Product }) {
  const { name, image, price, oldPrice } = product;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img className={styles.image} src={image} alt={name} loading="lazy" />
      </div>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.prices}>
        {oldPrice !== undefined && (
          <s className={styles.oldPrice}>{formatPrice(oldPrice)}</s>
        )}
        <span className={oldPrice !== undefined ? styles.sale : styles.price}>
          {formatPrice(price)}
        </span>
      </p>
    </article>
  );
}