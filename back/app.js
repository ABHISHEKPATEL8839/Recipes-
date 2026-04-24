import express from 'express'
import mongoose from './config/conn.js';
import cors from 'cors'
import dotenv  from 'dotenv'


import recipeRoutes from './routes/recipeRoutes.js'
import dishRoutes from './routes/dishRoutes.js'

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/recipes', recipeRoutes);
app.use('/api/dishes', dishRoutes);

app.get('/', (req, res) => {
  res.json({ message: '🍳 Kitchen Helper API is running!' });
});

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kitchen-helper';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
