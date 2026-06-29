import styles from "./VidioProfile.module.css";

export default function VideoProfile() {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        
        <iframe
          className={styles.frame}
          src="https://www.youtube.com/embed/v1CFyepI2RA"
          title="Video Profil"
          allowFullScreen
        ></iframe>

        <div className={styles.overlay}>
          <h2 className={styles.title}>
            ANAK MUDA DAN MASJID
          </h2>
        </div>

      </div>
    </div>
  );
}