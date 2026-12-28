import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { NightField } from './components/NightField';
import { Dossier } from './components/Dossier';
import { Hero } from './components/Hero';
import { PipelineSection } from './components/PipelineSection';
import { EarlyAccess } from './components/EarlyAccess';
import { Footer } from './components/Footer';
import { trackEvent } from './utils/analytics';
import './styles/site.css';

export function App() {
  useEffect(() => {
    trackEvent('page_view', {
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      viewport_width: typeof window !== 'undefined' ? window.innerWidth : 0
    });
  }, []);

  return (
    <div className="app-root">
      <Navbar />
      <main id="main-content">
        <Hero />
        <NightField />
        <Dossier />
        <PipelineSection />
        <EarlyAccess />
      </main>
      <Footer />
    </div>
  );
}

export default App;

