import React from 'react';
import { Users, Clock, ThumbsUp, Medal } from 'lucide-react';
import './Achievements.css';

const Achievements = () => {
  const stats = [
    { id: 1, icon: <Clock size={32} />, number: '10+', label: 'Anos de Experiência' },
    { id: 2, icon: <Users size={32} />, number: '5.000+', label: 'Pacientes Atendidos' },
    { id: 3, icon: <ThumbsUp size={32} />, number: '99%', label: 'Satisfação' },
    { id: 4, icon: <Medal size={32} />, number: '15+', label: 'Certificações' },
  ];

  return (
    <section id="diferenciais" className="section achievements">
      <div className="container">
        <div className="achievements-grid">
          {stats.map(stat => (
            <div key={stat.id} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <h3 className="stat-number">{stat.number}</h3>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
