import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import OtpLogin from "./components/otpLogin/otpLogin.jsx";
import { Routes, Route } from "react-router";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Adoption from "./pages/Adopt a pet/Adoption";
import Rehome from "./pages/re-home/rehome";
import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
       {showLogin && <OtpLogin setShowLogin={setShowLogin} />}

      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/adoptapet" element={<Adoption />} />
        <Route path="/re-home" element={<Rehome />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
