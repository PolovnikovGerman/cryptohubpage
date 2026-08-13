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
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import { LanguageProvider } from './i18n/LanguageContext';

const Landing = () => (
  <>
    <Navbar />
    <TopBanner />
    <Hero />
    <Partners />
    <Courses />
    <Leaders />
    <Projects />
    <Testimonials />
    <Newsletter />
    <Footer />
    <CookieConsent />
  </>
);

function App() {
  return (
    <div className="App">
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </div>
  );
}

export default App;
