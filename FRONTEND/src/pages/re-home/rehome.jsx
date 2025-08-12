import { useState } from "react";
import cat from "../../assets/Images/cat.png";
import dog from "../../assets/Images/dog.png";
import "./Rehome.css";

const Rehome = () => {
  const [selectedPet, setSelectedPet] = useState(null);

  return (
    <div className="container rehome-form my-5">
      <h2 className="text-center mb-4">Rehome a Pet</h2>
      <form>
        <div className="form-group mb-3">
          <label >Pet's Name</label>
          <br />
          <input
            type="text"
            className="form-control small-input"
            placeholder="Please enter your pet's name..."
          />
        </div>

        <label className="form-label">Pet Type?</label>
      
        <div className="pet-type-options">
          <div
            className={`option-btn ${selectedPet === "dog" ? "active" : ""}`}
            onClick={() => setSelectedPet("dog")}
          >
            <img src={dog} alt="Dog" />
            <div>Dog</div>
          </div>
          <div
            className={`option-btn ${selectedPet === "cat" ? "active" : ""}`}
            onClick={() => setSelectedPet("cat")}
          >
            <img src={cat} alt="Cat" />
            <div>Cat</div>
          </div>
        </div>

        <div className="form-group mb-3">
          <label>Pet Breed</label>
          <select className="form-control small-input breed-select">
            <option>Select breed here...</option>
          </select>
        </div>

        <div className="form-group mb-3">
  <label>Age of your Pet?</label>
  
  <select className="form-control small-input breed-select">
    <option value="puppyhood">Puppyhood — Upto 6 Months</option>
    <option value="adolescence">Adolescence — 6 - 18 Months</option>
    <option value="adulthood">Adulthood — 1.5 - 3 years</option>
    <option value="senior">Senior — 3 years or more</option>
  </select>
</div>


        <label>Pet Gender?</label>
        <div className="d-flex gap-3 mb-3">
          <button type="button" className="btn btn-outline-primary">
            Male
          </button>
          <button type="button" className="btn btn-outline-danger">
            Female
          </button>
        </div>

        {[
          {
            label: "Pet Vaccination?",
            yes: "Yes, Pet is Vaccinated",
            no: "No, Pet is not Vaccinated",
          },
          {
            label: "Pet Neutered?",
            yes: "Yes, Pet is Neutered",
            no: "No, Pet is not Neutered",
          },
          {
            label: "Pet Spayed?",
            yes: "Yes, Pet is Spayed",
            no: "No, Pet is not Spayed",
          },
          {
            label: "Pet shots upto date?",
            yes: "Yes, Shots upto date",
            no: "No, Shots not upto date",
          },
          {
            label: "Pet is good with dogs?",
            yes: "Yes, Good with dogs",
            no: "No, Not Good with dogs",
          },
          {
            label: "Pet is good with cats?",
            yes: "Yes, Good with cats",
            no: "No, Not Good with cats",
          },
          {
            label: "Pet is good with kids?",
            yes: "Yes, Good with kids",
            no: "No, Not Good with kids",
          },
        ].map((field, index) => (
          <div className="mb-3" key={index}>
            <label>{field.label}</label>
            <div className="d-flex gap-3 mt-2">
              <button type="button" className="btn btn-outline-success">
                {field.yes}
              </button>
              <button type="button" className="btn btn-outline-secondary">
                {field.no}
              </button>
            </div>
          </div>
        ))}

        <div className="form-group mb-4">
          <label>Why do you want to donate the Pet?</label>
          <textarea
            rows="4"
            className="form-control"
            placeholder="Please explain why you want to donate the pet..."
          ></textarea>
        </div>

        <button className="btn btn-primary btn-submit">Submit</button>
      </form>
    </div>
  );
};

export default Rehome;
