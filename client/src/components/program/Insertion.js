// Insertion.js
import React, { useEffect, useRef } from "react";
import styles from "./Program.module.css";
import { Link } from "react-router-dom";

const Insertion = ({ programs }) => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.inview);
          } else {
            entry.target.classList.remove(styles.inview);
          }
        });
      },
      { threshold: 0.5 }
    );

    cardRefs.current.forEach((card) => {
      if (card instanceof Element) {
        observer.observe(card);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className={styles.list}>
      {programs.map((item, index) => (
        <div
          key={index}
          ref={(el) => (cardRefs.current[index] = el)}
          className={styles.card}
        >
          <img src={item.img} className={styles.image} alt={item.title} />
          <div className={styles.content}>
            <span className={styles.schedule}>📅 {item.schedule}</span>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.desc}>{item.desc}</p>
            <Link to={item.link} className={styles.button}>
              Lihat Kegiatan →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Insertion;