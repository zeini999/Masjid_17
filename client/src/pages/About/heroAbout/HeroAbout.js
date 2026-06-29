import React from "react";
import styles from "./HeroAbout.module.css";
import masjidImg from "../../../assets/masjid17depan.jpg";

export default function HeroAbout() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        {/* Kiri: Gambar + Card Portal */}
        <div className={styles.left}>
          <div className={styles.imageWrapper}>
            <img src={masjidImg} alt="Masjid 17 Purwokerto" className={styles.image} />
          </div>

          {/* Card Portal Horizontal */}
          <div className={styles.cardWrapper}>
            <div className={styles.card}>
              <div className={styles.icon}>
                {/* SVG icon user */}
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <div className={styles.cardContent}>
                <h3>Portal Jamaah</h3>
                <p>Bismillah, mulai aktif sebagai jamaah Masjid 17.</p>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}>
                {/* SVG icon handshake */}
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12l-6 6h12l-6-6zm0-12l-6 6h12l-6-6z"/>
                </svg>
              </div>
              <div className={styles.cardContent}>
                <h3>Portal Partnership</h3>
                <p>Bismillah, mulai kerjasama dengan Masjid 17.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Kanan: About, judul, deskripsi, button */}
        <div className={styles.right}>
          <span className={styles.tag}>About Us</span>
          <h1 className={styles.title}>
            Dari Masjid, Kita Bangkit.
            <span className={styles.hashtag}> #DariMasjidKitaBangkit</span>
          </h1>

          <div className={styles.descriptionWrapper}>
            <p>
              Masjid 17 Purwokerto merupakan salah satu masjid Muhammadiyah yang dibangun pada tahun 1953 dan mulai digunakan secara aktif sejak tahun 1956. Terletak di Jl. Dr. Angka No. 1, Purwokerto, masjid ini didirikan di atas tanah wakaf, yang berasal dari kelebihan dana Muktamar Muhammadiyah ke-32 yang diadakan di Purwokerto.
            </p>
            <p>
              Nama “17” diambil dari jumlah infaq pertama yang terkumpul, yaitu 17-ribu rupiah, dan diprakarsai oleh 17 orang. Angka 17 dipilih karena memiliki makna penting dalam Islam dan sejarah Indonesia, termasuk tanggal kemerdekaan Indonesia (17 Agustus) dan turunnya Al-Qur’an (17 Ramadhan), serta mewakili jumlah rakaat dalam salat wajib sehari-hari.
            </p>
          </div>

          <button className={styles.button}>Selengkapnya →</button>
        </div>
      </div>
    </section>
  );
}