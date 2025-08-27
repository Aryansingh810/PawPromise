import RehomePet from "../models/Rehomemodel.js";



 const createRehome = async (req, res) => {
  try {
    const newPet = new RehomePet(req.body);
    await newPet.save();
    res.status(201).json({ message: "Pet rehome info saved successfully", pet: newPet });
  } catch (error) {
    res.status(400).json({ message: "Error saving pet info", error });
  }
};

export const getAllRehome = async (req, res) => {
  try {
    const pets = await RehomePet.find();
    console.log("Fetched pets:", pets);
    res.status(200).json(pets);
  } catch (error) {
    console.error("Error fetching pets:", error);
    res.status(500).json({ message: "Error fetching pets", error });
  }
};






export default createRehome;


