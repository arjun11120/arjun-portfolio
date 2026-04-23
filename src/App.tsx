import React from 'react';
import { Navbar } from './components/Navbar';
import { SocialSidebar } from './components/SocialSidebar';
import { Hero } from './components/Hero';
import { Quote } from './components/Quote';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { AboutMe } from './components/AboutMe';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background selection:bg-secondary/30">
      <Navbar />
      <SocialSidebar />
      
      <main className="max-w-5xl mx-auto px-6 overflow-x-hidden">
        <Hero />
        <Quote />
        <Projects />
        <Skills />
        <AboutMe />
        <Contacts />
      </main>

      <Footer />
    </div>
  );
}

