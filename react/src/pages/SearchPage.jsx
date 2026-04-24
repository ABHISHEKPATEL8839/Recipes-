import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SUGGESTIONS = [
  'Butter Chicken', 'Biryani', 'Pasta Carbonara', 'Sushi Rolls',
  'Tacos', 'Pad Thai', 'Chocolate Cake', 'Caesar Salad',
  'Dal Makhani', 'Pizza', 'Ramen', 'Paneer Tikka'
];

const SearchPage = ({ onRecipeFound }) => {
  const [dishName, setDishName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recentRecipes, setRecentRecipes] = useState([]);

  useEffect(() => {
    fetchRecentRecipes();
  }, []);

  const fetchRecentRecipes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/recipes');

      const recipes = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.recipes)
        ? res.data.recipes
        : [];

      setRecentRecipes(recipes.slice(0, 6));
    } catch (e) {
      setRecentRecipes([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!dishName.trim()) return;

    setError('');
    setLoading(true);
    

    try {
      const res = await axios.post('http://localhost:5000/api/recipes/search', {
        dishName: dishName.trim()
      });

      onRecipeFound(res.data.recipe);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestion = (name) => {
    setDishName(name);
  };

  const getDifficultyClass = (d) => {
    if (!d) return '';
    return 'badge badge-' + d.toLowerCase();
  };

  return (
    <div className="search-page">
      <div className="hero">
        <span className="hero-emoji">🍽️</span>
        <h1 className="hero-title">
          What would you like<br />
          to <em>cook today?</em>
        </h1>
        <p className="hero-subtitle">
          Type any dish name and get a full AI-powered recipe instantly
        </p>

        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="search-input"
            placeholder="e.g. Butter Chicken, Pasta, Biryani..."
            value={dishName}
            onChange={(e) => setDishName(e.target.value)}
            disabled={loading}
            autoFocus
          />
          <button
            type="submit"
            className="search-btn"
            disabled={loading || !dishName.trim()}
          >
            {loading ? (
              <>
                <div
                  style={{
                    width: 16,
                    height: 16,
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white',
                    borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite'
                  }}
                />
                Getting Recipe...
              </>
            ) : (
              <>🔍 Get Recipe</>
            )}
          </button>
        </form>

        <div className="suggestions">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              className="suggestion-chip"
              onClick={() => handleSuggestion(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div style={{ padding: '1rem 1.5rem' }}>
          <div className="error-box">
            <span>⚠️</span> {error}
          </div>
        </div>
      )}

      {loading && (
        <div className="loading-container">
          <div className="loading-emoji">👨‍🍳</div>
          <div className="loading-spinner" />
          <p className="loading-text">
            Our AI chef is crafting your recipe...
          </p>
        </div>
      )}

      {!loading && Array.isArray(recentRecipes) && recentRecipes.length > 0 && (
        <section className="popular-section">
          <h2 className="section-title">📖 Recently Found Recipes</h2>
          <div className="recipe-grid">
            {recentRecipes.map((r, i) => (
              <div
                key={r._id || i}
                className="recipe-card"
                style={{ animationDelay: `${i * 0.07}s` }}
                onClick={() => onRecipeFound(r)}
              >
                <div className="recipe-card-header">
                  <h3 className="recipe-card-title">{r.dishName}</h3>
                  {r.difficulty && (
                    <span className={getDifficultyClass(r.difficulty)}>
                      {r.difficulty}
                    </span>
                  )}
                </div>

                <p className="recipe-card-desc">{r.description}</p>

                <div className="recipe-card-meta">
                  {r.cookTime && (
                    <span className="meta-item">⏱ {r.cookTime}</span>
                  )}
                  {r.servings && (
                    <span className="meta-item">
                      👥 {r.servings} servings
                    </span>
                  )}
                  {r.cuisine && (
                    <span className="meta-item">🌍 {r.cuisine}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default SearchPage;