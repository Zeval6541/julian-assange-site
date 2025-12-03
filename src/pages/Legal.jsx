import React from 'react';
import { Link } from 'react-router-dom';

export default function Legal() {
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
        <h2>Vicende Legali</h2>
        <p>Julian Assange è stato coinvolto in numerose battaglie legali, tra cui accuse di violenze sessuali in Svezia e problemi di estradizione verso gli Stati Uniti per la pubblicazione di documenti riservati. Dal 2012 al 2019 ha vissuto nell’ambasciata dell’Ecuador a Londra per evitare l’estradizione.</p>
        <p>Il suo caso ha suscitato dibattiti internazionali su libertà di stampa, trasparenza e diritto all’informazione.</p>
      </main>
    </div>
  );
}
