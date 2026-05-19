// src/components/TerminalBlock.jsx
import React, { useState } from 'react';

function TerminalBlock({ commands }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    const text = commands.filter(cmd => !cmd.startsWith('//') && !cmd.startsWith('#')).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 bg-brand-dark rounded-xl overflow-hidden shadow-inner">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 border-b border-gray-700">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/20"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
        </div>
        <button 
          onClick={copyToClipboard}
          className="text-[10px] uppercase font-bold text-gray-400 hover:text-white transition-colors"
        >
          {copied ? 'Copied!' : 'Copy Commands'}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <code className="text-sm font-mono text-emerald-400 whitespace-pre">
          {commands.map((cmd, i) => {
            const isComment = cmd.startsWith('//') || cmd.startsWith('#');
            return (
              <div key={i} className={`flex ${isComment ? 'text-gray-500 italic' : ''}`}>
                {!isComment && <span className="text-gray-600 mr-4 select-none">$</span>}
                <span>{cmd}</span>
              </div>
            );
          })}
        </code>
      </div>
    </div>
  );
}

export default TerminalBlock;