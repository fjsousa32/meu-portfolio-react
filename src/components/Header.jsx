import React from 'react';

function Header({ toggleTheme, isDark }) {
  return (
    <header className="glass-panel">
      <h3>Francisco José de Sousa</h3>
      <nav>
        <a href="#sobre">Sobre mim</a>
        <a href="#projetos">Projetos</a>
        <button id="theme-toggle" onClick={toggleTheme}>
          {isDark ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
        </button>
      </nav>
    </header>
  );
}

export default Header;