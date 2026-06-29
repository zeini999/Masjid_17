import React from "react";
import "./About.css";
import masjidDepan from "../../assets/masjid17depan.jpg";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="about">
      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-text">
          <span className="about-label">Tentang Kami</span>

          <h2 className="about-title">
            Mengapa Bernama <br /> Masjid 17?
          </h2>

          <p className="about-desc">
            Nama “17” diambil dari jumlah infaq pertama yang terkumpul, yaitu 17 ribu rupiah, 
            yang diprakarsai oleh 17 orang pegiat masjid. Angka 17 juga melambangkan nilai kebersamaan, 
            kepedulian sosial, dan semangat memperkuat ukhuwah antar jamaah.
          </p>

          <p className="about-desc">
            Sejak berdirinya, Masjid 17 menjadi pusat kegiatan spiritual, pendidikan, sosial, dan ekonomi. 
            Berbagai kegiatan rutin dilaksanakan untuk meningkatkan pengetahuan agama, memperkuat solidaritas masyarakat,
            serta memberdayakan potensi lokal melalui program-program pelatihan UMKM dan digital.
          </p>

          <div className="about-section">
            <h3>Visi</h3>
            <p>
              “Menjadi badan pemakmuran masjid unggul dalam penyelenggaraan ibadah, pembinaan umat, dan pengembangan sosial-ekonomi.”
            </p>
          </div>

          <div className="about-section">
            <h3>Misi</h3>
            <ul className="about-list">
              <li>
                Pendidikan – melalui kajian rutin, pengembangan kader, dan program beasiswa.
              </li>
              <li>
                Kesehatan – menyediakan layanan kesehatan gratis, pemeriksaan, dan ambulans jenazah 24 jam.
              </li>
              <li>
                Sosial – membantu masyarakat kurang mampu, menguatkan silaturahmi, dan melakukan program peduli lingkungan.
              </li>
              <li>
                Ekonomi – pemberdayaan masyarakat melalui pelatihan UMKM, literasi digital, dan bantuan modal usaha.
              </li>
              <li>
                Spiritual – menyelenggarakan kajian, tausiyah, dan program penguatan iman bagi semua umur.
              </li>
            </ul>
          </div>

          {/* CTA tombol Profil Selengkapnya */}
          <Link to="/tentang-m17" className="about-btn">
            Profil Selengkapnya
          </Link>
        </div>

        {/* RIGHT IMAGE */}
        <div className="about-image">
          <img src={masjidDepan} alt="Masjid 17" />
        </div>

      </div>
    </section>
  );
}