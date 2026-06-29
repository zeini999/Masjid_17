import React from "react";
import styles from "./info17.module.css";

import cafeJumat from '../../../assets/masjid17-2.jpg';
import fiveAMCircle from '../../../assets/masjid17-6.jpg';
import cafeKemakmuran from '../../../assets/masjid17-5.jpg';
import bgTopImg from '../../../assets/bgTestimoni.jpg';

const infoData = [
  {
    title: "Cafe Jumat",
    desc: "Tujuan dari kegiatan ini adalah untuk memperkuat rasa kepedulian sosial di kalangan...",
    link: "#",
    img: cafeJumat
  },
  {
    title: "5 AM Circle",
    desc: "Komunitas ini bertujuan untuk mendorong anak muda menjadi lebih produktif dengan memulai...",
    link: "#",
    img: fiveAMCircle
  },
  {
    title: "Cafe Kemakmuran",
    desc: "Kami mengundang Bapak dan Ibu untuk berpartisipasi dalam program ini dengan memberikan...",
    link: "#",
    img: cafeKemakmuran
  },
];

const Info17 = () => {
  return (
    <div className={styles.container}>
      <div
        className={styles.bgTop}
        style={{ backgroundImage: `url(${bgTopImg})` }}
      ></div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h2 className={styles.heading}>INFO 17</h2>
          <span className={styles.subTitle}>Kegiatan & Komunitas</span>
          <div className={styles.line}></div>
        </div>

        <div className={styles.cards}>
          {infoData.map((item) => (
            <div className={styles.card} key={item.title}>
              <img src={item.img} alt={item.title} className={styles.cardImg} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <a href={item.link}>Baca Selengkapnya</a>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.bgBottom}></div>
    </div>
  );
};

export default Info17;