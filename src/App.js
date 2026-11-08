import React from "react";
import Navbar from "./components/Navbar";
import Splash from "./components/Splash";
import CompanyInfo from "./components/CompanyInfo";
import MyApps from "./components/MyApps";
import WhyUs from "./components/WhyUs";
import Price from "./components/Price";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div id="top" />
      <a href="#main-content" className="skip-link">Preskočiť na obsah</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Splash />
        <CompanyInfo />
        <MyApps />
        <WhyUs />
        <Price />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
