// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import VidioProfile from "./components/profile/VidioProfile";
import About from "./components/about/About"; // About section homepage
import Tentang from "./pages/About/About";   // Halaman full Tentang
import { PrayerTimeProvider } from './components/prayer/PrayerTimeContext'; // Import PrayerTimeProvider
import PrayerTime from "./components/prayer/PrayerTime";
import Program from "./components/program/Program";
import Donasi from "./components/donasi/ProgramDonasi";
import Footer from "./components/footer/Footer";
import KontakMarbot from "./components/kontakMarbot/KontakMarbot";

// Halaman detail program
import ProgramKegiatan from "./pages2/programKegiatan/ProgramKegiatan";
import CafeKemakmuran from "./pages2/programKegiatan/pagesProgram/CafeKemakmuran/CafeKemakmuran";
import ProgramDonasi from "./pages3/programDonasi/ProgramDonasi";
import PeduliLingkungan from "./pages2/programKegiatan/pagesProgram/PeduliLingkungan/PeduliLingkungan";
import FormDaftarProgram from "./pages2/programKegiatan/pagesProgram/PeduliLingkungan/ProgramDetail/RightContent/CTA/DaftarProgram/FormDaftarProgram";

function App() {
  return (
    // Membungkus aplikasi dengan PrayerTimeProvider
    <PrayerTimeProvider>
      <Router>
        <ScrollToTop />
        <Navbar />
        <Routes>
          {/* Homepage */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <VidioProfile />
                <About /> {/* About section di homepage */}
                <PrayerTime /> {/* Komponen yang membutuhkan context */}
                <Program />
                <Donasi />
                <Footer />
              </>
            }
          />
          {/* Halaman detail program */}
          <Route path="/program-kegiatan" element={<ProgramKegiatan />} />
          <Route path="/tentang-m17" element={<Tentang />} /> {/* Halaman full Tentang */}
          <Route path="/cafe-kemakmuran" element={<CafeKemakmuran />} />
          <Route path="/program-donasi" element={<ProgramDonasi />} />
          <Route path="/peduli-lingkungan" element={<PeduliLingkungan />} />
          <Route path="/form-daftar" element={<FormDaftarProgram />} />
          <Route path="/kontak-marbot" element={<KontakMarbot />} />

        </Routes>
      </Router>
    </PrayerTimeProvider>
  );
}

export default App;