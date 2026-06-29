import React from "react";
import HeroProgram from "./HeroProgram/HeroProgram";
import ProgramList from "./ProgramList/ProgramList"; // This is where your ProgramList component resides
import Footer from "../../components/footer/Footer"; // Assuming you have a Footer component
import styles from "./ProgramKegiatan.module.css"; // Import CSS module for styling

export default function ProgramKegiatan() {
  return (
    <div>
      <HeroProgram /> {/* Hero section for the program */}
      <div className={styles.container}>
        <ProgramList /> {/* List of programs with redirection */}
      </div>
      <Footer /> {/* Footer section */}
    </div>
  );
}