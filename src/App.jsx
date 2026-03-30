// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
// import heroImg from "./assets/hero.png";
// import "./App.css";
import Hero from "./components/Hero";
import Suggested from "./components/Suggested";
import TopDeals from "./components/TopDeals";
import PopularCities from "./components/PopularCities";
import AllCities from "./components/AllCities";
import SpecialDeals from "./components/SpecialDeals";
import FeaturedIn from "./components/FeaturedIn";
import UnlockDeals from "./components/UnlockDeals";
import GetApp from "./components/GetApp";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import BookingCta from "./components/BookingCta";

function App() {
  return (
    <>
      <Navbar />
      <main className="space-y-30">
        <Hero />
        <Suggested />
        <TopDeals />
        <PopularCities />
        <AllCities />

        <SpecialDeals />
        <FeaturedIn />
        <BookingCta />
        {/* <UnlockDeals />
        <GetApp /> */}
      </main>
      {/* <Footer /> */}
    </>
  );
}

export default App;
