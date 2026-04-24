import Recipe from "../models/Recipe.js";
import DishSearch from "../models/DishSearch.js";

export const getRecipe = async (req, res) => {
  try {
    const { dishName } = req.body;

    if (!dishName) {
      return res.status(400).json({ error: "Dish name is required" });
    }

    const mockRecipe = {
      dishName,
      description: "Test recipe working",
      cuisine: "Demo",
      cookTime: "30 mins",
      servings: 2,
      difficulty: "Easy",
      ingredients: [{ name: "Rice", amount: "1 cup" }],
      steps: ["Step 1", "Step 2"],
      tips: ["Simple cooking"]
    };

    res.json({
      recipe: mockRecipe,
      fromCache: false
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(recipes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
};

function generateMockRecipe(dishName) {
  return {
    dishName,
    description: `Delicious ${dishName} recipe`,
    cuisine: "International",
    cookTime: "30 mins",
    servings: 4,
    difficulty: "Medium",
    ingredients: [{ name: "Sample ingredient", amount: "1 cup" }],
    steps: ["Step 1", "Step 2"],
    tips: ["Use fresh ingredients"],
  };
}