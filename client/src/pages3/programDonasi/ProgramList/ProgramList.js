import React from "react";
import styles from "./ProgramList.module.css";

// Import gambar program donasi
import KarpetMasjid from "../../../assets/karpet-program.png";
import BackToMasjid from "../../../assets/back-to-masjid.png";
import SedekahQuran from "../../../assets/alquran-negeri.png";
import BukaPuasa from "../../../assets/buka-puasa.png";
import BukuTPQ from "../../../assets/buku-tpq.png";
import JumatBerkah from "../../../assets/jumat-berkah.png";

const donations = [
  // Baris 1: program terbaru
  {
    title: "Pengadaan Karpet Masjid 17",
    desc: "Mendukung pengadaan karpet ibadah yang lebih layak dan nyaman untuk jamaah.",
    img: KarpetMasjid,
    link: "https://sobatberbagi.com/campaign/pengadaan-karpet-masjid-17-purwokerto", 
  },
  {
    title: "Back To Masjid",
    desc: "Menghidupkan kembali masjid sebagai pusat ibadah, dakwah, dan kebersamaan umat.",
    img: BackToMasjid,
    link: "https://sobatberbagi.com/campaign/back-to-masjid",
  },
  {
    title: "Sedekah 1 Juta Al Quran",
    desc: "Menyalurkan mushaf Al Quran untuk masyarakat dan wilayah yang membutuhkan.",
    img: SedekahQuran,
    link: "https://sobatberbagi.com/campaign/sedekah-1-juta-al-quran-untuk-negeri", 
  },

  // Baris 2: program lama
  {
    title: "Donasi Buka Puasa Prasmanan",
    desc: "Bantu sukseskan program buka puasa prasmanan Masjid 17 agar bisa membantu jamaah di bulan ramdhan.",
    img: BukaPuasa,
    link: "https://sobatberbagi.com/campaign/buka-puasa-prasmanan", // Add URL here
  },
  {
    title: "Donasi Buku TPQ",
    desc: "Mendukung Taman Pendidikan Al-Qur'an dengan donasi buku dan alat belajar.",
    img: BukuTPQ,
    link: "https://example.com/donasi-buku-tpq", // Add URL here
  },
  {
    title: "Berbagi di hari Jumat",
    desc: "Mari berbagi kebaikan di hari jumat dengan berbagi makanan dengan Masjid 17.",
    img: JumatBerkah,
    link: "https://sobatberbagi.com/campaign/berkah-jumat-berbagi-kebaikan", // Add URL here
  },
];

export default function ProgramList() {
  const handleDonasiClick = (link) => {
    // Redirect to the provided link
    window.location.href = link;
  };

  return (
    <div className={styles.grid}>
      {donations.map((donasi, idx) => (
        <div key={idx} className={styles.card}>
          <img src={donasi.img} alt={donasi.title} className={styles.image} />
          <div className={styles.body}>
            <h3 className={styles.title}>{donasi.title}</h3>
            <p className={styles.desc}>{donasi.desc}</p>
            <button
              className={styles.button}
              onClick={() => handleDonasiClick(donasi.link)}
            >
              Donasi Sekarang
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}