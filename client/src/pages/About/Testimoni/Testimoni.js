import React from "react";
import styles from "./Testimoni.module.css";
import ketuaPDM from "../../../assets/profil.png";
import bupati from "../../../assets/profil.png";

const testimonials = [
  {
    name: "Drs. H.M. Djohar M.Pd",
    role: "Ketua PDM Banyumas",
    photo: ketuaPDM,
    rating: 5,
    comment:
      "Kolaborasi yang dibangun oleh Masjid 17 patut diapresiasi. Semoga semakin banyak pemuda yang aktif berkontribusi melalui kegiatan positif di masjid."
  },
  {
    name: "Drs. H. Sadewo Tri Lastiono",
    role: "Bupati Banyumas",
    photo: bupati,
    rating: 5,
    comment:
      "Masjid 17 ini menjadi sarana luar biasa dalam membina generasi muda untuk cinta masjid. Semoga gerakan ini terus berlanjut dan menjadi inspirasi di seluruh Indonesia."
  }
];

export default function Testimoni() {
  return (
    <section className={styles.testimoniSection}>
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.tag}>Testimonials</span>
          <h2 className={styles.title}>Apa Kata Tokoh tentang kami</h2>
          <p className={styles.description}>
            Beberapa tokoh masyarakat dan ulama memberikan pandangan positif tentang Masjid 17 sebagai pusat pembinaan generasi muda.
          </p>
          <button className={styles.button}>Hubungi Kami</button>
        </div>
        <div className={styles.right}>
          {testimonials.map((t, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.stars}>
                {Array.from({ length: Math.floor(t.rating) }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <p className={styles.comment}>"{t.comment}"</p>
              <div className={styles.user}>
                <img src={t.photo} alt={t.name} className={styles.photo} />
                <div className={styles.userInfo}>
                  <h3 className={styles.name}>{t.name}</h3>
                  <p className={styles.role}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}