import { Link } from 'react-router';
import  { useState } from 'react';
import './Navbar.css';


const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("home");

  const closeDropdown = () => {
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    dropdownMenu?.classList.remove('show');
    dropdownToggle?.classList.remove('show');
  };

  const handleNavClick = (section) => {
    setMenu(section);
    closeDropdown(); 
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light custom-navbar">
      <div className="container-fluid">
        <a className="navbar-brand logo-text" href="#">🐶 PawPromise</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link to="/"
                className={`nav-link ${
                  menu === "home" && menu !== "services" ? "active-underline" : ""
                }`}
                onClick={() => handleNavClick("home")}
              >
                Home
                </Link>
        
            </li>

            <li className="nav-item">
              <Link to="/about"
                className={`nav-link ${
                  menu === "about" && menu !== "services" ? "active-underline" : ""
                }`}
                
                onClick={() => handleNavClick("about")}
              >
                About
             </Link>
            </li>

            <li className="nav-item dropdown">
              <a
                className={`nav-link dropdown-toggle ${menu === "services" ? "text-orange" : ""}`}
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                onClick={() => setMenu("services")}
              >
                Services
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item sticker" href="/adoptapet">🐕 Adopt a Pet</a></li>
                <li><a className="dropdown-item sticker" href="/re-home">🏠 Re-home a Pet</a></li>
              </ul>
            </li>

          </ul>
        </div>
       <div className="ms-4">
  <button type="button"  className="btn btn-orange text-white"
  onClick={()=>setShowLogin(true)}
  >Login</button>
</div>

      </div>
    </nav>
  );
};

export default Navbar;

