import express from "express";
import createRehome from "../controller/Rehomecontroller.js";
import { getAllRehome } from "../controller/Rehomecontroller.js";

const rehomeRoutes = express.Router();

rehomeRoutes.post("/", createRehome);
rehomeRoutes.get("/all",getAllRehome);







export default rehomeRoutes;
