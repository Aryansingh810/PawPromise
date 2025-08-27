import mongoose from "mongoose";

const RehomePetSchema = new mongoose.Schema({
  petName: { type: String, required: true },
  petType: { type: String, enum: ["dog", "cat", "other"], required: true },
  breed: { 
    type: String, 
    enum: [
      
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
    ], 
    required: true 
  },
  ageGroup: { 
    type: String, 
    enum: ["puppyhood", "adolescence", "adulthood", "senior"], 
    required: true 
  },
  gender: { type: String, enum: ["male", "female"], required: true },
  vaccinated: { type: Boolean, required: true },
  neutered: { type: Boolean, required: true },
  spayed: { type: Boolean, required: true },
  shotsUpToDate: { type: Boolean, required: true },
  goodWithDogs: { type: Boolean, required: true },
  goodWithCats: { type: Boolean, required: true },
  goodWithKids: { type: Boolean, required: true },
  reasonForDonation: { type: String, required: true },
}, { timestamps: true });

const RehomePet = mongoose.model("RehomePet", RehomePetSchema);

export default RehomePet;