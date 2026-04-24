import express from "express";
import {
  getSearchHistory,
  getSavedRecipes,
  deleteRecipe
} from "../controllers/dishController.js";

const router = express.Router();

// Get search history
router.get("/history", getSearchHistory);

// Get saved recipes
router.get("/saved", getSavedRecipes);

// Delete recipe by ID
router.delete("/:id", deleteRecipe);

export default router;