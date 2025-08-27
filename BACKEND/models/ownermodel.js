import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    petId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RehomePet", 
      required: true,
    },
    ownerName: {
      type: String,
      required: true,
      trim: true,
    },
    ownerAddress: {
      type: String,
      required: true,
      trim: true,
    },
    ownerContact: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/, 
    },
    petDescription: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String, 
      required: true,
    },
  },
  { timestamps: true } 
);

const PetModel = mongoose.model("Pets", petSchema);

export default PetModel;
