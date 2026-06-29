import React from 'react';
import styles from './ProgramKegiatan.module.css';
import LeftContent from './ProgramDetail/LeftContent/LeftContent';
import RightCard from './ProgramDetail/RightContent/pelaksanaan/RightContent';
import RightSidebarCTA from './ProgramDetail/RightContent/CTA/RightSidebarCTA';
import RightSidebarExtra from './ProgramDetail/RightContent/ProgramLain/RightSidebarExtra';
import HeroSection from './HeroSection/HeroSection';
import Footer from "../footer/Footer";

function PeduliLingkungan() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Konten utama kiri-kanan */}
      <div className={styles.container}>
        <div className={styles.left}>
          <LeftContent />
        </div>
        <div className={styles.right}>
          <RightCard /> {/* Card utama */}
          <RightSidebarCTA text="Daftar Program" link="/form-daftar" />
          <RightSidebarExtra /> {/* Card program lain */}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default PeduliLingkungan;