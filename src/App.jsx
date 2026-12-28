import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Sense } from './components/Sense';
import { Draft } from './components/Draft';
import { Steps } from './components/Steps';
import { EarlyAccess } from './components/EarlyAccess';
import { Footer } from './components/Footer';
import { trackEvent } from './utils/analytics';
import './styles/site.css';

export function App() {
  const [paused, setPaused] = useState(false);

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
        <Hero paused={paused} onPause={setPaused} />
        <Sense paused={paused} onPause={setPaused} />
        <Draft />
        <Steps />
        <EarlyAccess />
      </main>
      <Footer />
    </div>
  );
}

export default App;
