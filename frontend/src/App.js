import React, { useState } from 'react';
import './App.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AIChat } from './components/AIChat';
import { Toaster } from './components/ui/sonner';

function App() {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    // In a real app, this would trigger translation
    console.log('Language changed to:', langCode);
  };

  return (
    <div className="App">
      <Header 
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
      />
      
      <main>
        <Hero />
        <Services />
        <Contact />
      </main>

      <Footer />
      
      <AIChat />
      
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
