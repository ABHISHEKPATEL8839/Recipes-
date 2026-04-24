import React, { useState } from 'react';
import '../src/Styles.css';
import '../src/App.css';
import Header from './component/Header';
import SearchPage from './pages/SearchPage';
import RecipePage from './pages/RecipePage';
import SavedPage from './pages/SavePage';

function App() {
  const [page, setPage] = useState('search');
  const [currentRecipe, setCurrentRecipe] = useState(null);

  const handleRecipeFound = (recipe) => {
    setCurrentRecipe(recipe);
    setPage('recipe');
  };

  const handleBack = () => {
    setCurrentRecipe(null);
    setPage('search');
  };

  return (
    <div className="app">
      <Header page={page} setPage={setPage} onBack={handleBack} />
      <main className="main-content">
        {page === 'search' && <SearchPage onRecipeFound={handleRecipeFound} />}
        {page === 'recipe' && currentRecipe && (
          <RecipePage recipe={currentRecipe} onBack={handleBack} />
        )}
        {page === 'saved' && (
          <SavedPage onViewRecipe={(r) => { setCurrentRecipe(r); setPage('recipe'); }} />
        )}
      </main>
    </div>
  );
}

export default App;
