import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeedTrain } from './components/FeedTrain';
import { Chart } from './components/Chart';
import { Draft } from './components/Draft';
import { Route } from './components/Route';
import { EarlyAccess } from './components/EarlyAccess';
import { Footer } from './components/Footer';
import { trackEvent } from './utils/analytics';
import './styles/site.css';

export function App() {
  // The post at the reading gate. The train sets it, the chart follows it.
  const [reading, setReading] = useState('bucket');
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
        <Hero />
        <FeedTrain reading={reading} onRead={setReading} paused={paused} onPause={setPaused} />
        <Chart reading={reading} paused={paused} />
        <Draft />
        <Route />
        <EarlyAccess />
      </main>
      <Footer />
    </div>
  );
}

export default App;

