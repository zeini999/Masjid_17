// Programs.js
import React from "react";
import Insertion from "./Insertion";
import styles from "./Program.module.css";

import program1 from "../../assets/masjid17-5.jpg";
import program2 from "../../assets/masjid17-1.jpg";
import program3 from "../../assets/masjid17-4.jpg";

const Programs = () => {
  const programs = [
    {
      title: "Cafe Kemakmuran",
      desc: "Dengan adanya Cafe Kemakmuran, kami berharap dapat menarik lebih banyak anak muda untuk memilih masjid sebagai tempat nongkrong dan berdiskusi.",
      img: program1,
      schedule: "Setiap Malam Ahad",
      link: "/cafe-kemakmuran",
    },
    {
      title: "Kajian Tahsin Muslimah",
      desc: "Kegiatan ini dirancang untuk meningkatkan kemampuan baca Al-Qur'an kaum muslimah agar lebih fasih, tartil, serta memahami penerapan kaidah tajwid dengan benar.",
      img: program2,
      schedule: "Setiap Selasa Pagi",
      link: "/kajian-tahsin", // buat route baru jika perlu
    },
    {
      title: "Masjid Peduli Lingkungan",
      desc: "Program kepedulian lingkungan melalui aksi bersih dan edukasi masyarakat sekitar masjid.",
      img: program3,
      schedule: "Setiap Rabu Siang",
      link: "/peduli-lingkungan",
    },
  ];

  return (
    <section className={styles.section}>
      <p className={styles.subtitle}>Our Programs</p>
      <h2 className={styles.title}>Program Masjid 17</h2>
      <Insertion programs={programs} />
    </section>
  );
};

export default Programs;