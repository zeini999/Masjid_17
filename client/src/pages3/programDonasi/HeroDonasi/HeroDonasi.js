import React from "react";
import styles from "./HeroDonasi.module.css";
import MasjidIllustration from "../../../assets/ilustrasi-hero.png"; // opsional

export default function HeroDonasi() {
  return (
    <div className={styles.heroWrapper}>
      <div className={styles.heroContent}>
        <div className={styles.content}>
          <h1 className={styles.title}>Program Donasi</h1>
          <p className={styles.breadcrumb}>
            <a href="/">Beranda</a> / <a href="/program-donasi">Program Donasi</a>
          </p>
        </div>
        <img src={MasjidIllustration} alt="Masjid" className={styles.illustration} />
      </div>
    </div>
  );
}