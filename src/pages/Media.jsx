import React from 'react';
import { Link } from 'react-router-dom';

export default function Media() {
  return (
    <div className="container">
      <header className="navbar">
        <h1>Julian Assange</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/biografia">Biografia</Link>
          <Link to="/timeline">Eventi</Link>
          <Link to="/legal">Vicende Legali</Link>
          <Link to="/media">Media</Link>
          <Link to="/contact">Contatti</Link>
        </nav>
      </header>

      <main>
        <h2>Media e Risonanza</h2>
        <p>Le pubblicazioni di WikiLeaks hanno avuto enorme risonanza mediatica, sollevando questioni etiche e politiche su trasparenza, sicurezza e privacy. Assange è diventato una figura simbolo per la libertà di informazione.</p>
        <img src="/assets/assange-media.jpg" alt="Assange e media" className="cursor-target" />
      </main>
    </div>
  );
}
