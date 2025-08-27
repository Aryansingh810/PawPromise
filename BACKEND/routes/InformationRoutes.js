import multer from "multer";
import express from "express";
import { addPet,getAllPets,getPetById} from "../controller/informationcontroller.js";



const informationRoutes = express.Router();

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });


informationRoutes.post("/add", upload.single("image"), addPet);


informationRoutes.get("/all", getAllPets);
informationRoutes.get("/:id",getPetById);

export default informationRoutes;