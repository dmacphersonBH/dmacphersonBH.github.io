// src/App.jsx
import React from 'react';
import Header from './components/Header';
import TutorialSteps from './components/TutorialSteps';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-brand-blue/20">
      <Header />
      <main className="px-4">
        <TutorialSteps />
      </main>
      <Footer />
    </div>
  );
}

export default App;