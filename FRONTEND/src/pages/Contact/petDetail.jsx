import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./petDetail.css";

const PetDetail = () => {
  const { id } = useParams(); 
  const [pet, setPet] = useState(null);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/information/${id}`);
        setPet(res.data);
      } catch (err) {
        console.error("Error fetching pet:", err);
      }
    };
    fetchPet();
  }, [id]);

  if (!pet) return <p>Loading pet details...</p>;

  return (
    <div className="pet-detail-page">
      <div className="pet-detail-card">
        <div className="pet-detail-image">
          <img
            src={`http://localhost:5000/uploads/${pet.image}`}
            alt={pet.petId?.petName}
          />
        </div>

        <div className="pet-detail-info">
          <h2>{pet.petId?.petName}</h2>
          <p><strong>Type:</strong> {pet.petId?.petType}</p>
          <p><strong>Breed:</strong> {pet.petId?.breed}</p>
          <p><strong>Age:</strong> {pet.petId?.ageGroup}</p>
          <p><strong>Gender:</strong> {pet.petId?.gender}</p>
          <p>{pet.petDescription}</p>
        </div>
      </div>

      
      <div className="pet-health-card">
        <h3>Pet Health & History</h3>
        <ul>
          <li><strong>Vaccinated:</strong> {pet.petId?.vaccinated ? "Yes " : "No "}</li>
          <li><strong>Neutered:</strong> {pet.petId?.neutered ? "Yes " : "No "}</li>
          <li><strong>Spayed:</strong> {pet.petId?.spayed ? "Yes " : "No "}</li>
          <li><strong>Shots Up to Date:</strong> {pet.petId?.shotsUpToDate ? "Yes " : "No "}</li>
          <li><strong>Good with Dogs:</strong> {pet.petId?.goodWithDogs ? "Yes " : "No"}</li>
          <li><strong>Good with Cats:</strong> {pet.petId?.goodWithCats ? "Yes " : "No"}</li>
          <li><strong>Good with Kids:</strong> {pet.petId?.goodWithKids ? "Yes" : "No"}</li>
          <li><strong>Reason for Donation:</strong> {pet.petId?.reasonForDonation || "Not provided"}</li>
        </ul>
      </div>

      
      <div className="pet-contact-card">
        <h3>Contact Owner</h3>
        <p><strong>Name:</strong> {pet.ownerName}</p>
        <p><strong>Phone:</strong> {pet.ownerContact}</p>
        <p><strong>Address:</strong> {pet.ownerAddress}</p>
      </div>

     
      <div className="back-btn">
        <Link to="/adoption" className="btn btn-secondary">
        
        </Link>
      </div>
    </div>
  );
};

export default PetDetail;
