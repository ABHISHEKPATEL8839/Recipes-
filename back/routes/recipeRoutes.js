import express from "express";
import {
  getRecipe,
  getAllRecipes
} from "../controllers/recipeController.js";

const router = express.Router();

router.post("/search", getRecipe);
router.get("/", getAllRecipes);

export default router;