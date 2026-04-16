import React from 'react';
import perfil from '../img/perfil.jpeg';

function About() {
  return (
    <section id="sobre" className="glass-panel">
      <img src= {perfil} alt="Francisco José Perfil" />
      <h1>Olá, eu sou Francisco José</h1>
      <p style={{ marginTop: '10px' }}>
        Sou estudante de Tecnologias em Sistemas para a Internet, sou uma pessoa tranquila, tenho 39 anos, amigável e companheiro.
      </p>
    </section>
  );
}

export default About;