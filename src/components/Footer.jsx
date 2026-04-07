import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>Dr. Kartney Sarmento</h2>
            <p>Especialista em Ortopedia e Traumatologia</p>
            <p className="crm">CRM/PB 5804 | TEOT 11037 | RQE 3233</p>
          </div>
          
          <div className="footer-links">
            <h3>Navegação</h3>
            <ul>
              <li><a href="#sobre">Sobre Mim</a></li>
              <li><a href="#atuacao">Áreas de Atuação</a></li>
              <li><a href="#diferenciais">Diferenciais</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          
          <div className="footer-social">
            <h3>Redes Sociais</h3>
            <div className="footer-links" style={{marginTop: '-1.5rem'}}>
              <ul>
                <li><a href="https://instagram.com/ortopedicajp" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram (@ortopedicajp)</a></li>
                <li><a href="#" aria-label="Facebook">Facebook</a></li>
                <li><a href="#" aria-label="LinkedIn">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Dr. Kartney Sarmento. Todos os direitos reservados.</p>
          <p className="developer-credit">Desenvolvido com foco em Resultados Médicos.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
