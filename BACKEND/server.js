import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import router from "./routes/authRoutes.js";
import rehomeRoutes from "./routes/RehomeRoutes.js";
import informationRoutes from "./routes/InformationRoutes.js";



import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());


app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use("/api/auth", router);
app.use("/api/rehome", rehomeRoutes);
app.use("/api/information", informationRoutes);



connectDB();

const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("hello");
});

app.listen(port, () => {
  console.log(`server started at port ${port}`);
});
