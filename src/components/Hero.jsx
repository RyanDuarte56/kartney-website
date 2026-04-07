import React from 'react';
import { MessageCircle, CalendarDays } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-text">
          <span className="badge">Cuidado Médico Humanizado</span>
          <h1>Dr. Kartney Sarmento</h1>
          <h2>Especialista em Ortopedia e Traumatologia</h2>
          <p className="hero-subtitle">
            Aliando ciência, empatia e constante atualização para oferecer o melhor
            cuidado para a sua saúde e bem-estar.
          </p>
          <div className="hero-buttons">
            <a href="https://wa.me/5583991052050" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp hero-btn">
              <MessageCircle size={20} /> Entrar em Contato
            </a>
            <a href="#agendamento" className="btn btn-primary hero-btn">
              <CalendarDays size={20} /> Agendar Consulta
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            {/* O usuário poderá colocar uma foto profissional aqui */}
            <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop" alt="Dr. Kartney Sarmento em atendimento" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
