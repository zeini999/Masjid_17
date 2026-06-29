import React from 'react';
import styles from './LeftContent.module.css';
import img1 from '../../../assets/masjid17-4.jpg';
import img2 from '../../../assets/masjid17-1.jpg';
import img3 from '../../../assets/masjid17-7.png';

function LeftContent() {
  return (
    <div className={styles.containerLeft}>
      <div className={styles.gallery}>
        <img src={img1} alt="Kegiatan 1" className={styles.mainImage} />
        <div className={styles.smallImages}>
          <img src={img2} alt="Kegiatan 2" className={styles.smallImage} />
          <img src={img3} alt="Kegiatan 3" className={styles.smallImage} />
        </div>
      </div>

      <div className={styles.description}>
        <h2 className={styles.title}>Detail Kegiatan</h2>
        <p>
          Masjid 17 menggelar kegiatan “Masjid Peduli Lingkungan” setiap hari Rabu, yang dimulai dengan kajian islami mulai pukul 13.30 hingga waktu Ashar. Kajian ini bertujuan untuk memberikan bekal spiritual kepada jamaah dengan tausiyah yang ringan namun penuh hikmah, sehingga dapat memperdalam pemahaman agama dan memperkuat ketakwaan.
        </p>
        <p>
          Setelah kajian, kegiatan dilanjutkan dengan pembagian 60 paket beras kepada masyarakat yang kurang mampu, baik warga sekitar maupun jamaah yang membutuhkan. Kegiatan ini merupakan bagian dari upaya Masjid 17 untuk peduli terhadap kondisi lingkungan sosial di sekitarnya.
        </p>
        <p>
          Tujuan utama dari kegiatan ini adalah untuk memberikan pembinaan lingkungan kepada masyarakat yang kurang mampu melalui bantuan langsung, sekaligus menyediakan kajian sebagai bekal spiritual yang dapat memperkuat iman dan meningkatkan kualitas hidup mereka. Dengan menggabungkan ilmu dan amal, Masjid 17 berusaha menciptakan lingkungan yang saling mendukung, mempererat ukhuwah, dan memberikan manfaat bagi jamaah serta masyarakat sekitar. Melalui kegiatan ini, diharapkan keberkahan ilmu dan sedekah dapat mengalir bersama, menciptakan suasana yang penuh kebersamaan dan kepedulian sosial.
        </p>
      </div>
    </div>
  );
}

export default LeftContent;