import React from 'react';
import styles from './RightSidebarExtra.module.css';
import { Link } from "react-router-dom";
import { FaRegCalendarAlt } from 'react-icons/fa';

import KajianTahsinImage from "../../../../assets/masjid17-1.jpg";
import MasjidLingkunganImage from "../../../../assets/masjid17-4.jpg";
import TPQImage from "../../../../assets/masjid17depan.jpg";
import KajianSubuhImage from "../../../../assets/masjid17-3.jpg";

const programLain = [
  {
    id: 1,
    title: 'Kajian Tahsin Muslimahl',
    date: 'Senin dan Selasa',
    link: '/kajian-taksin',
    img: KajianTahsinImage,
  },
  {
    id: 2,
    title: 'Masjid Peduli Lingkungan',
    date: 'Rabu',
    link: '/peduli-lingkungan',
    img: MasjidLingkunganImage,
  },
  {
    id: 3,
    title: 'Taman Pendidikan Al-Quran',
    date: 'Senin - Kamis',
    link: '/tpq',
    img: TPQImage,
  },
  {
    id: 4,
    title: 'Kajian Bada Subuh',
    date: 'Selasa,Rabu dan Sabtu',
    link: '/kajian-subuh',
    img: KajianSubuhImage,
  },
];

function RightSidebarExtra() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Program Lainnya</h3>
      {programLain.map((item) => (
        <Link to={item.link} className={styles.card} key={item.id}>
          <img src={item.img} alt={item.title} className={styles.img} />
          <div className={styles.info}>
            <span className={styles.tag}>BERITA</span>
            <h4 className={styles.cardTitle}>{item.title}</h4>
            <div className={styles.date}>
              <FaRegCalendarAlt className={styles.icon} />
              <span>{item.date}</span>
            </div>
            <span className={styles.link}>Selengkapnya</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default RightSidebarExtra;