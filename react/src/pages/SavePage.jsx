import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SavedPage = ({ onViewRecipe }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchSaved();
  }, []);

  const fetchSaved = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/dishes/saved"
      );

      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.recipes)
        ? res.data.recipes
        : [];

      setRecipes(data);
    } catch (e) {
      console.error(e);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this recipe?')) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/dishes/${id}`
      );

      setRecipes(prev => prev.filter(r => r._id !== id));
    } catch (e) {
      alert('Failed to delete');
    }
  };

  const filtered = Array.isArray(recipes)
    ? recipes.filter(r =>
        r.dishName?.toLowerCase().includes(search.toLowerCase()) ||
        (r.cuisine && r.cuisine.toLowerCase().includes(search.toLowerCase()))
      )
    : [];

  const getDiffClass = (d) => {
    if (!d) return '';
    return 'badge badge-' + d.toLowerCase();
  };

  return (
    <div className="saved-page">
      <div className="page-header">
        <h1 className="page-title">📚 Saved Recipes</h1>
        <p className="page-subtitle">
          {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} discovered
        </p>
      </div>

      {recipes.length > 3 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <input
            type="text"
            placeholder="🔍 Filter recipes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '50px',
              padding: '0.7rem 1.3rem',
              color: 'var(--text)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              width: '100%',
              maxWidth: '400px',
              outline: 'none'
            }}
          />
        </div>
      )}

      {loading && (
        <div className="loading-container">
          <div className="loading-spinner" />
          <p className="loading-text">Loading saved recipes...</p>
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">🍽️</span>
          <h2 className="empty-title">
            {search ? 'No matching recipes' : 'No recipes yet'}
          </h2>
          <p className="empty-text">
            {search
              ? 'Try a different search term'
              : 'Search for any dish to get started!'}
          </p>
        </div>
      )}

      <div className="recipe-grid">
        {filtered.map((r, i) => (
          <div
            key={r._id || i}
            className="recipe-card"
            style={{ animationDelay: `${i * 0.06}s`, position: 'relative' }}
            onClick={() => onViewRecipe(r)}
          >
            <button
              onClick={(e) => handleDelete(e, r._id)}
              style={{
                position: 'absolute',
                top: '0.8rem',
                right: '0.8rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem',
                opacity: 0.4
              }}
              title="Delete recipe"
            >
              🗑️
            </button>

            <div className="recipe-card-header" style={{ paddingRight: '2rem' }}>
              <h3 className="recipe-card-title">{r.dishName}</h3>
              {r.difficulty && (
                <span className={getDiffClass(r.difficulty)}>
                  {r.difficulty}
                </span>
              )}
            </div>

            <p className="recipe-card-desc">{r.description}</p>

            <div className="recipe-card-meta">
              {r.cookTime && <span className="meta-item">⏱ {r.cookTime}</span>}
              {r.servings && <span className="meta-item">👥 {r.servings}</span>}
              {r.cuisine && <span className="meta-item">🌍 {r.cuisine}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedPage;