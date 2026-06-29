// src/pages/About/About.js
import React from "react";
import HeroAbout from "./heroAbout/HeroAbout";
import OurTeam from "./OurTeam/OurTime";
import Testimoni from "./Testimoni/Testimoni";
import Info17 from "./info17/info17";
import Footer from "../../components/footer/Footer";

export default function Tentang() {
  return (
    <div>
      <HeroAbout />   {/* selalu tampil di atas */}
      <OurTeam />
      <Testimoni />
      <Info17 />
      <Footer />
    </div>
  );
}