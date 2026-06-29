import React from 'react';
import styles from './KontakMarbot.module.css';

import marbotImg from '../../assets/umar.png';

function KontakMarbot() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.label}>Kontak Marbot</span>
          <h2 className={styles.title}>
            Hubungi Tim
            <br /> Marbot Masjid 17
          </h2>
          <p className={styles.desc}>
            Butuh informasi layanan masjid, jadwal kegiatan, pendaftaran, atau
            bantuan layanan? Tim Marbot Masjid 17 siap membantu Anda.
            <br />
            <br />
            Hubungi kami melalui WhatsApp atau email—respon akan diprioritaskan
            pada jam layanan.
          </p>


          <div className={styles.card}>
            <div className={styles.cardRow}>
              <span className={styles.cardIcon}>📞</span>
              <div>
                <div className={styles.cardLabel}>Telepon/WhatsApp</div>
                <div className={styles.cardValue}>
                  <a href="tel:+628123456789" className={styles.link}>
                    +62 812-3456-789
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.cardRow}>
              <span className={styles.cardIcon}>✉️</span>
              <div>
                <div className={styles.cardLabel}>Email</div>
                <div className={styles.cardValue}>
                  <a href="mailto:marbot@masjid17purwokerto.com" className={styles.link}>
                    marbot@masjid17purwokerto.com
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.cardRow}>
              <span className={styles.cardIcon}>📍</span>
              <div>
                <div className={styles.cardLabel}>Alamat</div>
                <div className={styles.cardValue}>Jl. Dr. Angka No. 1, Karangjengkol</div>
                <div className={styles.cardValue}>Sokanegara, Purwokerto 53115</div>
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <a
              className={styles.primary}
              href="https://wa.me/628123456789?text=Halo%20Masjid%2017%2C%20saya%20ingin%20bertanya."
              target="_blank"
              rel="noreferrer"
            >
              Chat WhatsApp
            </a>
            <a className={styles.secondary} href="mailto:marbot@masjid17purwokerto.com">
              Kirim Email
            </a>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.imageWrap}>
            <img src={marbotImg} alt="Marbot" className={styles.image} />
            <div className={styles.glow} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default KontakMarbot;

