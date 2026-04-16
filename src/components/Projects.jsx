import React from 'react';
import ImgProjeto from '../img/projeto.png'
const data = [
  { 
    img: ImgProjeto, 
    titulo: 'Meu Portfólio', 
    link: 'https://github.com/fjsousa32/meu-portfolio' 
  },
  { 
    img: ImgProjeto, 
    titulo: 'Meu Portfólio React', 
    link: 'https://github.com/fjsousa32/meu-portfolio-react' 
  }
];

function Projects() {
  return (
    <section id="projetos">
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Meus Projetos</h2>
      <div className="cards-wrapper" id="render-projetos">
        {data.map((item, index) => (
          <div className="glass-panel p-card" key={index}>
            <img src={item.img} alt={item.titulo} />
            <h3>{item.titulo}</h3>
            <a href={item.link}>Ver GitHub</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
