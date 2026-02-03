
import React, { useState, useEffect } from 'react';

const STEPS = [
  { id: 'dns', name: 'DNS Lookup', desc: 'Finding the server\'s IP address...', color: 'text-amber-400' },
  { id: 'tcp', name: 'TCP Handshake', desc: 'Establishing a secure connection (SYN-ACK)...', color: 'text-emerald-400' },
  { id: 'http', name: 'HTTP Request', desc: 'Sending GET /index.html...', color: 'text-blue-400' },
  { id: 'response', name: 'Server Response', desc: 'Server sends 200 OK + Content...', color: 'text-rose-400' }
];

export const PacketFlow: React.FC = () => {
  const [activeStep, setActiveStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      setActiveStep(0);
      interval = setInterval(() => {
        setActiveStep(prev => {
          if (prev >= STEPS.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const reset = () => {
    setIsPlaying(false);
    setActiveStep(-1);
  };

  return (
    <div className="glass p-8 rounded-3xl overflow-hidden relative">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">The Packet's Quest</h3>
          <p className="text-slate-400">Watch how a single request travels across the world.</p>
        </div>
        <div className="flex gap-4">
          {!isPlaying ? (
            <button 
              onClick={() => setIsPlaying(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>
              Start Animation
            </button>
          ) : (
            <button 
              onClick={reset}
              className="bg-rose-600 hover:bg-rose-500 text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="relative h-64 flex items-center justify-between px-10">
        {/* Connection Lines */}
        <div className="absolute left-20 right-20 top-1/2 h-1 bg-slate-800 -translate-y-1/2 z-0">
          {activeStep >= 0 && (
            <div 
              className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-[3500ms] ease-linear"
              style={{ width: `${(activeStep + 1) * 25}%` }}
            />
          )}
        </div>

        {/* Nodes */}
        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-20 h-20 rounded-2xl glass flex items-center justify-center transition-all duration-500 ${activeStep === -1 ? 'ring-2 ring-blue-500' : 'opacity-60'}`}>
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </div>
          <span className="mt-3 font-bold text-sm">Client</span>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-20 h-20 rounded-2xl glass flex items-center justify-center transition-all duration-500 ${activeStep === 0 ? 'ring-2 ring-amber-500 scale-110' : 'opacity-60'}`}>
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3c1.788 0 3.442.467 4.87 1.287l.054.09m-3.44 2.04C12.991 9.201 12 12.483 12 16" /></svg>
          </div>
          <span className="mt-3 font-bold text-sm">DNS Server</span>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-20 h-20 rounded-2xl glass flex items-center justify-center transition-all duration-500 ${activeStep === 1 || activeStep === 2 ? 'ring-2 ring-emerald-500 scale-110' : 'opacity-60'}`}>
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>
          </div>
          <span className="mt-3 font-bold text-sm">Router</span>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-20 h-20 rounded-2xl glass flex items-center justify-center transition-all duration-500 ${activeStep === 3 ? 'ring-2 ring-rose-500 scale-110 shadow-rose-500/50' : 'opacity-60'}`}>
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          </div>
          <span className="mt-3 font-bold text-sm">Web Server</span>
        </div>
      </div>

      <div className="mt-12 min-h-[100px] flex justify-center">
        {activeStep >= 0 ? (
          <div className="text-center animate-in fade-in slide-in-from-top-4 duration-500">
            <h4 className={`text-2xl font-black mb-2 ${STEPS[activeStep].color}`}>
              Step {activeStep + 1}: {STEPS[activeStep].name}
            </h4>
            <p className="text-xl text-slate-300">
              {STEPS[activeStep].desc}
            </p>
          </div>
        ) : (
          <p className="text-slate-500 text-lg">Click start to see the network in action...</p>
        )}
      </div>

      {/* Moving Packet */}
      {isPlaying && activeStep >= 0 && (
        <div 
          className="absolute h-6 w-10 bg-blue-500 rounded flex items-center justify-center text-[10px] font-bold text-white shadow-lg transition-all duration-[3500ms] ease-linear z-20 pointer-events-none"
          style={{ 
            left: `${15 + (activeStep * 25)}%`, 
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        >
          PKT
        </div>
      )}
    </div>
  );
};
