import { useState, useEffect } from "react";
import axios from "axios";
import "./Information.css";
import upload from "../../assets/Images/upload.png";

const Information = () => {
  const [formData, setFormData] = useState({
    ownerName: "",
    ownerAddress: "",
    ownerContact: "",
    petDescription: "",
    image: null,
    petId: "", 
  });

  const [rehomedPets, setRehomedPets] = useState([]);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/rehome/all"); 
        setRehomedPets(res.data);
      } catch (err) {
        console.error(" Error fetching rehome pets:", err);
      }
    };
    fetchPets();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("ownerName", formData.ownerName);
      data.append("ownerAddress", formData.ownerAddress);
      data.append("ownerContact", formData.ownerContact);
      data.append("petDescription", formData.petDescription);

      if (formData.image) {
        data.append("image", formData.image);
      }
      if (formData.petId) {
        data.append("petId", formData.petId); 
      }

      const res = await axios.post(
        "http://localhost:5000/api/information/add",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.success) {
        setFormData({
          ownerName: "",
          ownerAddress: "",
          ownerContact: "",
          petDescription: "",
          image: null,
          petId: "",
        });
      }
    } catch (err) {
      alert("Error while submitting the form");
    }
  };

  return (
    <div className="information">
      <form className="flex-col" onSubmit={handleSubmit}>
      
        <div className="info-img-upload flex-col">
          <p>Upload Pet Image</p>
          <label htmlFor="image">
            <img
              src={formData.image ? URL.createObjectURL(formData.image) : upload}
              alt="Upload Pet"
            />
          </label>
          <input
            type="file"
            id="image"
            name="image"
            onChange={handleFileChange}
            hidden
            required
          />
        </div>

        <div className="info-owner-name flex-col">
          <p>Owner Name</p>
          <input
            type="text"
            name="ownerName"
            value={formData.ownerName}
            onChange={handleChange}
            placeholder="Enter owner's full name"
            required
          />
        </div>

        <div className="info-owner-address flex-col">
          <p>Owner Address</p>
          <textarea
            name="ownerAddress"
            rows="3"
            value={formData.ownerAddress}
            onChange={handleChange}
            placeholder="Enter owner's address"
            required
          ></textarea>
        </div>

     
        <div className="info-owner-contact flex-col">
          <p>Owner Contact Number</p>
          <input
            type="text"
            name="ownerContact"
            value={formData.ownerContact}
            onChange={handleChange}
            placeholder="Enter contact number"
            required
          />
        </div>

        <div className="info-pet-description flex-col">
          <p>Pet Description</p>
          <textarea
            name="petDescription"
            rows="6"
            value={formData.petDescription}
            onChange={handleChange}
            placeholder="Write about the pet here..."
            required
          ></textarea>
        </div>

      
        <div className="info-pet-select flex-col">
          <p>Select Pet (from Rehome)</p>
          <select
            name="petId"
            value={formData.petId}
            onChange={handleChange}
            required
          >
            <option value=""> Select a Pet </option>
            {rehomedPets.length > 0 ? (
              rehomedPets.map((pet) => (
                <option key={pet._id} value={pet._id}>
                  {pet.petName} | {pet.breed} | {pet.gender} | {pet.ageGroup}
                </option>
              ))
            ) : (
              <option disabled>No pets available</option>
            )}
          </select>
        </div>

      
        <button type="submit" className="info-btn">
          ADD PET
        </button>
      </form>
    </div>
  );
};

export default Information;
