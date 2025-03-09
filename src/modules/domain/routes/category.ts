import { Router } from "express";
import validateRequestInput from "../../../services/joi";
import * as controller from "../controllers/category"

const categoryRoute = Router();

categoryRoute.post("/addcategory",controller.createCategory)



export default categoryRoute