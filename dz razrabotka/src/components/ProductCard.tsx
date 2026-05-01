import { useState } from 'react';
import styles from './ProductCard.module.css';

type Props = {
  name: string;
  desc: string;
  price: number;
  image: string;
};

export const ProductCard = ({ name, desc, price, image }: Props) => {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.card}>
      <img src={image} alt={name} />

      <div className={styles.content}>
        <h3>{name}</h3>
        <p>{desc}</p>
        <h3>{price} ₽/шт</h3>

        {count === 0 ? (
          <button
            className={styles.button}
            onClick={() => setCount(1)}
          >
            Заказать
          </button>
        ) : (
          <>
            <div className={styles.counter}>
              <button
                className={styles.counterBtn}
                onClick={() => setCount(Math.max(0, count - 1))}
              >
                −
              </button>

              <span className={styles.counterValue}>{count}</span>

              <button
                className={styles.counterBtn}
                onClick={() => setCount(count + 1)}
              >
                +
              </button>
            </div>

            <p className={styles.total}>
              Итого: {count * price} ₽
            </p>
          </>
        )}
      </div>
    </div>
  );
};