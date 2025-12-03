import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TargetCursor from './components/TargetCursor';

// Pagine
import Home from './pages/Home';
import Biografia from './pages/Biografia';
import Timeline from './pages/Timeline';
import Legal from './pages/Legal';
import Media from './pages/Media';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      {/* Cursor globale */}
      <TargetCursor spinDuration={2} hideDefaultCursor={true} parallaxOn={true} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/biografia" element={<Biografia />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/media" element={<Media />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
