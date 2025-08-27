
import PetModel from "../models/ownermodel.js";
import RehomePet from "../models/Rehomemodel.js"; 

export const addPet = async (req, res) => {
  try {
    const { ownerName, ownerAddress, ownerContact, petDescription, petId } = req.body;
    const petImage = req.file ? req.file.filename : null;

   
    let rehomePet = null;
    if (petId) {
      rehomePet = await RehomePet.findById(petId);
      if (!rehomePet) {
        return res.status(404).json({ success: false, message: "RehomePet not found" });
      }
    }

    const newPet = new PetModel({
      ownerName,
      ownerAddress,
      ownerContact,
      petDescription,
      image: petImage,
      petId: rehomePet ? rehomePet._id : null, 
    });

    await newPet.save();

    res.json({ success: true, message: "Pet listed for re-homing!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error adding pet" });
  }
};

export const getAllPets = async (req, res) => {
  try {
    const pets = await PetModel.find()
      .populate("petId", "petName gender ageGroup breed"); 

    res.status(200).json(pets);
  } catch (err) {
    console.error("Error fetching pets:", err);
    res.status(500).json({ success: false, message: "Error fetching pets" });
  }
};

export const getPetById = async (req, res) => {
  try {
    const { id } = req.params;
    const pet = await PetModel.findById(id).populate("petId");

    if (!pet) {
      return res.status(404).json({ success: false, message: "Pet not found" });
    }

    res.status(200).json(pet);
  } catch (err) {
    console.error("Error fetching pet:", err);
    res.status(500).json({ success: false, message: "Error fetching pet" });
  }
};

