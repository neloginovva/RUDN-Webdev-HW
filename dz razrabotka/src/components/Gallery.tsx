import styles from './Gallery.module.css';

import photo from '../assets/photo.jpg';
import photo1 from '../assets/photo1.jpg';
import photo2 from '../assets/photo2.jpg';
import photo3 from '../assets/photo3.jpg';
import photo4 from '../assets/photo4.jpg';
import photo5 from '../assets/photo5.jpg';
import photo6 from '../assets/photo6.jpg';
import photo7 from '../assets/photo7.jpg';
import photo8 from '../assets/photo8.jpg';
const images = [photo, photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8];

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
            <img src={img}/>
          </div>
        ))}
      </div>
    </div>
  );
};