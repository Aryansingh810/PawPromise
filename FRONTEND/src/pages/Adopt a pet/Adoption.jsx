import React from "react";
import "./Adoption.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaPinterestP,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import Beagle from "../../assets/Images/Beagle.jpg";
import persiancat from"../../assets/Images/persiancat.jpg";

const pets = [
  {
    name: "Ronnie",
    age: "Senior",
    gender: "Male",
    breed: "Beagle",
    location: ["Delhi", "Delhi"],
    contactName: "Abhinav Garg",
    date: "03 Aug 2025",
    image: Beagle,
  },
  {
    name: "Zoe",
    age: "Adult",
    gender: "Male",
    breed: "Labrador",
    location: ["Delhi", "Delhi"],
    contactName: "Mohit",
    date: "29 Jul 2025",
    image: persiancat,
  },
  {
    name: "Coco",
    age: "Puppy",
    gender: "Male",
    breed: "Golden Retriever",
    location: ["Hyderabad", "Telangana"],
    contactName: "Indira",
    date: "26 Jul 2025",
    image: "kkk",
  },
  
];

const Adoption = () => {

  
  const handleClearFilters = () => {
    document.querySelectorAll(".filter-box select").forEach((select) => {
      select.selectedIndex = 0;
    });
  };

  return (
    <div className="adoption-container">
      <div className="filter-box">
        <h4>
         🐶   <h5  className="clear-filters" onClick={handleClearFilters}>Clear Filters</h5>
        </h4>
        <div className="filter-group">
          <h5>Pet Type</h5>
          <select>
            <option>Dog</option>
            <option>Cat</option>
          </select>
        </div>
        <div className="filter-group">
          <h5>Search by State</h5>
          <select>
            <option>Delhi</option>
            <option>Maharashtra</option>
            <option>Telangana</option>
          </select>
        </div>
        <div className="filter-group">
          <h5>Search by City</h5>
          <select>
            <option>Delhi</option>
            <option>Mumbai</option>
            <option>Hyderabad</option>
            <option>Ujjain</option>
          </select>
        </div>
        <button className="apply-button">Apply Filter</button>
      </div>

      <div className="cards-section">
        <h2 className="section-title">Dogs Available For Adoption</h2>
        <div className="pet-cards-container">
          {pets.map((pet, index) => (
            <div className="pet-card" key={index}>
              <div className="date-badge">Posted on: {pet.date}</div>
              <img src={pet.image} alt={pet.name} className="pet-image" />
              <h4>{pet.name}</h4>
              <p>
                {pet.gender}, {pet.age}, {pet.breed}
              </p>
              <p>
                {pet.location[0]}, {pet.location[1]}
              </p>
              <hr />
              <div className="contact-section">
                <h5>Contact details -</h5>
                <div className="contact-info">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    alt="user"
                    className="contact-icon"
                  />
                  <div className="contact-text">
                    <p>
                      <strong>Name:</strong> {pet.contactName}
                    </p>
                    <p>
                      <strong>Number:</strong>{" "}
                      <a href="#">Contact Now</a>
                    </p>
                  </div>
                </div>
              </div>
  <hr />
              <div className="social-icons">
                <span className="icon facebook"><FaFacebookF /></span>
                <span className="icon linkedin"><FaLinkedinIn /></span>
                <span className="icon pinterest"><FaPinterestP /></span>
                <span className="icon twitter"><FaTwitter /></span>
                <span className="icon whatsapp"><FaWhatsapp /></span>
              </div>
              <hr />
              <a href="#" className="details-link">
                See more details
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Adoption;
