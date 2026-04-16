import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Footer from './components/Footer';
import BackgroundBlobs from './components/BackgroundBlobs';
import './App.css';

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <>
      <BackgroundBlobs />
      <Header toggleTheme={toggleTheme} isDark={isDark} />
      <main>
        <About />
        <Projects />
      </main>
      <Footer />
    </>
  );
}

export default App;