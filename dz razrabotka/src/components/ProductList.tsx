import { ProductCard } from './ProductCard';
import styles from './ProductList.module.css';

import keks1 from '../assets/keks1.jpg'
import keks2 from '../assets/keks2.jpg'
import keks3 from '../assets/keks3.jpg'
import keks4 from '../assets/keks4.jpg'
import keks5 from '../assets/keks5.jpg'
import keks6 from '../assets/keks6.jpg'
import keks7 from '../assets/keks7.jpg'
import keks8 from '../assets/keks8.jpg'
import keks9 from '../assets/keks9.jpg'
const products = [
  {
    id: 1,
    name: 'Кремовый замок',
    desc: 'Нежный крем любого цвета на выбор, вафельная основа',
    price: 150,
    image: keks1,
  },
  {
    id: 2,
    name: 'Малиновый рай',
    desc: 'Воздушный крем, темная основа и ягода малины',
    price: 150,
    image: keks2,
  },
  {
    id: 3,
    name: 'Фейерверк',
    desc: 'Разноцветный крем на кексе, с бисквитной основой',
    price: 150,
    image: keks3,
  },
  {
    id: 4,
    name: 'Шоколадный мир',
    desc: 'Ореховая стружка, нежный крем и шоколадная основа',
    price: 150,
    image: keks4,
  },
  {
    id: 5,
    name: 'Слезы дракона',
    desc: 'Нежный крем любого цвета на выбор, вафельная основа',
    price: 150,
    image: keks5,
  },
  {
    id: 6,
    name: 'Летняя фантазия',
    desc: 'Украшения в форме сердец, для любимого человека',
    price: 150,
    image: keks6,
  },
  {
    id: 7,
    name: 'Мыс безумия',
    desc: 'Разноцветная основа, стружка и нежный крем',
    price: 150,
    image: keks7,
  },
  {
    id: 8,
    name: 'Облачная сказка',
    desc: 'Светлая основа, нежный крем со стружкой сверху',
    price: 150,
    image: keks8,
  },
  {
    id: 9,
    name: 'Темный рыцарь',
    desc: 'Тёмная основа, нежный крем и вкусные шарики',
    price: 150,
    image: keks9,
  },
];

export const ProductList = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>
        <h1>Для любимых событий и дорогих вам людей</h1>
      </div>

      <div className={styles.grid}>
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};