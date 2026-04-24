import mongoose from "../config/conn.js";

const dishSearchSchema = new mongoose.Schema({
  dishName: {
    type: String,
    required: true,
    trim: true
  },
  searchedAt: {
    type: Date,
    default: Date.now
  }
});

const DishSearch = mongoose.model("DishSearch", dishSearchSchema);

export default DishSearch;