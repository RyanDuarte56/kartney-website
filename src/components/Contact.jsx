import React from 'react';
import { MessageCircle, MapPin, Mail, PhoneCall } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const phoneNumber = '5583991052050';
    const text = `*Nova mensagem do site*%0A%0A*Nome:* ${name}%0A*E-mail:* ${email}%0A*Mensagem:* ${message}`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="contato" className="section contact">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info reveal">
            <h2 className="section-title text-left" style={{ color: 'var(--white)' }}>Agende sua Consulta</h2>
            <p className="contact-desc">
              Estamos prontos para atender você com o cuidado que você merece. 
              Entre em contato agora mesmo e encontre o melhor horário para a sua consulta.
            </p>
            
            <div className="contact-methods">
              <a href="https://wa.me/5583991052050" target="_blank" rel="noopener noreferrer" className="method-item">
                <div className="method-icon whatsapp-bg"><MessageCircle size={24} /></div>
                <div>
                  <h4>WhatsApp (Dr. Kartney)</h4>
                  <span>(83) 99105-2050</span>
                </div>
              </a>
              
              <div className="method-item">
                <div className="method-icon"><PhoneCall size={24} /></div>
                <div>
                  <h4>Telefone (Clínica)</h4>
                  <span>(83) 3034-4141</span>
                </div>
              </div>

              <a href="https://wa.me/5583998517027" target="_blank" rel="noopener noreferrer" className="method-item">
                <div className="method-icon whatsapp-bg"><MessageCircle size={24} /></div>
                <div>
                  <h4>WhatsApp (Clínica)</h4>
                  <span>(83) 99851-7027</span>
                </div>
              </a>
              
              <div className="method-item">
                <div className="method-icon"><Mail size={24} /></div>
                <div>
                  <h4>E-mail</h4>
                  <span>kartneysarmento@gmail.com</span>
                </div>
              </div>
              
              <div className="method-item" style={{ gridColumn: '1 / -1' }}>
                <div className="method-icon"><MapPin size={24} /></div>
                <div>
                  <h4>Endereço (Clínica Ortopédica)</h4>
                  <span>Av. São Gonçalo, 250, Manaíra<br/>CEP: 58038-330, João Pessoa - PB</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container reveal">
            <h3 className="form-title">Envie uma Mensagem</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nome Completo</label>
                <input type="text" id="name" placeholder="Digite seu nome" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" placeholder="Digite seu melhor e-mail" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Como podemos ajudar?</label>
                <textarea id="message" rows="4" placeholder="Escreva sua mensagem aqui..." required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary form-submit">
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
