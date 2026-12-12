import React, { useState } from 'react';
import './Home.css';
import logoImg from '../../assets/LuvCallLogo.png';
import coupleImg from '../../assets/copy3.png';
import glassHeartImg from '../../assets/glassHeart.png';

const Home = ({ onStartCall }) => {
  const [activeNav, setActiveNav] = useState('Home');

  const navItems = ['Home', 'Matches', 'Dating History', 'Connect', 'U&Me'];

  return (
    <div className="luvcall-home">
      {/* Corações de Vidro Decorativos nos Cantos */}
      <img
        src={glassHeartImg}
        alt=""
        aria-hidden="true"
        className="corner-heart corner-heart-top-left"
      />
      <div className="bg-heart-silhouette" aria-hidden="true" />
      <img
        src={glassHeartImg}
        alt=""
        aria-hidden="true"
        className="corner-heart corner-heart-bottom-right"
      />

      {/* Cabeçalho / Navegação */}
      <header className="luvcall-header">
        <a href="#home" className="luvcall-logo-link" aria-label="LuvCall Home">
          <img
            src={logoImg}
            alt="LuvCall Logo"
            className="luvcall-logo-img"
          />
        </a>

        <nav className="luvcall-nav" aria-label="Navegação Principal">
          <ul>
            {navItems.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={`nav-link ${activeNav === item ? 'active' : ''}`}
                  onClick={() => setActiveNav(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Conteúdo Principal (Hero Section) */}
      <main className="luvcall-hero">
        {/* Coluna Esquerda: Textos e CTA */}
        <section className="hero-content">
          <p className="hero-subtitle">
            GET CONNECTED WITH <br />
            <span className="subtitle-highlight">YOUR REAL LOVE.</span>
          </p>

          <h1 className="hero-title">
            LOVE IS <br />
            CALLING<span className="title-dot">.</span>
          </h1>

          <button
            type="button"
            className="cta-button"
            onClick={onStartCall}
          >
            TAKE THE CALL.
          </button>
        </section>

        {/* Coluna Direita: Arte 3D em Vidro */}
        <section className="hero-visual">
          {/* Coração de vidro flutuante secundário */}
          <img
            src={glassHeartImg}
            alt="Coração de vidro translúcido"
            className="floating-glass-heart"
          />

          {/* Escultura principal do casal de vidro */}
          <img
            src={coupleImg}
            alt="Casal de vidro se abraçando com corações iluminados"
            className="couple-glass-art"
          />
        </section>
      </main>
    </div>
  );
};

export default Home;