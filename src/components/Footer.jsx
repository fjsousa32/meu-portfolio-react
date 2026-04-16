import React from 'react';

function Footer() {
  return (
    <footer className="glass-panel">
      <p>&copy; 2026 Criado por Francisco José</p>
      <div className="social">
        <a href="mailto:fjsousa32@gmail.com ">
          <i className="fas fa-envelope"></i>
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://instagram.com/franciscojsousa123">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="#">
          <i className="fab fa-linkedin"></i>
        </a>
      </div>
    </footer>
  );
}

export default Footer;