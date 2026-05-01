import { ProductCard } from "./ProductCard";
import styles from './ProductList.module.css';

<div className={styles.как}>
  <div className={styles.сетка}></div>
</div>
const products = [
  {
    id: 1,
    name: 'Кремовый замок',
    desc: 'Нежный крем любого цвета на выбор, вафельная основа',
    price: 150,
    image: '/assets/кекс1.png',
  },
  {
    id: 2,
    name: 'Малиновый рай',
    desc: 'Воздушный крем, темная основа и ягода малины',
    price: 150,
    image: '/assets/кекс2.png',
  },
  {
    id: 3,
    name: 'Фейерверк',
    desc: 'Разноцветный крем на кексе, с бисквитной основой',
    price: 150,
    image: '/assets/кекс3.png',
  },
  {
    id: 4,
    name: 'Шоколадный мир',
    desc: 'Ореховая стружка, нежный крем и шоколадная основа',
    price: 150,
    image: '/assets/кекс4.png',
  },
  {
    id: 5,
    name: 'Слезы дракона',
    desc: 'Нежный крем любого цвета на выбор, вафельная основа',
    price: 150,
    image: '/assets/кекс5.png',
  },
  {
    id: 6,
    name: 'Летняя фантазия',
    desc: 'Украшения в форме сердец, для любимого человека',
    price: 150,
    image: '/assets/кекс6.png',
  },
  {
    id: 7,
    name: 'Мыс безумия',
    desc: 'Разноцветная основа, стружка и нежный крем',
    price: 150,
    image: '/assets/кекс7.png',
  },
  {
    id: 8,
    name: 'Облачная сказка',
    desc: 'Светлая основа, нежный крем со стружкой сверху',
    price: 150,
    image: '/assets/кекс8.png',
  },
  {
    id: 9,
    name: 'Темный рыцарь',
    desc: 'Тёмная основа, нежный крем и вкусные шарики',
    price: 150,
    image: '/assets/кекс9.png',
  },
];

export const ProductList = () => {
  return (
    <div className="как">
      <div className="наз1">
        <h1>Для любимых событий и дорогих вам людей</h1>
      </div>

      <div className="сетка">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
};