// src/components/StepCard.jsx
import React from 'react';
import TerminalBlock from './TerminalBlock';

function StepCard({ number, title, children, commands }) {
  return (
    <section className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-100 shadow-sm mb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-2 h-full bg-brand-blue/10"></div>
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <div className="flex shrink-0 items-center justify-center w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue font-black text-xl">
          {number}
        </div>
        <div className="flex-grow w-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
          <div className="text-gray-600 leading-relaxed space-y-4">
            {children}
          </div>
          {commands && commands.length > 0 && <TerminalBlock commands={commands} />}
        </div>
      </div>
    </section>
  );
}

export default StepCard;