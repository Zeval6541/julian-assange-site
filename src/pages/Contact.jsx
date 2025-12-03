import React from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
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
        <h2>Contatti</h2>
        <p>Questo sito è a scopo informativo. Per ulteriori informazioni, consultare fonti ufficiali o media accreditati.</p>

        <form className="cursor-target">
          <label>Nome:
            <input type="text" placeholder="Inserisci il tuo nome" required/>
          </label>
          <label>Email:
            <input type="email" placeholder="Inserisci la tua email" required/>
          </label>
          <label>Messaggio:
            <textarea placeholder="Scrivi qui..." required></textarea>
          </label>
          <button type="submit" className="cursor-target">Invia</button>
        </form>
      </main>
    </div>
  );
}
