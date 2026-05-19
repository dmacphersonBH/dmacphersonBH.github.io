// src/components/Header.jsx
import React from 'react';

function Header() {
  return (
    <header className="pt-16 pb-8 text-center px-4">
      <div className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-brand-blue uppercase bg-brand-blue/10 rounded-full">
        The Complete Pipeline
      </div>
      <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 tracking-tight max-w-3xl mx-auto">
        From AI Prompt to Live Website
      </h1>
      <p className="max-w-xl mx-auto text-lg text-gray-600">
        You have an idea. This guide will walk you through asking the AI to build it, setting up your computer, saving your work, and launching it to the world.
      </p>
    </header>
  );
}

export default Header;