import styles from "./Hero.module.css";
import bg from "../../assets/big.jpg";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className={styles.content}>
        
        <h2 className={styles.arab}>
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
        </h2>

        <div className={styles.badge}>
          MASJID 17 PURWOKERTO
        </div>

        <h1 className={styles.title}>
          Rumah Ibadah,<br />
          Pusat Pendidikan dan<br />
          Kegiatan Umat
        </h1>

        <p className={styles.desc}>
          Masjid 17 menjadi pusat kegiatan keagamaan, pendidikan Islam, <br />
          dan berbagai kegiatan sosial kemasyarakatan.
        </p>

        <div className={styles.buttons}>
          <Link to="/program-kegiatan">
            <button className={styles.btnPrimary}>
              Program Kegiatan
            </button>
          </Link>

          <Link to="/program-donasi">
            <button className={styles.btnSecondary}>
              Berlomba Kebaikan
            </button>
          </Link>
        </div>

      </div>

      <div className={styles.blob}></div>
    </section>
  );
}