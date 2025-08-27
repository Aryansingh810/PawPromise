import { Link } from "react-router";
import { useState, useEffect, useRef, useContext } from "react";
import userimage from "../../assets/Images/userimage.png";
import { AppContext } from "../../context/AppContext"; 
import "./Navbar.css";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  
  const { isLoggedIn, setIsLoggedIn, setShowLogin } = useContext(AppContext);

  const closeDropdown = () => {
    setDropdownOpen(false);
    const dropdownMenu = document.querySelector(".dropdown-menu");
    const dropdownToggle = document.querySelector(".dropdown-toggle");
    dropdownMenu?.classList.remove("show");
    dropdownToggle?.classList.remove("show");
  };

  const handleNavClick = (section) => {
    setMenu(section);
    closeDropdown();
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setDropdownOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light custom-navbar">
      <div className="container-fluid">
        <a className="navbar-brand logo-text" href="#">
          🐶 PawPromise
        </a>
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
              <Link
                to="/"
                className={`nav-link ${menu === "home" ? "active-underline" : ""}`}
                onClick={() => handleNavClick("home")}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/about"
                className={`nav-link ${menu === "about" ? "active-underline" : ""}`}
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
                aria-expanded="false"
                onClick={() => setMenu("services")}
              >
                Services
              </a>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item sticker" to="/adoptapet">
                    🐕 Adopt a Pet
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item sticker" to="/re-home">
                    🏠 Re-home a Pet
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="ms-4" ref={dropdownRef}>
          {isLoggedIn ? (
            <div className="position-relative">
              <img
                src={userimage}
                alt="User"
                className="rounded-circle cursor-pointer"
                style={{ width: "40px", height: "40px", objectFit: "cover", cursor: "pointer" }}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              />
              {dropdownOpen && (
                <div
                  className="position-absolute bg-white shadow rounded p-2"
                  style={{ right: 0, marginTop: "10px", minWidth: "120px", zIndex: 1000 }}
                >
                  <button
                    className="dropdown-item text-danger"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-orange text-white"
              onClick={() => setShowLogin(true)}
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
