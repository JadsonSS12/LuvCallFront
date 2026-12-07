import React, { useState } from 'react';
import './login.css';

// Ajuste os caminhos conforme a estrutura do seu projeto
import logoImg from '../../assets/LuvCallLogo.png';
import coupleSculptureImg from '../../assets/copy3.png';
import glassHeartImg from '../../assets/glassHeart.png';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login submetido:', { email, password });
  };

  return (
    <div className="lovecall-container">
      {/* Efeitos de luz e reflexo no fundo */}
      <div className="bg-ambient-glow top-left-glow"></div>
      <div className="bg-ambient-glow center-glow"></div>
      <div className="bg-ambient-glow right-glow"></div>
      <div className="floor-reflection"></div>

      {/* Corações de vidro flutuantes (usando mix-blend-mode: screen para remover o fundo preto) */}
      <img
        src={glassHeartImg}
        alt=""
        className="floating-heart heart-top-left"
        aria-hidden="true"
      />
      <img
        src={glassHeartImg}
        alt=""
        className="floating-heart heart-mid-left"
        aria-hidden="true"
      />
      <img
        src={glassHeartImg}
        alt=""
        className="floating-heart heart-bottom-center"
        aria-hidden="true"
      />
      <img
        src={glassHeartImg}
        alt=""
        className="floating-heart heart-mid-right"
        aria-hidden="true"
      />
      <img
        src={glassHeartImg}
        alt=""
        className="floating-heart heart-bottom-right"
        aria-hidden="true"
      />

      {/* Logo Superior Esquerdo */}
      <header className="top-header">
        <img src={logoImg} alt="LoveCall Logo" className="brand-logo-top" />
      </header>

      {/* Conteúdo Principal */}
      <main className="main-content">
        {/* Coluna Esquerda: Escultura 3D + Slogan */}
        <section className="hero-section">
          <div className="sculpture-wrapper">
            <img
              src={coupleSculptureImg}
              alt="Escultura de cristal de casal com árvore de corações"
              className="couple-sculpture"
            />
          </div>

          <div className="hero-text">
            <h1 className="hero-title">
              LOVE IS
              <br />
              CALLING<span className="neon-dot">.</span>
            </h1>
            <p className="hero-subtitle">
              Conecte-se com quem
              <br />
              você realmente <span className="highlight-purple">ama</span>.
            </p>
          </div>
        </section>

        {/* Coluna Direita: Card de Login */}
        <section className="login-section">
          <div className="login-card">
            <div className="card-header">
              <img
                src={logoImg}
                alt="LoveCall"
                className="brand-logo-card"
              />
              <h2 className="card-title">Entrar na sua conta</h2>
              <p className="card-subtitle">
                Continue sua jornada de amor.{' '}
                <span className="purple-heart-icon">💜</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              {/* Input Usuário / E-mail */}
              <div className="input-group">
                <span className="input-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Seu e-mail ou usuário"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {/* Input Senha */}
              <div className="input-group">
                <span className="input-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Mostrar ou ocultar senha"
                >
                  {showPassword ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Botão Principal */}
              <button type="submit" className="submit-btn">
                <span>Entrar</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>

            {/* Divisor */}
            <div className="divider">
              <span>Ou continue com</span>
            </div>

            {/* Botões Sociais */}
            <div className="social-buttons">
              {/* Google */}
              <button type="button" className="social-btn" aria-label="Google">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.1 7.4 24 12 24z"
                  />
                </svg>
              </button>

              {/* GitHub */}
              <button type="button" className="social-btn" aria-label="GitHub">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="#ffffff"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </button>

              {/* Apple */}
              <button type="button" className="social-btn" aria-label="Apple">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="#ffffff"
                >
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
              </button>
            </div>

            {/* Rodapé do Card */}
            <div className="card-footer">
              <a href="#forgot" className="footer-link">
                Esqueceu sua senha?
              </a>
              <span className="footer-separator">|</span>
              <a href="#register" className="footer-link">
                Criar uma conta
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}