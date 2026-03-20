'use client';

import { useState } from 'react';

export default function TrackingForm() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'found' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;
    
    setStatus('loading');
    
    setTimeout(() => {
      if (trackingNumber.length < 5) {
        setStatus('error');
      } else {
        setStatus('found');
      }
    }, 1200);
  };

  return (
    <div className="w-full form-container">
      <form onSubmit={handleSubmit} className="relative flex items-center mb-8">
        <input
          type="text"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
          placeholder="e.g. ML-12345678"
          className="w-full bg-[#111] text-white placeholder-white/20 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 transition-all font-mono tracking-wider text-sm"
          maxLength={20}
        />
        <button
          type="submit"
          disabled={status === 'loading' || !trackingNumber.trim()}
          className="absolute right-2 px-6 py-2.5 bg-white text-black text-sm font-medium rounded-lg hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50 transition-all"
        >
          {status === 'loading' ? 'Locating...' : 'Track'}
        </button>
      </form>

      <div className="status-container min-h-[120px] flex flex-col justify-center">
        {status === 'idle' && (
          <p className="text-white/40 text-sm font-light">
            Awaiting tracking number.
          </p>
        )}
        
        {status === 'loading' && (
          <div className="flex flex-col items-center space-y-4">
            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            <p className="text-white/50 text-sm animate-pulse">
              Retrieving latest scans...
            </p>
          </div>
        )}
        
        {status === 'error' && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-left">
            <h3 className="text-red-400 text-sm font-medium mb-1">Shipment Not Found</h3>
            <p className="text-red-400/70 text-xs">
              We could not locate a shipment with number <span className="font-mono text-red-300">{trackingNumber}</span>. Please verify and try again.
            </p>
          </div>
        )}
        
        {status === 'found' && (
          <div className="text-left animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Status</p>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                  <p className="text-white font-medium">In Transit</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Expected</p>
                <p className="text-white font-medium tracking-wide">Tomorrow by 8:00 PM</p>
              </div>
            </div>
            
            <div className="relative pt-6 border-t border-white/10">
              <div className="absolute top-0 left-0 w-1/3 border-t-2 border-white -mt-[2px]" />
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-white relative z-10" />
                    <div className="w-[1px] h-full bg-white/20 mt-1" />
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium text-white mb-0.5">Departed Hub</p>
                    <p className="text-xs text-white/40">Los Angeles, CA • 08:42 AM</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/40 relative z-10" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/60 mb-0.5">Shipment Picked Up</p>
                    <p className="text-xs text-white/30">Anaheim, CA • Yesterday, 14:30 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
