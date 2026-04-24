import React from 'react';

const RecipePage = ({ recipe, onBack }) => {
  const {
    dishName, description, cuisine, cookTime, servings,
    difficulty, ingredients, steps, tips
  } = recipe;

  const getDifficultyClass = (d) => {
    if (!d) return 'badge badge-medium';
    return 'badge badge-' + d.toLowerCase();
  };

  return (
    <div className="recipe-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Search
      </button>

      {/* Hero Section */}
      <div className="recipe-hero">
        {cuisine && <p className="recipe-cuisine">🌍 {cuisine}</p>}
        <h1 className="recipe-title">{dishName}</h1>
        {description && <p className="recipe-description">{description}</p>}

        <div className="recipe-stats">
          {cookTime && (
            <div className="stat-card">
              <span className="stat-value">⏱</span>
              <span className="stat-label">{cookTime}</span>
            </div>
          )}
          {servings && (
            <div className="stat-card">
              <span className="stat-value">{servings}</span>
              <span className="stat-label">Servings</span>
            </div>
          )}
          {difficulty && (
            <div className="stat-card">
              <span className={getDifficultyClass(difficulty)} style={{ display: 'inline-block', marginTop: 4 }}>
                {difficulty}
              </span>
              <span className="stat-label">Difficulty</span>
            </div>
          )}
          {ingredients && (
            <div className="stat-card">
              <span className="stat-value">{ingredients.length}</span>
              <span className="stat-label">Ingredients</span>
            </div>
          )}
        </div>
      </div>

      {/* Two-column body */}
      <div className="recipe-body">
        {/* Left: Ingredients */}
        <div>
          {ingredients && ingredients.length > 0 && (
            <div className="recipe-section">
              <h2 className="recipe-section-title">🛒 Ingredients</h2>
              <ul className="ingredient-list">
                {ingredients.map((ing, i) => (
                  <li key={i} className="ingredient-item">
                    <span className="ingredient-name">{ing.name}</span>
                    <span className="ingredient-amount">{ing.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tips && tips.length > 0 && (
            <div className="recipe-section">
              <h2 className="recipe-section-title">💡 Chef's Tips</h2>
              <ul className="tips-list">
                {tips.map((tip, i) => (
                  <li key={i} className="tip-item">{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right: Steps */}
        <div>
          {steps && steps.length > 0 && (
            <div className="recipe-section">
              <h2 className="recipe-section-title">👨‍🍳 Instructions</h2>
              <ol className="steps-list">
                {steps.map((step, i) => (
                  <li key={i} className="step-item" style={{ animationDelay: `${i * 0.05}s` }}>
                    <span className="step-number">{i + 1}</span>
                    <span className="step-text">
                      {step.replace(/^step\s*\d+:?\s*/i, '')}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>

      {/* Print/Share Row */}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => window.print()}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            color: 'var(--text-muted)',
            padding: '0.6rem 1.2rem',
            borderRadius: '50px',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            transition: 'all 0.2s'
          }}
        >
          🖨️ Print Recipe
        </button>
        <button
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: `Recipe: ${dishName}`, text: description || `Check out this ${dishName} recipe!`, url: window.location.href });
            } else {
              navigator.clipboard.writeText(window.location.href);
              alert('Link copied!');
            }
          }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            color: 'var(--text-muted)',
            padding: '0.6rem 1.2rem',
            borderRadius: '50px',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            transition: 'all 0.2s'
          }}
        >
          🔗 Share Recipe
        </button>
      </div>
    </div>
  );
};

export default RecipePage;
