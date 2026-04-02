import styles from '@/styles/Components/Auth/Login.module.scss';
const LeftSection = () => {
  return (
    <div className={styles.login_left_bk}>
      <div className={styles.login_left_container}>
        <img
          loading="lazy"
          className={styles.loginLogo}
          src="/assets/img/logo.webp"
          alt="Best Website for Adult in India"
        />
      </div>
    </div>
  );
};
export default LeftSection;
