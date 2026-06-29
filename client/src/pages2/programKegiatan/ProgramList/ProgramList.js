import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import styles from "./ProgramList.module.css"; // Import CSS module for styling
import MasjidLogo from "../../../assets/masjid17-logo.png"; // logo masjid

// Import semua gambar program
import CafeImage from "../../../assets/masjid17-5.jpg";
import KajianTahsinImage from "../../../assets/masjid17-1.jpg";
import MasjidLingkunganImage from "../../../assets/masjid17-4.jpg";
import TPQImage from "../../../assets/masjid17depan.jpg";
import KajianSubuhImage from "../../../assets/masjid17-3.jpg";

const programs = [
  {
    title: "Cafe Kemakmuran",
    desc: "Dengan adanya Cafe Kemakmuran, kami berharap dapat menarik lebih banyak anak muda untuk menimba ilmu.",
    img: CafeImage,
    link: "/cafe-kemakmuran", // Route for this program
  },
  {
    title: "Kajian Tahsin Muslimah",
    desc: "Kajian ini dirancang untuk meningkatkan kemampuan baca Al Qur'an kaum muslimah.",
    img: KajianTahsinImage,
    link: "/kajian-tahsin", // Route for this program
  },
  {
    title: "Masjid Peduli Lingkungan",
    desc: "Tujuan utama dari kegiatan ini adalah untuk memberikan pemahaman lingkungan kepada masyarakat.",
    img: MasjidLingkunganImage,
    link: "/peduli-lingkungan", // Route for this program
  },
  {
    title: "Taman Pendidikan Al-Qur'an",
    desc: "Di TPQ kami mengutamakan metode pembelajaran yang interaktif.",
    img: TPQImage,
    link: "/tpq", // Route for this program
  },
  {
    title: "Kajian Ba'da Subuh",
    desc: "Program ini dirancang untuk memberikan pencerahan rohani dan pengetahuan.",
    img: KajianSubuhImage,
    link: "/kajian-subuh", // Route for this program
  },
];

export default function ProgramList() {
  const [timings, setTimings] = useState(null);

  useEffect(() => {
    fetch("https://api.aladhan.com/v1/timingsByCity?city=Purwokerto&country=Indonesia")
      .then(res => res.json())
      .then(res => setTimings(res.data))
      .catch(err => console.error(err));
  }, []);

  const prayerCard = timings ? (
    <div className={`${styles.card} ${styles.prayerCard}`}>
      <div className={styles.prayerHeader}>
        <img src={MasjidLogo} alt="Masjid" className={styles.logo} />
        <p className={styles.location}>Purwokerto, Indonesia</p>
        <p className={styles.hijri}>{timings.date.hijri.date} {timings.date.hijri.month.en} {timings.date.hijri.year}H</p>
      </div>
      <div className={styles.prayerDateBlock}>
        <p className={styles.prayerDate}>{timings.date.readable}</p>
      </div>
      <ul className={styles.prayerList}>
        {["Fajr","Sunrise","Dhuhr","Asr","Maghrib","Isha"].map((key) => (
          <li key={key} className={styles.prayerItem}>
            <span>{key}</span>
            <span>{timings.timings[key]}</span>
          </li>
        ))}
      </ul>
      <p className={styles.powered}>
        Powered By: <a href="https://www.islamicfinder.org" target="_blank" rel="noreferrer">www.islamicfinder.org</a>
      </p>
    </div>
  ) : null;

  return (
    <div className={styles.grid}>
      {prayerCard}
      {programs.map((program, idx) => (
        <div key={idx} className={styles.card}>
          <img src={program.img} alt={program.title} className={styles.image} />
          <div className={styles.body}>
            <h3 className={styles.title}>{program.title}</h3>
            <p className={styles.desc}>{program.desc}</p>
            <Link to={program.link}> {/* Link component for navigation */}
              <button className={styles.button}>Ikuti Kegiatan</button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}