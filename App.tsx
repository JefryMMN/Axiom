import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Work from './components/Work';
import Services from './components/Services';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Cursor from './components/Cursor';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Cursor />
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      <main className={`bg-dark min-h-screen transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar />
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Services />
        <Stats />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default App;