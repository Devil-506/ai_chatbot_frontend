import { apiUrl, demo } from './config';
import React, { useEffect, useState } from 'react';
import FloatingChatBubble from './components/FloatingChatBubble';
import axios from 'axios';
import './App.css';

const ConnectCareApp = () => {
  const [appState, setAppState] = useState({
    backendStatus: 'connecting',
    message: 'Connexion au serveur...'
  });

  const services = [
    { icon: '💬', title: 'Conversation', description: 'Ouvrez le robot en haut à droite et choisissez une question ou écrivez la vôtre.' },
    { icon: '📋', title: 'Scénarios fictifs', description: 'Utilisez uniquement des exemples inventés, sans données personnelles ou médicales.' },
    { icon: '📥', title: 'Export texte', description: 'Téléchargez la conversation depuis le menu du chat pour relire votre essai.' }
  ];

  useEffect(() => {
    if (demo) return;
    const controller = new AbortController();
    axios.get(`${apiUrl}/api/health`, { signal: controller.signal, timeout: 12000 })
      .then(() => setAppState({ backendStatus: 'connected', message: 'Serveur disponible' }))
      .catch(() => {
        if (!controller.signal.aborted) setAppState({ backendStatus: 'error', message: 'Serveur indisponible' });
      });
    return () => controller.abort();
  }, []);

  const StatusIndicator = () => (
    <div className="status-indicator">
      <div className={`status-dot ${demo ? 'connected' : appState.backendStatus}`} />
      <span role="status">{demo ? 'Démo locale · réponses prédéfinies' : appState.message}</span>
    </div>
  );

  const ServiceGrid = () => (
    <div className="services-grid">
      {services.map((service) => (
        <div key={service.title} className="service-card">
          <div className="service-icon" aria-hidden="true">
            {service.icon}
          </div>
          <h3 className="service-title">{service.title}</h3>
          <p className="service-description">{service.description}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="connectcare-app">
      <div className="animated-background" aria-hidden="true" />
      
      <header className="hero-section">
        <div className="hero-logo" aria-label="Logo ConnectCare">
          ⚕️
        </div>
        <h1 className="hero-title">ConnectCare</h1>
        <p className="hero-subtitle">
          Prototype de messagerie en santé · Aucun diagnostic ni avis médical
        </p>
        <StatusIndicator />
        <p style={{ marginTop: 16 }}>
          <a style={{ color: 'inherit' }} href={demo ? '?' : '?demo'}>
            {demo ? 'Passer au serveur distant' : 'Essayer la démo locale sans serveur'}
          </a>
        </p>
      </header>

      <main className="main-content">
        <section className="services-section" aria-labelledby="services-title">
          <h2 id="services-title" className="section-title">Essayer ConnectCare</h2>
          <ServiceGrid />
        </section>

        <p style={{ textAlign: 'center' }}>En cas d’urgence, contactez immédiatement les services d’urgence locaux.</p>
      </main>

      <FloatingChatBubble />
    </div>
  );
};

export default ConnectCareApp;
