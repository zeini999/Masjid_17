import React from "react";
import HeroDonasi from "./HeroDonasi/HeroDonasi";
import ProgramList from "./ProgramList/ProgramList";
import Footer from "../../components/footer/Footer";
import styles from "./ProgramDonasi.module.css";

export default function ProgramDonasi() {
  return (
    <div>
      <HeroDonasi />
      <div className={styles.container}>
        <ProgramList />
      </div>
      <Footer />
    </div>
  );
}