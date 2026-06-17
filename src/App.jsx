import React from 'react';
import Navbar     from './components/Navbar/Navbar';
import Hero       from './components/Hero/Hero';
import Philosophy from './components/Philosophy/Philosophy';
import Services   from './components/Services/Services';
import Process    from './components/Process/Process';
import Portfolio  from './components/Portfolio/Portfolio';
import About      from './components/About/About';
import Contact    from './components/Contact/Contact';
import Footer     from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Philosophy />
        <Services />
        <Process />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
