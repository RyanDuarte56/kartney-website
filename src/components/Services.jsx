import React from 'react';
import { Stethoscope, ClipboardPlus, HeartPulse, Activity } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <Stethoscope size={40} />,
      title: "Consultas de Rotina",
      description: "Avaliação médica completa e preventiva para garantir que a sua saúde esteja sempre em dia."
    },
    {
      id: 2,
      icon: <ClipboardPlus size={40} />,
      title: "Acompanhamento Clínico",
      description: "Gerenciamento contínuo de condições de saúde, com ajustes no tratamento conforme necessário."
    },
    {
      id: 3,
      icon: <Activity size={40} />,
      title: "Cirurgia do Joelho",
      description: "Subespecialização em técnicas avançadas e artroscopia para tratamento de lesões complexas do joelho."
    },
    {
      id: 4,
      icon: <Activity size={40} />,
      title: "Segunda Opinião",
      description: "Análise detalhada do seu caso e exames para trazer maior clareza e opções de tratamento."
    }
  ];

  return (
    <section id="atuacao" className="section services">
      <div className="container">
        <h2 className="section-title">Como Posso Ajudar Você</h2>
        
        <div className="services-grid reveal">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
