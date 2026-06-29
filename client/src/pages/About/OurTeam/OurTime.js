import React from "react";
import styles from "./OurTime.module.css";

// import foto anggota
import umar from "../../../assets/umar.png";
import aminudin from "../../../assets/amin.png";
import karlan from "../../../assets/karlan.png";
import habib from "../../../assets/habib.png";

const teamMembers = [
  { name: "Umar AR", role: "Penasihat", photo: umar },
  { name: "M Aminudin", role: "Ketua Takmir", photo: aminudin },
  { name: "Karlan", role: "Manager Masjid", photo: karlan },
  { name: "Habib Amrillah", role: "Bendahara", photo: habib },
];

export default function OurTeam() {
  return (
    <section className={styles.teamSection}>
      <div className={styles.container}>
        <span className={styles.tag}>Our Team</span>
        <h2 className={styles.title}>Meet With Our Experts</h2>
        <div className={styles.teamGrid}>
          {teamMembers.map((member, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={member.photo} alt={member.name} className={styles.image} />
              </div>
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}