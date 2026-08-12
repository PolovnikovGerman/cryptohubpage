import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import TopBanner from './components/TopBanner';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Courses from './components/Courses';
import Leaders from './components/Leaders';
import Projects from './components/Projects';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';

const Landing = () => (
  <>
    <Navbar />
    <TopBanner />
    <Hero />
    <Partners />
    <Courses />
    <Leaders />
    <Projects />
    <Newsletter />
    <Footer />
    <CookieConsent />
  </>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
