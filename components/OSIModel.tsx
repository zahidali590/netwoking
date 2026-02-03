
import React, { useState } from 'react';
import { OSI_LAYERS_DATA } from '../constants';
import { LayerInfo } from '../types';

export const OSIModel: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<LayerInfo | null>(null);

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      <div className="w-full lg:w-1/2 flex flex-col gap-2">
        {OSI_LAYERS_DATA.map((layer) => (
          <button
            key={layer.layer}
            onClick={() => setSelectedLayer(layer)}
            className={`group relative overflow-hidden p-4 rounded-xl border transition-all duration-300 ${
              selectedLayer?.layer === layer.layer
                ? 'border-white/40 ring-2 ring-white/10 scale-105 shadow-lg z-10'
                : 'border-white/5 bg-slate-800/40 hover:bg-slate-800/60'
            }`}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-2 ${layer.color}`} />
            <div className="flex justify-between items-center ml-4">
              <div className="text-left">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">
                  Layer {layer.layer}
                </span>
                <h4 className="text-xl font-bold text-white">{layer.name}</h4>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono text-slate-400 bg-slate-900/50 px-2 py-1 rounded">
                  {layer.unit}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="w-full lg:w-1/2 min-h-[400px]">
        {selectedLayer ? (
          <div className="glass p-8 rounded-2xl sticky top-24 animate-in fade-in slide-in-from-right-10 duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-full ${selectedLayer.color} flex items-center justify-center text-white font-bold text-xl`}>
                {selectedLayer.layer}
              </div>
              <div>
                <h3 className="text-3xl font-extrabold text-white">{selectedLayer.name} Layer</h3>
                <p className="text-slate-400">Data Unit: {selectedLayer.unit}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h5 className="text-sm font-bold uppercase text-slate-500 mb-2 tracking-widest">Responsibilities</h5>
                <p className="text-lg leading-relaxed text-slate-200">
                  {selectedLayer.description}
                </p>
              </div>

              <div>
                <h5 className="text-sm font-bold uppercase text-slate-500 mb-3 tracking-widest">Common Protocols</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedLayer.protocols.map((p) => (
                    <span key={p} className="px-3 py-1 bg-slate-900 border border-white/10 rounded-full text-blue-400 font-mono text-sm">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <p className="text-sm text-blue-300 italic">
                  Tip: This is the "{selectedLayer.layer === 7 ? 'User-facing' : selectedLayer.layer === 1 ? 'Hardware' : 'Intermediate'}" part of the stack.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-white/10 rounded-2xl bg-slate-900/20">
            <svg className="w-16 h-16 text-slate-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
            <h4 className="text-xl font-medium text-slate-500">Select a layer to explore its internals</h4>
          </div>
        )}
      </div>
    </div>
  );
};
