import styles from './Gallery.module.css';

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
    <div className={styles.body2}>
      <div className={styles.naz2}>
        <h1>Сделали более 3.000 заказов за 2 года</h1>
      </div>

      <div className={styles.podzagolovok}>
        <h3>Посмотрите фото реальных заказов из нашего instagram</h3>
      </div>

      <div className={styles.setka2}>
        {images.map((img, i) => (
          <div key={i}>
            <img src={`/assets/${img}`} />
          </div>
        ))}
      </div>
    </div>
  );
};