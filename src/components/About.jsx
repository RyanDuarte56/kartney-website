import React from 'react';
import { GraduationCap, Award, HeartHandshake } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="sobre" className="section section-bg-light about">
      <div className="container about-container">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop" alt="Dr. Kartney Sarmento no consultório" />
        </div>
        <div className="about-content">
          <h2 className="section-title text-left">Sobre o Médico</h2>
          <p className="about-text">
            Eu sou o <strong>Dr. Francisco Kartney Sarmento Pedrosa</strong>. 
            Com um olhar sempre focado no paciente como um todo, minha missão é proporcionar 
            um atendimento que une rigor científico e acolhimento humano. Cada paciente 
            traz uma história única que merece ser ouvida com atenção.
          </p>
          
          <ul className="about-credentials">
            <li>
              <div className="icon-box"><GraduationCap size={24} /></div>
              <div>
                <strong>Formação Acadêmica</strong>
                <span>Graduação em Medicina</span>
              </div>
            </li>
            <li>
              <div className="icon-box"><Award size={24} /></div>
              <div>
                <strong>Especialização</strong>
                <span>Residência Médica em Ortopedia e Traumatologia</span>
              </div>
            </li>
            <li>
              <div className="icon-box"><HeartHandshake size={24} /></div>
              <div>
                <strong>Abordagem</strong>
                <span>Atendimento integral, escuta ativa e tratamento personalizado baseado em evidências.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
