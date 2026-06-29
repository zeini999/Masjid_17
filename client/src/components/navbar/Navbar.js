import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";
import logo from "../../assets/logo17blue.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logoWrapper}>
          <Link to="/">
            <img src={logo} alt="Masjid 17" className={styles.logo} />
          </Link>
        </div>

        {/* Hamburger button untuk mobile */}
        <button className={styles.hamburger} onClick={toggleMenu}>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>

        {/* Menu utama */}
        <div className={`${styles.menu} ${isOpen ? styles.active : ""}`}>
          <Link to="/" className={styles.link}>
            BERANDA
          </Link>
          <Link to="/tentang-m17" className={styles.link}>
            ABOUT
          </Link>

          <div className={styles.programKegiatan}>
            <span className={styles.link}>PROGRAM</span>
            <div className={styles.subMenu}>
              <Link to="/program-kegiatan" className={styles.subLink}>
                Program Kegiatan
              </Link>
              <Link to="/program-donasi" className={styles.subLink}>
                Program Donasi
              </Link>
            </div>
          </div>

          <Link to="/kontak-marbot" className={styles.button}>
            KONTAK MARBOT
          </Link>

        </div>
      </div>
    </nav>
  );
}