import styles from './Gallery.module.css';

<div className={styles.body2}>
  <div className={styles.сетка2}></div>
</div>
const images = [
  'photo.png',
  'photo-1.png',
  'photo-2.png',
  'photo-3.png',
  'photo-4.png',
  'photo-5.png',
  'photo-6.png',
  'photo-7.png',
  'photo-8.png',
];

export const Gallery = () => {
  return (
    <div className="body2">
      <div className="наз2">
        <h1>Сделали более 3.000 заказов за 2 года</h1>
      </div>

      <div className="подзаголовок">
        <h3>Посмотрите фото реальных заказов из нашего instagram</h3>
      </div>

      <div className="сетка2">
        {images.map((img, i) => (
          <div className="кеекс2" key={i}>
            <img src={`/assets/${img}`} />
          </div>
        ))}
      </div>
    </div>
  );
};