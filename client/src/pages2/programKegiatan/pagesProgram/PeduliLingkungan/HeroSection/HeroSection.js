import React from "react";
import styles from "./HeroSection.module.css";
import MasjidIllustration from "../../assets/ilustrasi-hero.png"; // ilustrasi opsional

export default function HeroProgram() {
  return (
    <div className={styles.heroWrapper}> {/* full-width background */}
      <div className={styles.heroContent}> {/* konten center */}
        <div className={styles.content}>
          <h1 className={styles.title}>Cafe Kemakmuran</h1>
          <p className={styles.breadcrumb}>
            <a href="/">Beranda</a> / <a href="/program-kegiatan">Program Kegiatam</a> / <a href="/Peduli-Lingkungan">Cafe Kemakmuran</a> 
          </p>
        </div>
        <img src={MasjidIllustration} alt="Masjid" className={styles.illustration} />
      </div>
    </div>
  );
}