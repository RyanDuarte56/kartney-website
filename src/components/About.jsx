import React from 'react';
import { GraduationCap, Briefcase, Award, Medal } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="sobre" className="section section-bg-light about">
      <div className="container about-container reveal">
        {/* Foto removida conforme solicitado */}
        
        <div className="about-content">
          <span className="subtitle">Excelência e Cuidado Especializado</span>
          <h2 className="section-title text-left">Dr. Francisco Kartney Sarmento</h2>
          <p className="about-lead">
            Ortopedista e Traumatologista focado em oferecer um atendimento humanizado, 
            unindo vasta experiência prática à constante atualização científica para 
            proporcionar a melhor recuperação aos seus pacientes.
          </p>
          
          <div className="highlights-grid">
            <div className="highlight-item">
              <div className="highlight-icon"><GraduationCap size={24} /></div>
              <div className="highlight-text">
                <h3>Formação Acadêmica</h3>
                <p>Graduação pela UFPB, Residência no IJF (Fortaleza) e Subespecialização em Cirurgia de Joelho pelo ITORK (Recife).</p>
              </div>
            </div>

            <div className="highlight-item">
              <div className="highlight-icon"><Briefcase size={24} /></div>
              <div className="highlight-text">
                <h3>Vasta Experiência</h3>
                <p>Preceptor em residências médicas e médico atuante no Hospital Unimed (JP) e em hospitais públicos de referência.</p>
              </div>
            </div>

            <div className="highlight-item">
              <div className="highlight-icon"><Award size={24} /></div>
              <div className="highlight-text">
                <h3>Especialidades</h3>
                <p>Especialista em Traumato-ortopedia e Cirurgia de Joelho com foco em técnicas minimamente invasivas.</p>
              </div>
            </div>
          </div>

          <div className="societies-minimal">
            <div className="societies-title">
              <Medal size={16} /> Membro Titular:
            </div>
            <div className="tag-cloud">
              <span className="tag-simple">SBOT</span>
              <span className="tag-simple">SBTO</span>
              <span className="tag-simple">SBRATE</span>
              <span className="tag-simple">AMB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
