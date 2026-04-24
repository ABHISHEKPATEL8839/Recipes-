import mongoose from "../config/conn.js";

const recipeSchema = new mongoose.Schema({
  dishName: {
    type: String,
    required: true,
    trim: true
  },
  ingredients: [{
    name: String,
    amount: String
  }],
  steps: [String],
  cookTime: String,
  servings: Number,
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  },
  cuisine: String,
  description: String,
  tips: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// 👇 IMPORTANT FIX
const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;
