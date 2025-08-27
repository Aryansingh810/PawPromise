import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email"],
      unique: true,
      sparse: true,
    },
    mobile: {
      type: String,
      required: [true, "Mobile is required"],
      unique: true,
      sparse: true, 
      match: [/^[0-9]{10}$/, "Mobile must be 10 digits"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
