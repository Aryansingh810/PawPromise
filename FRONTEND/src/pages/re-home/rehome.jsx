import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { useContext, useState } from "react";
import rehomeValidation from "../../validations/rehomevalidation";
import axios from "axios";
import cat from "../../assets/Images/cat.png";
import dog from "../../assets/Images/dog.png";
import { AppContext } from "../../context/AppContext";

import "./Rehome.css";

const Rehome = () => {
  const navigate = useNavigate();
  const { isLoggedIn, setShowLogin } = useContext(AppContext);

  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  
  const dogBreeds = [
    "Labrador", 
    "German Shepherd", 
    "Pug", 
    "Husky",
    "Golden Retriever",
    "Bulldog",
    "Beagle",
    "Rottweiler",
    "Yorkshire Terrier",
    "Dachshund",
    "Mixed Breed",
    "Unknown"
  ];

  const catBreeds = [
    "Persian", 
    "Maine Coon", 
    "British Shorthair", 
    "Ragdoll",
    "Bengal",
    "Siamese",
    "Abyssinian",
    "Russian Blue",
    "Scottish Fold",
    "Sphynx",
    "Mixed Breed",
    "Unknown"
  ];

  const formik = useFormik({
    initialValues: {
      petName: "",
      petType: "",
      breed: "",
      ageGroup: "",
      gender: "",
      vaccinated: "",
      neutered: "",
      spayed: "",
      shotsUpToDate: "",
      goodWithDogs: "",
      goodWithCats: "",
      goodWithKids: "",
      reasonForDonation: "",
    },
    validationSchema: rehomeValidation,
    onSubmit: async (values) => {
      console.log("Form submission started");
      console.log("Formik errors:", formik.errors);
      console.log("Formik touched:", formik.touched);
      console.log("Form is valid:", formik.isValid);
      
      if (!isLoggedIn) {
        console.log("User not logged in, showing login");
        setShowLogin(true);
        return;
      }

      setSubmitting(true);

      try {
        
        console.log("Raw form values:", values);
        
        
        const submitData = {
          petName: values.petName?.trim(),
          petType: values.petType,
          breed: values.breed,
          ageGroup: values.ageGroup,
          gender: values.gender,
          
          vaccinated: values.vaccinated === true || values.vaccinated === "true",
          neutered: values.neutered === true || values.neutered === "true", 
          spayed: values.spayed === true || values.spayed === "true",
          shotsUpToDate: values.shotsUpToDate === true || values.shotsUpToDate === "true",
          goodWithDogs: values.goodWithDogs === true || values.goodWithDogs === "true",
          goodWithCats: values.goodWithCats === true || values.goodWithCats === "true",
          goodWithKids: values.goodWithKids === true || values.goodWithKids === "true",
          reasonForDonation: values.reasonForDonation?.trim(),
        };

      
        if (!submitData.petName || !submitData.petType || !submitData.breed || !submitData.ageGroup || !submitData.gender || !submitData.reasonForDonation) {
          alert("Please fill in all required fields");
          return;
        }

       
        const booleanFields = ['vaccinated', 'neutered', 'spayed', 'shotsUpToDate', 'goodWithDogs', 'goodWithCats', 'goodWithKids'];
        const emptyBooleanFields = booleanFields.filter(field => 
          values[field] === "" || values[field] === null || values[field] === undefined
        );
        
        if (emptyBooleanFields.length > 0) {
          alert(`Please answer all yes/no questions: ${emptyBooleanFields.join(', ')}`);
          return;
        }

        console.log("Final submit data:", submitData);

        const response = await axios.post("http://localhost:5000/api/rehome", submitData);
        console.log("Server response:", response.data);

        if (response.status === 201 || response.status === 200) {
          console.log("Pet saved successfully!");
          
          
          setShowSuccess(true);

          formik.resetForm();

          
          setTimeout(() => {
            setShowSuccess(false);
            console.log("Navigating to /information");
            navigate("/information");
          }, 2000);
        } else {
          throw new Error("Unexpected response status: " + response.status);
        }

      } catch (err) {
        console.error("Full error object:", err);
        console.error("Error response:", err.response);
        
        let errorMessage = "Failed to save pet information";
        
        if (err.response) {
         
          console.error("Server error status:", err.response.status);
          console.error("Server error data:", err.response.data);
          
          if (err.response.data?.message) {
            errorMessage = err.response.data.message;
          } else if (err.response.data?.errors) {
            if (Array.isArray(err.response.data.errors)) {
              errorMessage = err.response.data.errors.join(", ");
            } else {
              errorMessage = JSON.stringify(err.response.data.errors);
            }
          } else if (err.response.data?.error) {
            errorMessage = err.response.data.error;
          } else {
            errorMessage = `Server error: ${err.response.status}`;
          }
        } else if (err.request) {
          
          console.error("Network error:", err.request);
          errorMessage = "Network error - please check your connection";
        } else {
         
          console.error("Error message:", err.message);
          errorMessage = err.message;
        }
        
        alert(`Error: ${errorMessage}`);
      } finally {
        setSubmitting(false);
      }
    },
  });


  const handlePetTypeClick = (type) => {
    if (!submitting) {
      console.log(`Selecting pet type: ${type}`);
      formik.setFieldValue("petType", type);
      formik.setFieldValue("breed", "");
      console.log("Pet type after setting:", formik.values.petType);
    }
  };

  return (
    <div className="container rehome-form my-5">
      <h2 className="text-center mb-4">Rehome a Pet</h2>


      {showSuccess && (
        <div className="success-popup">
          <div className="popup-content">
            <h4>Pet listed successfully!</h4>
            <p>Redirecting...</p>
          </div>
        </div>
      )}

      <form onSubmit={formik.handleSubmit}>
       
        <div className="form-group mb-3">
          <label>Pet's Name</label>
          <input
            type="text"
            name="petName"
            className="form-control small-input"
            placeholder="Enter your pet's name..."
            value={formik.values.petName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={submitting}
          />
          {formik.touched.petName && formik.errors.petName && (
            <div className="text-danger">{formik.errors.petName}</div>
          )}
        </div>

        
        <label className="form-label">Pet Type?</label>
        <div className="pet-type-options mb-3">
          <div
            className={`option-btn ${formik.values.petType === "dog" ? "active" : ""} ${submitting ? "disabled" : ""}`}
            onClick={() => handlePetTypeClick("dog")}
            style={{cursor: submitting ? 'not-allowed' : 'pointer'}}
          >
            <img src={dog} alt="Dog" />
            <div>Dog</div>
          </div>
          <div
            className={`option-btn ${formik.values.petType === "cat" ? "active" : ""} ${submitting ? "disabled" : ""}`}
            onClick={() => handlePetTypeClick("cat")}
            style={{cursor: submitting ? 'not-allowed' : 'pointer'}}
          >
            <img src={cat} alt="Cat" />
            <div>Cat</div>
          </div>
        </div>
        {formik.touched.petType && formik.errors.petType && (
          <div className="text-danger">{formik.errors.petType}</div>
        )}

        {formik.values.petType && formik.values.petType !== "" ? (
          <div className="form-group mb-3">
            <label>Pet Breed</label>
            <select
              name="breed"
              className="form-control small-input breed-select"
              value={formik.values.breed}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={submitting}
              style={{display: 'block', width: '100%'}} // Ensure it's visible
            >
              <option value="">Select breed...</option>
              {(formik.values.petType === "dog" ? dogBreeds : catBreeds).map((breed) => (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              ))}
            </select>
            {formik.touched.breed && formik.errors.breed && (
              <div className="text-danger">{formik.errors.breed}</div>
            )}
          </div>
        ) : (
          <div className="form-group mb-3">
            <p style={{color: '#666', fontStyle: 'italic'}}>Please select a pet type first to see breed options.</p>
          </div>
        )}

        <div className="form-group mb-3">
          <label>Age of your Pet?</label>
          <select
            name="ageGroup"
            className="form-control small-input breed-select"
            value={formik.values.ageGroup}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={submitting}
          >
            <option value="">Select age group...</option>
            <option value="puppyhood">Puppyhood — Upto 6 Months</option>
            <option value="adolescence">Adolescence — 6 - 18 Months</option>
            <option value="adulthood">Adulthood — 1.5 - 3 years</option>
            <option value="senior">Senior — 3 years or more</option>
          </select>
          {formik.touched.ageGroup && formik.errors.ageGroup && (
            <div className="text-danger">{formik.errors.ageGroup}</div>
          )}
        </div>

        
        <label>Pet Gender?</label>
        <div className="d-flex gap-3 mb-3">
          <button
            type="button"
            className={`btn btn-lg ${formik.values.gender === "male" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => formik.setFieldValue("gender", "male")}
            disabled={submitting}
          >
            Male
          </button>
          <button
            type="button"
            className={`btn btn-lg ${formik.values.gender === "female" ? "btn-danger" : "btn-outline-danger"}`}
            onClick={() => formik.setFieldValue("gender", "female")}
            disabled={submitting}
          >
            Female
          </button>
        </div>
        {formik.touched.gender && formik.errors.gender && (
          <div className="text-danger">{formik.errors.gender}</div>
        )}

        {[
          { field: "vaccinated", label: "Pet Vaccinated?" },
          { field: "neutered", label: "Pet Neutered?" },
          { field: "spayed", label: "Pet Spayed?" },
          { field: "shotsUpToDate", label: "Pet shots up to date?" },
          { field: "goodWithDogs", label: "Good with dogs?" },
          { field: "goodWithCats", label: "Good with cats?" },
          { field: "goodWithKids", label: "Good with kids?" },
        ].map((item, idx) => (
          <div className="mb-3" key={idx}>
            <label>{item.label}</label>
            <div className="d-flex gap-3 mt-2">
              <button
                type="button"
                className={`btn btn-lg ${formik.values[item.field] === true ? "btn-success" : "btn-outline-success"}`}
                onClick={() => formik.setFieldValue(item.field, true)}
                disabled={submitting}
              >
                Yes
              </button>
              <button
                type="button"
                className={`btn btn-lg ${formik.values[item.field] === false ? "btn-secondary" : "btn-outline-secondary"}`}
                onClick={() => formik.setFieldValue(item.field, false)}
                disabled={submitting}
              >
                No
              </button>
            </div>
            {formik.touched[item.field] && formik.errors[item.field] && (
              <div className="text-danger">{formik.errors[item.field]}</div>
            )}
          </div>
        ))}

        
        <div className="form-group mb-4">
          <label>Why do you want to donate the Pet?</label>
          <textarea
            name="reasonForDonation"
            rows="4"
            className="form-control"
            placeholder="Please explain..."
            value={formik.values.reasonForDonation}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={submitting}
          ></textarea>
          {formik.touched.reasonForDonation && formik.errors.reasonForDonation && (
            <div className="text-danger">{formik.errors.reasonForDonation}</div>
          )}
        </div>

        <button 
          type="submit" 
          className="btn btn-primary btn-submit btn-lg"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default Rehome;