import styles from './Header.module.css';



export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        
        
        <div className={styles.logo}>
          Сладкий сундук
        </div>

        
        <div className={styles.info}>
          
          <div className={styles.address}>
            <span className={styles.icon}>📍</span>
            <div>
              г. Санкт Петербург,

              ул. Куйбышева 31
            </div>
          </div>

          <div className={styles.phone}>
            <span className={styles.icon}>📞</span>
            <div>
              <strong>8 (812) 844-95-49</strong>
            <br />
            <span className={styles.time}>
              Ежедневно с 9:00 до 20:00
            </span>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
};