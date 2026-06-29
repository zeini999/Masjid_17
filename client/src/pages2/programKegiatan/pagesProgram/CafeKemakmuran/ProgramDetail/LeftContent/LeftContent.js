import React from 'react';
import styles from './LeftContent.module.css';
import img1 from '../../../../../../assets/masjid17-5.jpg';
import img2 from '../../../../../../assets/masjid17-2.jpg';
import img3 from '../../../../../../assets/masjid17-3.jpg';

function LeftContent() {
  return (
    <div className={styles.containerLeft}>
      <div className={styles.gallery}>
        <img src={img1} alt="Kegiatan 1" className={styles.mainImage} />
        <div className={styles.smallImages}>
          <img src={img2} alt="Kegiatan 2" className={styles.smallImage} />
          <img src={img3} alt="Kegiatan 3" className={styles.smallImage} />
        </div>
      </div>

      <div className={styles.description}>
        <h2 className={styles.title}>Detail Kegiatan</h2>
        <p>
          Cafe Kemakmuran adalah program rutin yang diadakan setiap malam Ahad setelah kajian malam Ahad dan salat Isya. Kegiatan ini bertujuan untuk menciptakan suasana santai dan penuh kebersamaan di halaman Masjid 17 Purwokerto, di mana para jamaah, terutama anak muda, bisa berkumpul, menikmati medangan (minuman hangat), serta berdiskusi tentang berbagai topik yang bermanfaat.
        </p>
        <p>
          Program ini dikelola oleh Tim Kemakmuran Masjid 17 yang terdiri dari relawan-relawan penuh semangat yang bekerja untuk memastikan bahwa setiap malam Ahad, jamaah dapat menikmati suasana yang hangat dan akrab di masjid. Medangan yang disediakan dalam program ini merupakan hasil sumbangan dari para donatur yang secara rutin menyediakan sekitar 200-300 porsi setiap minggu.
        </p>
        <p>
          Dengan adanya Cafe Kemakmuran, kami berharap dapat menarik lebih banyak anak muda untuk memilih masjid sebagai tempat nongkrong dan berdiskusi, dibandingkan dengan tempat-tempat lainnya. Di sini, anak-anak muda dapat berbincang santai, mempererat ukhuwah, dan mendalami berbagai topik keislaman atau kehidupan sehari-hari, sambil menikmati medangan yang hangat. Selain itu, mereka juga bisa menyambung silaturahmi dengan jamaah lain dalam suasana yang lebih akrab dan positif.
        </p>
        <p>
          Kami mengundang Bapak dan Ibu untuk berpartisipasi dalam program ini dengan memberikan donasi. Setiap donasi yang diberikan akan membantu menyediakan medangan hangat bagi jamaah, khususnya anak-anak muda yang hadir setiap minggu. Dengan berdonasi, Anda turut berkontribusi untuk menciptakan ruang bagi anak-anak muda agar lebih tertarik untuk berkumpul di masjid, berdiskusi, dan memperkuat ikatan sosial yang positif.
        </p>
        <p>
         Mari bersama-sama kita wujudkan Cafe Kemakmuran sebagai tempat berkumpul yang membawa manfaat, bukan hanya untuk jamaah masjid, tetapi juga bagi masyarakat sekitar. Anda dapat memberikan donasi melalui pihak masjid atau langsung melalui rekening yang telah disediakan.
        </p>
      </div>
    </div>
  );
}

export default LeftContent;