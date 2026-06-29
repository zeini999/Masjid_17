import React from 'react';
import styles from './RightContent.module.css';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaUsers, FaQuoteLeft } from 'react-icons/fa';

function RightCard() {
  return (
    <div className={styles.containerRight}>
      <h2 className={styles.title}>Pelaksanaan Kegiatan</h2>

      <div className={styles.cardItem}>
        <FaMapMarkerAlt className={styles.icon} />
        <div>
          <strong>Tempat:</strong>
          <p>Halaman Masjid 17</p>
        </div>
      </div>

      <div className={styles.cardItem}>
        <FaCalendarAlt className={styles.icon} />
        <div>
          <strong>Jadwal:</strong>
          <p>Setiap Malam Ahad</p>
        </div>
      </div>

      <div className={styles.cardItem}>
        <FaClock className={styles.icon} />
        <div>
          <strong>Waktu:</strong>
          <p>19.30 – Selesai</p>
        </div>
      </div>

      <div className={styles.cardItem}>
        <FaUsers className={styles.icon} />
        <div>
          <strong>Peserta:</strong>
          <p>Jamaah umum, khususnya anak muda</p>
        </div>
      </div>

      <div className={styles.quote}>
        <FaQuoteLeft className={styles.quoteIcon} />
        <p>“Berkumpul dalam kebaikan, menguatkan hati, menumbuhkan cinta kepada masjid.”</p>
      </div>
    </div>
  );
}

export default RightCard;