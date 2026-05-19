// src/components/Term.jsx
import React, { useState } from 'react';

function Term({ name, definition }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <span className="relative inline-flex items-center group">
      <span className="font-semibold text-brand-blue border-b border-dotted border-brand-blue">
        {name}
      </span>
      <button 
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="ml-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold rounded-full bg-gray-200 text-gray-600 hover:bg-brand-blue hover:text-white transition-colors cursor-help"
        aria-label="More info"
      >
        i
      </button>
      
      {isVisible && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-50 leading-relaxed">
          {definition}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-900"></div>
        </div>
      )}
    </span>
  );
}

export default Term;