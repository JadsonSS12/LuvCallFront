import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './homepage.css';

// Componentes de Ícone (você pode trocar por react-icons se preferir)
const IconHome = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const IconMessage = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const IconPartner = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconProfile = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconBell = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
const IconHeart = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const IconChevronRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>;

const IconMenu = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

export default function Homepage() {
  const [userName, setUserName] = useState('...');
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    // Função para buscar os dados do usuário
    const fetchUserData = async () => {
      try {
        // 1. Recupera o token e o ID do usuário logado
        const token = localStorage.getItem('token');
        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (!token || !storedUser || !storedUser.id) {
          // Se não tiver token ou ID, volta para o login
          navigate('/login'); 
          return;
        }

        // 2. Faz a requisição para o backend
        const response = await axios.get(`http://localhost:3000/users/${storedUser.id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        // 3. Atualiza o estado com o nome vindo do banco
        // Pega apenas o primeiro nome para ficar igual ao protótipo (ex: "Marina Silva" -> "Marina")
        const firstName = response.data.name.split(' ')[0];
        setUserName(firstName);

      } catch (error) {
        console.error("Erro ao buscar dados do usuário:", error);
        // Se o token expirou, volta pro login
        if (error.response?.status === 401) {
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  // Data atual formatada (Ex: QUARTA-FEIRA, 12 DE JUNHO)
  const currentDate = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long'
  }).format(new Date()).toUpperCase();

  return (
    <div className={`home-container ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
      
      {/* SIDEBAR LATERAL */}
      <aside className="sidebar">
        
        {/* CABEÇALHO DA SIDEBAR (Logo e Botão de Toggle) */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon"><IconHeart /></div>
            <span className="logo-text">Entre<span>Nós</span></span>
          </div>
          
          {/* Botão hamburger para recolher/expandir */}
          <button 
            className="toggle-sidebar-btn" 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-label="Toggle Sidebar"
          >
            <IconMenu />
          </button>
        </div>

        <nav className="sidebar-nav">
          {/* Adicionamos title para que o usuário veja o nome ao passar o mouse quando recolhido */}
          <a href="#home" className="nav-item active" title="Início">
            <IconHome /> <span className="nav-text">Início</span>
          </a>
          <a href="#messages" className="nav-item" title="Mensagens">
            <IconMessage /> <span className="nav-text">Mensagens</span> 
            <span className="badge">2</span>
          </a>
          <a href="#partner" className="nav-item" title="Criar parceiro">
            <IconPartner /> <span className="nav-text">Criar parceiro</span>
          </a>
          <a href="#profile" className="nav-item" title="Meu perfil">
            <IconProfile /> <span className="nav-text">Meu perfil</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile-mini">
            <div className="avatar-mini">{userName.substring(0, 2).toUpperCase()}</div>
            <div className="user-info">
              <span className="user-name">{userName}</span>
              <span className="user-role">Meu perfil</span>
            </div>
            <button className="more-btn">...</button>
          </div>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="main-dashboard">
        {/* Header Superior */}
        <header className="dashboard-header">
          <div className="greeting">
            <p className="date-text">{currentDate}</p>
            <h1 className="title-text">
              Olá, {loading ? '...' : userName} <span className="heart-icon-sm">♡</span>
            </h1>
            <p className="subtitle-text">Como está o seu coração hoje?</p>
          </div>
          <button className="notification-btn">
            <IconBell />
            <span className="notification-dot"></span>
          </button>
        </header>

        {/* Banner Roxo */}
        <section className="hero-banner">
          <div className="banner-content">
            <div className="status-badge">
              <span className="status-dot"></span> ALEX ESTÁ ONLINE
            </div>
            <h2 className="banner-title">Um espaço só de vocês<br/>dois.</h2>
            <p className="banner-subtitle">
              Converse, compartilhe e fortaleça essa conexão especial, um<br/>momento de cada vez.
            </p>
            <button className="banner-cta">
              Escrever uma mensagem <IconChevronRight />
            </button>
          </div>
          <div className="banner-illustration">
            {/* Aqui entraria a imagem do avatar 3D. Usando um placeholder para exemplo */}
            <div className="avatar-placeholder"></div>
            <div className="floating-heart-bg"><IconHeart /></div>
          </div>
        </section>

        {/* Seção: Continue de onde parou */}
        <section className="section-continue">
          <div className="section-header">
            <div>
              <p className="section-tag">SEU MOMENTO</p>
              <h3 className="section-title">Continue de onde parou</h3>
            </div>
            <a href="#all-chats" className="link-view-all">Ver conversa</a>
          </div>

          <div className="chat-card">
            <div className="chat-avatar-area">
              <div className="avatar-placeholder-sm"></div>
              <div className="online-dot"></div>
            </div>
            <div className="chat-info">
              <span className="chat-name">Alex</span>
              <span className="chat-role">Parceiro</span>
            </div>
            <div className="chat-message-preview">
              "Estava pensando em você. Como foi o seu dia?"
            </div>
            <div className="chat-meta">
              <span className="time">Há 8 minutos</span>
              <button className="btn-arrow"><IconChevronRight /></button>
            </div>
          </div>
        </section>

        {/* Seção: Pergunta do dia */}
        <section className="section-daily-question">
          <div className="question-card">
            <div className="question-icon-area">
               <IconHeart />
            </div>
            <div className="question-content">
              <p className="question-tag">PERGUNTA DO DIA</p>
              <h4 className="question-text">O que te fez sorrir hoje?</h4>
              <p className="question-subtext">Compartilhe um pequeno momento com Alex.</p>
            </div>
            <button className="btn-answer">
              Responder <IconChevronRight />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}