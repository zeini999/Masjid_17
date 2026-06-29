import styles from "./Footer.module.css";
import bgFooter from "../../assets/masjid17depan.jpg";
import logoMasjid from "../../assets/masjid17-logo.png";

export default function Footer() {
  return (
    <footer className={styles.footerSection}>
      <div className={styles.ctaWrapper}>
        <div className={styles.ctaBox}>
          <h2 className={styles.ctaTitle}>
            Mari Bersama-sama Memakmurkan Masjid
            <br />
            dan Mempererat Ukhuwah Islamiyah
          </h2>
          <button className={styles.ctaButton}>Ikuti Kegiatan</button>
        </div>
      </div>

      <div
        className={styles.footerMain}
        style={{ backgroundImage: `url(${bgFooter})` }}
      >
        <div className={styles.overlay}></div>

        <div className={styles.footerContent}>
          <div className={styles.topGrid}>
            <div className={styles.column}>
              <div className={styles.brandBox}>
                <img
                  src={logoMasjid}
                  alt="Logo Masjid 17 Purwokerto"
                  className={styles.logo}
                />
              </div>

              <div className={styles.socialRow}>
                <a
                  href="https://www.facebook.com/people/Masjid-17-Purwokerto/61572789929596/"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialIcon}
                  aria-label="Facebook"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={styles.iconSvg}
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.6-1.6H16.7V4.8c-.3 0-.9-.1-1.8-.1-2.6 0-4.3 1.6-4.3 4.5V11H8v3h2.6v8h2.9z"
                    />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/masjid17purwokerto/"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialIcon}
                  aria-label="Instagram"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={styles.iconSvg}
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8zm5.35-2.15a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"
                    />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@masjid17pwt"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialIcon}
                  aria-label="YouTube"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={styles.iconSvg}
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M21.6 7.2a2.96 2.96 0 0 0-2.08-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.52.5A2.96 2.96 0 0 0 2.4 7.2 30.8 30.8 0 0 0 2 12a30.8 30.8 0 0 0 .4 4.8 2.96 2.96 0 0 0 2.08 2.1c1.82.5 7.52.5 7.52.5s5.7 0 7.52-.5a2.96 2.96 0 0 0 2.08-2.1A30.8 30.8 0 0 0 22 12a30.8 30.8 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <div className={styles.column}>
              <h3 className={styles.infoTitle}>Masjid 17 Purwokerto</h3>
              <p className={styles.infoText}>Jl. Dr. Angka No.1, Karangjengkol</p>
              <p className={styles.infoText}>Sokanegara, Purwokerto 53115</p>
              <p className={styles.infoText}>marbot@masjid17purwokerto.com</p>
            </div>

            <div className={styles.column}>
              <h3 className={styles.infoTitle}>LOKASI</h3>
              <div className={styles.mapBox}>
                <iframe
                  title="Lokasi Masjid 17 Purwokerto"
                  src="https://www.google.com/maps?q=Masjid%2017%20Purwokerto&z=15&output=embed"
                  className={styles.mapFrame}
                  loading="lazy"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>

          <div className={styles.bottomBar}>
            <p className={styles.bottomText}>
              2025 - Made with ♥ by <span>Kelompok7 & React</span>
            </p>
            <p className={styles.bottomText}>
              Design by <span>Kelompok 7</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}