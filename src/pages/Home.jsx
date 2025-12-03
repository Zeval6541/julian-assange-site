import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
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
        <h2>Benvenuto</h2>
        <p>Questo sito offre informazioni dettagliate su Julian Assange, il fondatore di WikiLeaks, le sue vicende legali, eventi principali e risonanza mediatica.</p>
        <button className="cursor-target">Scopri di più</button>
      </main>
    </div>
  );
}
