import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import necessário para redirecionar
import axios from 'axios'; // Import necessário para requisições HTTP
import './login.css';

import logoImg from '../../assets/LuvCallLogo.png';
import coupleSculptureImg from '../../assets/copy3.png';
import glassHeartImg from '../../assets/glassHeart.png';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Estados para controlar feedback de login
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate(); // Hook para redirecionar

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      // Faz a requisição POST para a rota de login do backend
      // Nota: A URL base deve bater com o seu backend. Se o backend estiver no ar, é essa abaixo.
      const response = await axios.post('http://localhost:3000/users/login', {
        email,
        password
      });

      // A resposta do seu backend tem o formato: { user: {...}, token: "..." }
      const { token, user } = response.data;

      // 1. Salvar o token no localStorage para ser usado em outras requisições
      localStorage.setItem('token', token);
      
      // 2. (Opcional) Salvar os dados do usuário para usar na interface
      localStorage.setItem('user', JSON.stringify(user));

      // 3. Redirecionar o usuário para a página principal (dashboard/chat)
      // Altere '/home' para a rota real da sua aplicação após o login
      navigate('/homepage'); 

    } catch (error) {
      // Tratamento de erro (senha incorreta, servidor offline, etc)
      if (error.response && error.response.data && error.response.data.error) {
        setErrorMsg(error.response.data.error);
      } else {
        setErrorMsg('Erro ao conectar com o servidor. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lovecall-container">
      {/* ... (Seus efeitos de luz e corações flutuantes mantidos iguais) ... */}
      <div className="bg-ambient-glow top-left-glow"></div>
      <div className="bg-ambient-glow center-glow"></div>
      <div className="bg-ambient-glow right-glow"></div>
      <div className="floor-reflection"></div>

      <img src={glassHeartImg} alt="" className="floating-heart heart-top-left" aria-hidden="true" />
      <img src={glassHeartImg} alt="" className="floating-heart heart-mid-left" aria-hidden="true" />
      <img src={glassHeartImg} alt="" className="floating-heart heart-bottom-center" aria-hidden="true" />
      <img src={glassHeartImg} alt="" className="floating-heart heart-mid-right" aria-hidden="true" />
      <img src={glassHeartImg} alt="" className="floating-heart heart-bottom-right" aria-hidden="true" />

      <header className="top-header">
        <img src={logoImg} alt="LoveCall Logo" className="brand-logo-top" />
      </header>

      <main className="main-content">
        <section className="hero-section">
          {/* ... (Sua seção hero mantida igual) ... */}
          <div className="sculpture-wrapper">
            <img src={coupleSculptureImg} alt="Escultura" className="couple-sculpture" />
          </div>
          <div className="hero-text">
            <h1 className="hero-title">
              LOVE IS<br />CALLING<span className="neon-dot">.</span>
            </h1>
            <p className="hero-subtitle">
              Conecte-se com quem<br />você realmente <span className="highlight-purple">ama</span>.
            </p>
          </div>
        </section>

        <section className="login-section">
          <div className="login-card">
            <div className="card-header">
              <img src={logoImg} alt="LoveCall" className="brand-logo-card" />
              <h2 className="card-title">Entrar na sua conta</h2>
              <p className="card-subtitle">
                Continue sua jornada de amor. <span className="purple-heart-icon">💜</span>
              </p>
            </div>

            {/* Exibição da mensagem de erro */}
            {errorMsg && (
              <div style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '15px', fontSize: '14px', backgroundColor: 'rgba(255, 77, 77, 0.1)', padding: '8px', borderRadius: '8px' }}>
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="input-group">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                  disabled={loading}
                />
              </div>

              <div className="input-group">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                  disabled={loading}
                />
                <button
                  type="button"
                  className="toggle-password-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Mostrar ou ocultar senha"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  )}
                </button>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                <span>{loading ? 'Entrando...' : 'Entrar'}</span>
                {!loading && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                )}
              </button>
            </form>

            {/* ... (Divisor, botões sociais e rodapé mantidos iguais) ... */}
            <div className="divider"><span>Ou continue com</span></div>
            {/* ... botões sociais ... */}
            <div className="card-footer">
              <a href="#forgot" className="footer-link">Esqueceu sua senha?</a>
              <span className="footer-separator">|</span>
              <a href="#register" className="footer-link">Criar uma conta</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}