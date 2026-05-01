import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.links}>
          <a href="#">Согласие на обработку данных</a>
          <a href="#">Служба поддержки</a>
          <a href="#">Политика конфиденциальности</a>
        </div>

        <div className={styles.copy}>
          © nazvaniesaita.ru, 2024 | Название компании или ИП ОГРН 0000000000000
        </div>

      </div>
    </footer>
  );
};