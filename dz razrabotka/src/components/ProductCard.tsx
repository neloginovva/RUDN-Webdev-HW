import { useState } from 'react';
import styles from './ProductCard.module.css';

<div className={styles.торт}>
  <div className={styles.описание}>
    <button className={styles.кнопка}>Заказать</button>
  </div>
</div>

type Props = {
  name: string;
  desc: string;
  price: number;
  image: string;
};

export const ProductCard = ({ name, desc, price, image }: Props) => {
  const [count, setCount] = useState(0);

  return (
    <div className="торт">
      <img src={image} />

      <div className="описание">
        <h3>{name}</h3>
        <p>{desc}</p>
        <h3>{price} ₽/шт</h3>

        {count === 0 ? (
          <button className="кнопка" onClick={() => setCount(1)}>
            Заказать
          </button>
        ) : (
          <>
            <button onClick={() => setCount(count - 1)}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
            <p>Итого: {count * price} ₽</p>
          </>
        )}
      </div>
    </div>
  );
};