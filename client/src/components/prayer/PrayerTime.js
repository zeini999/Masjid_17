import { useContext, useEffect } from "react";
import { PrayerTimeContext } from './PrayerTimeContext'; // Import context
import axios from "axios";
import styles from "./PrayerTime.module.css"; // Pastikan untuk mengupdate CSS jika diperlukan
import pattern from "../../assets/bg_solat.avif";

export default function PrayerTime() {
  const { data, setData, loading, setLoading, error, setError } = useContext(PrayerTimeContext);

  useEffect(() => {
    axios.get('https://api.aladhan.com/v1/timingsByCity?city=Purwokerto&country=Indonesia')
      .then((response) => {
        setData(response.data.data.timings);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
        setError('Gagal memuat data, coba lagi nanti.');
        setLoading(false);
      });
  }, [setData, setLoading, setError]);

  return (
    <div
      className={styles.container}
      style={{
        backgroundImage: `url(${pattern})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
      }}
    >
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.header}>
            <p className={styles.location}>Purwokerto, Indonesia</p>
            <p className={styles.date}>Thursday, Apr 23, 2026</p>
          </div>

          {loading && <p>Loading...</p>}
          {error && <p>{error}</p>}

          {data && !loading && (
            <div className={styles.body}>
              <div className={styles.row}><span>Subuh</span><span>{data.Fajr}</span></div>
              <div className={styles.row}><span>Suruk</span><span>{data.Sunrise}</span></div>
              <div className={styles.row}><span>Dzuhur</span><span>{data.Dhuhr}</span></div>
              <div className={styles.row}><span>Ashar</span><span>{data.Asr}</span></div>
              <div className={styles.row}><span>Maghrib</span><span>{data.Maghrib}</span></div>
              <div className={styles.row}><span>Isha</span><span>{data.Isha}</span></div>
            </div>
          )}

          <div className={styles.footer}>Jadwal Shalat</div>
        </div>

        <div className={styles.quote}>
          <p>
            “Sesungguhnya yang (pantas) memakmurkan masjid-masjid Allah hanyalah orang yang beriman kepada Allah dan hari Akhir, mendirikan Shalat, menunaikan Zakat, serta tidak takut (kepada siapapun) selain Allah. Mereka itulah yang diharapkan termasuk golongan orang-orang yang mendapat petunjuk.”
          </p>
          <span>(QS. At-Taubah : 18)</span>
        </div>
      </div>
    </div>
  );
}