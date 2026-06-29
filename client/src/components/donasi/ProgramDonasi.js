// ProgramDonasi.js
import styles from "./ProgramDonasi.module.css";

import karpetImg from "../../assets/karpet-program.png";
import backToMasjidImg from "../../assets/back-to-masjid.png";
import alquranImg from "../../assets/alquran-negeri.png";

const donationPrograms = [
  {
    id: 1,
    title: "Pengadaan Karpet Masjid 17",
    description:
      "Mendukung pengadaan karpet ibadah yang lebih layak dan nyaman untuk jamaah.",
    image: karpetImg,
    buttonText: "Lihat Program",
    link: "https://sobatberbagi.com/campaign/pengadaan-karpet-masjid-17-purwokerto", // link ke halaman luar
  },
  {
    id: 2,
    title: "Back To Masjid",
    description:
      "Menghidupkan kembali masjid sebagai pusat ibadah, dakwah, dan kebersamaan umat.",
    image: backToMasjidImg,
    buttonText: "Lihat Program",
    link: "https://sobatberbagi.com/campaign/back-to-masjid",
  },
  {
    id: 3,
    title: "Sedekah 1 Juta Al Quran",
    description:
      "Menyalurkan mushaf Al Quran untuk masyarakat dan wilayah yang membutuhkan.",
    image: alquranImg,
    buttonText: "Lihat Program",
    link: "https://sobatberbagi.com/campaign/sedekah-1-juta-al-quran-untuk-negeri",
  },
];

export default function ProgramDonasi() {
  return (
    <section className={styles.container}>
      <div className={styles.bgGlowOne}></div>
      <div className={styles.bgGlowTwo}></div>

      <div className={styles.wrapper}>
        <div className={styles.header}>
          <span className={styles.badge}>Program Donasi</span>
          <h2 className={styles.title}>Kebaikan yang Terus Mengalir</h2>
          <p className={styles.subtitle}>
            Pilih program terbaik untuk mendukung ibadah, dakwah, dan manfaat
            sosial bersama Masjid 17.
          </p>
        </div>

        <div className={styles.grid}>
          {donationPrograms.map((program) => (
            <article key={program.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img
                  src={program.image}
                  alt={program.title}
                  className={styles.programImage}
                />
              </div>

              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{program.title}</h3>
                <p className={styles.cardDesc}>{program.description}</p>
                <a
                  href={program.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.button}
                >
                  {program.buttonText}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}