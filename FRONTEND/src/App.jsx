import { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import OtpLogin from "./components/otpLogin/otpLogin.jsx";
import { Routes, Route } from "react-router";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Adoption from "./pages/Adopt a pet/Adoption";
import Rehome from "./pages/re-home/rehome";
import { AppContext } from "./context/AppContext";
import "./App.css";
import Information from "./pages/ownersInformation/information.jsx";
import PetDetails from "./pages/Contact/petDetail.jsx";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, []);

  return (
    <>
      <AppContext.Provider value={{ showLogin, setShowLogin, isLoggedIn, setIsLoggedIn }}>
      {showLogin && <OtpLogin />}

      <Navbar  />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/adoptapet" element={<Adoption />} />
        <Route path="/re-home" element={<Rehome />} />
        <Route path="/information" element={<Information />} />
         <Route path="/pet/:id" element={<PetDetails />} />
      </Routes>
      <Footer />
      </AppContext.Provider>
    </>
  );
}

export default App;
