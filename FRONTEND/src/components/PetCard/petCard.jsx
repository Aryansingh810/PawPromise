import "./petCard.css";

import goldenretriver from "../../assets/Images/goldenretriver.jpg";
import persiancat from "../../assets/Images/persiancat.jpg";
import Beagle from "../../assets/Images/Beagle.jpg";
import siamese from "../../assets/Images/siamese.jpg";

const pets = [
  {
    name: "Charlie",
    breed: "Golden Retriever",
    species: "Dog",
    age: "1 year",
    donatedOn: "2025-07-21",
    image: goldenretriver,
  },
  {
    name: "Bella",
    breed: "Persian Cat",
    species: "Cat",
    age: "1.5 years",
    donatedOn: "2025-07-18",
    image: persiancat,
  },
  {
    name: "Max",
    breed: "Beagle",
    species: "Dog",
    age: "3 years",
    donatedOn: "2025-07-10",
    image: Beagle,
  },
  {
    name: "Luna",
    breed: "Siamese",
    species: "Cat",
    age: "1 year",
    donatedOn: "2025-07-05",
    image: siamese,
  },
];

const PetCards = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">🐾 Recently Donated Pets</h2>
      <div className="row g-4">
        {pets.map((pet, index) => (
          <div className="col-md-6" key={index}>
            <div className="card horizontal-card shadow-sm d-flex flex-row align-items-center p-3">
              <div className="image-wrapper">
                <img
                  src={pet.image}
                  className="pet-image"
                  alt={pet.name}
                />
              </div>
              <div className="card-body">
                <h5 className="card-title">{pet.name}</h5>
                <p className="card-text mb-1"><strong>Breed:</strong> {pet.breed}</p>
                <p className="card-text mb-1"><strong>Species:</strong> {pet.species}</p>
                <p className="card-text mb-1"><strong>Age:</strong> {pet.age}</p>
                <p className="card-text text-muted"><strong>Donated On:</strong> {pet.donatedOn}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetCards;
 