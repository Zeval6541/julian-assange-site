import React from 'react';
import { Link } from 'react-router-dom';

export default function Biografia() {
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
        <h2>Biografia</h2>
        <p>Julian Assange è nato il 3 luglio 1971 a Townsville, in Australia. Fin da giovane ha mostrato grande interesse per la programmazione e l’informatica. Negli anni successivi si è concentrato sulla libertà di informazione e sulla trasparenza governativa, portando alla fondazione di WikiLeaks nel 2006.</p>
        <img src="/assets/assange-1971.jpg" alt="Assange giovane" className="cursor-target" />
        <p>La sua vita è segnata da vicende legali, asilo politico e numerose pubblicazioni che hanno avuto risonanza globale.</p>
      </main>
    </div>
  );
}
