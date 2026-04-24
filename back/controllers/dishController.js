import DishSearch from "../models/DishSearch.js";
import Recipe from "../models/Recipe.js";

export const getSearchHistory = async (req, res) => {
  try {
    const history = await DishSearch.find()
      .sort({ searchedAt: -1 })
      .limit(10);

    res.json(history);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
};

export const getSavedRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });

    res.json(recipes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch saved recipes" });
  }
};

export const deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;

    await Recipe.findByIdAndDelete(id);

    res.json({ message: "Recipe deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete recipe" });
  }
};