import React from 'react';

const Header = ({ page, setPage, onBack }) => {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo" onClick={() => { setPage('search'); onBack(); }}>
          <span className="logo-icon">🍳</span>
          <span className="logo-text">Kitchen<span>Helper</span></span>
        </div>
        <nav className="nav">
          <button
            className={`nav-btn ${page === 'search' ? 'active' : ''}`}
            onClick={() => { setPage('search'); onBack(); }}
          >
            <span>🔍</span>
            <span>Search</span>
          </button>
          <button
            className={`nav-btn ${page === 'saved' ? 'active' : ''}`}
            onClick={() => setPage('saved')}
          >
            <span>📚</span>
            <span>Saved</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
