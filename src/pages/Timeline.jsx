import React from 'react';
import { Link } from 'react-router-dom';
import InfiniteMenu from '../components/InfiniteMenu';

const eventiItems = [
  { image: '/assets/assange-1971.jpg', link: '#', title: '1971', description: 'Nascita a Townsville, Australia' },
  { image: '/assets/assange-2006.jpg', link: '#', title: '2006', description: 'Fondazione di WikiLeaks' },
  { image: '/assets/assange-2010.jpg', link: '#', title: '2010', description: 'Pubblicazione Collateral Murder' },
  { image: '/assets/assange-2012.jpg', link: '#', title: '2012', description: 'Asilo ambasciata Ecuador' },
  { image: '/assets/assange-2019.jpg', link: '#', title: '2019', description: 'Arresto e battaglie legali' },
];

export default function Timeline() {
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
        <h2>Eventi principali</h2>
        <p>Scorri gli eventi più significativi della vita di Julian Assange e della storia di WikiLeaks.</p>

        <div style={{ height: '600px', position: 'relative' }}>
          <InfiniteMenu items={eventiItems} />
        </div>
      </main>
    </div>
  );
}
