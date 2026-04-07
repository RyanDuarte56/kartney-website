import React from 'react';
import { Menu, Phone, Calendar } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <h2>Dr. Kartney Sarmento</h2>
          <span>Ortopedia e Traumatologia</span>
        </div>
        
        <nav className="nav-desktop">
          <ul>
            <li><a href="#sobre">Sobre Mim</a></li>
            <li><a href="#atuacao">Áreas de Atuação</a></li>
            <li><a href="#diferenciais">Diferenciais</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <a href="#agendamento" className="btn btn-outline">
            <Calendar size={18} /> Agendar
          </a>
          <button className="menu-btn">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
