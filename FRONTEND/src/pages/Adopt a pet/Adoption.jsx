import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Adoption.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaPinterestP,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import userimage from "../../assets/Images/userimage.png";

const Adoption = () => {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/information/all");
        console.log(" Adoption Pets:", res.data);
        setPets(res.data);
      } catch (err) {
        console.error(" Error fetching pets:", err);
      }
    };

    fetchPets();
  }, []);

  return (
    <div className="adoption-container">
      <div className="cards-section">
        <h2 className="section-title">Pets Available For Adoption</h2>
        <div className="pet-cards-container">
          {pets.length > 0 ? (
            pets.map((pet) => {
              const petName = pet.petId?.petName || "Unnamed Pet";
              const petUrl = `http://localhost:3000/pet/${pet._id}`;
              const imageUrl = `http://localhost:5000/uploads/${pet.image}`;
              const shareText = `Check out this pet for adoption: ${petName} - ${petUrl}`;

              return (
                <div className="pet-card" key={pet._id}>
                  <img
                    src={imageUrl}
                    alt={petName}
                    className="pet-image"
                  />

                  <h4>{petName}</h4>
                  <p>
                    {pet.petId?.gender || "N/A"},{" "}
                    {pet.petId?.ageGroup ? `${pet.petId.ageGroup} ` : "N/A"},{" "}
                    {pet.petId?.breed || "N/A"}
                  </p>
                  <p>{pet.petDescription}</p>

                  <hr />

                  <div className="contact-section">
                    <h5>Contact details -</h5>
                    <div className="contact-info">
                      <img src={userimage} alt="user" className="contact-icon" />
                      <div className="contact-text">
                        <p>
                          <strong>Name:</strong> {pet.ownerName}
                        </p>
                        <p>
                          <strong>Contact:</strong>{" "}
                          <Link className="contact-btn" to={`/pet/${pet._id}`}>
                            Contact
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>

                  <hr />

                  {/* ✅ Social Share Links */}
                  <div className="social-icons">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        petUrl
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon facebook"
                    >
                      <FaFacebookF />
                    </a>

                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                        petUrl
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon linkedin"
                    >
                      <FaLinkedinIn />
                    </a>

                    <a
                      href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
                        petUrl
                      )}&media=${encodeURIComponent(
                        imageUrl
                      )}&description=${encodeURIComponent(petName)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon pinterest"
                    >
                      <FaPinterestP />
                    </a>

                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        shareText
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon twitter"
                    >
                      <FaTwitter />
                    </a>

                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                        shareText
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon whatsapp"
                    >
                      <FaWhatsapp />
                    </a>
                  </div>
                  <hr />
                </div>
              );
            })
          ) : (
            <p>No pets available for adoption right now.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Adoption;
