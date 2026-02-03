
import React, { useState } from 'react';
import { OSIModel } from './components/OSIModel';
import { PacketFlow } from './components/PacketFlow';
import { TopologyMap } from './components/TopologyMap';
import { AITutor } from './components/AITutor';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'osi' | 'packet' | 'topology'>('osi');

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <nav className="glass sticky top-0 z-40 border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              NetViz<span className="text-blue-500">Academy</span>
            </h1>
          </div>
          
          <div className="hidden md:flex bg-slate-900/50 p-1 rounded-full border border-white/5">
            <button 
              onClick={() => setActiveTab('osi')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'osi' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              OSI Model
            </button>
            <button 
              onClick={() => setActiveTab('packet')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'packet' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Packet Journey
            </button>
            <button 
              onClick={() => setActiveTab('topology')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'topology' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Topologies
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-block text-xs font-mono text-slate-500 uppercase tracking-tighter">Status: Connected</span>
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-20 pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            The Internet, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Visualized.</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Stop memorizing definitions. Start watching how data actually moves across wires, fibers, and air.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-200 transition-colors shadow-xl">
              Start Learning
            </button>
            <button className="glass px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors border-white/20">
              View Curriculum
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 space-y-24">
        
        {/* Module Switcher (Mobile) */}
        <div className="md:hidden flex flex-col gap-2">
            <button onClick={() => setActiveTab('osi')} className={`p-4 rounded-xl border ${activeTab === 'osi' ? 'bg-blue-600 border-blue-400' : 'bg-slate-800 border-white/5'}`}>OSI Model</button>
            <button onClick={() => setActiveTab('packet')} className={`p-4 rounded-xl border ${activeTab === 'packet' ? 'bg-blue-600 border-blue-400' : 'bg-slate-800 border-white/5'}`}>Packet Journey</button>
            <button onClick={() => setActiveTab('topology')} className={`p-4 rounded-xl border ${activeTab === 'topology' ? 'bg-blue-600 border-blue-400' : 'bg-slate-800 border-white/5'}`}>Topologies</button>
        </div>

        {/* Dynamic Section Rendering */}
        <section className="animate-in fade-in duration-700">
          {activeTab === 'osi' && (
            <div className="space-y-12">
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold text-white mb-2">The OSI Reference Model</h3>
                <p className="text-slate-400">The blueprint that makes the internet work.</p>
              </div>
              <OSIModel />
            </div>
          )}

          {activeTab === 'packet' && (
            <div className="space-y-12">
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold text-white mb-2">Real-time Packet Visualization</h3>
                <p className="text-slate-400">Tracing a request from your browser to a remote server.</p>
              </div>
              <PacketFlow />
            </div>
          )}

          {activeTab === 'topology' && (
            <div className="space-y-12">
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold text-white mb-2">Network Topologies</h3>
                <p className="text-slate-400">How devices are physically and logically connected.</p>
              </div>
              <TopologyMap />
            </div>
          )}
        </section>

        {/* Feature Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
          <div className="glass p-6 rounded-2xl hover:border-blue-500/50 transition-colors">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Interactive Simulations</h4>
            <p className="text-slate-400 text-sm">Every diagram is interactive. Change parameters and see the network adapt instantly.</p>
          </div>
          <div className="glass p-6 rounded-2xl hover:border-emerald-500/50 transition-colors">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Gemini AI Tutor</h4>
            <p className="text-slate-400 text-sm">Stuck? Our AI tutor knows everything about TCP congestion control and DNSSEC.</p>
          </div>
          <div className="glass p-6 rounded-2xl hover:border-amber-500/50 transition-colors">
            <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Bite-sized Lessons</h4>
            <p className="text-slate-400 text-sm">Master complex topics like BGP and IPv6 in 5-minute animated modules.</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-white/5 py-12 text-center text-slate-500">
        <p>© 2024 NetViz Academy. Powered by Gemini Pro.</p>
      </footer>

      {/* Floating AI Assistant */}
      <AITutor />
    </div>
  );
};

export default App;
