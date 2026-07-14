'use client';

import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-[#0a0a0a] py-16 px-6 flex items-center">
      <div className="max-w-3xl mx-auto w-full border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent p-8 md:p-12 rounded-xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 mb-8"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">Procurement & Commissions</span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Initiate Studio Brief</h1>
          <p className="text-neutral-400 text-sm font-light">
            Submit production specs below. A studio director will respond with capability alignment and estimation matrixes within 1 business day.
          </p>
        </motion.div>

        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          alert("Transmission Successful. Studio Apex floor operations have logged your brief parameters.");
        }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-400 font-mono mb-2">Project Name / Client</label>
              <input type="text" className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-colors" placeholder="e.g. Feature Film Alpha" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-neutral-400 font-mono mb-2">Procurement Segment</label>
              <select className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-colors">
                <option>Film & TV Concept/Props</option>
                <option>Large-Scale Event Installations</option>
                <option>Fine Art / Gallery Commissions</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-neutral-400 font-mono mb-2">Delivery Deadline Matrix</label>
            <input type="text" className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-colors" placeholder="e.g. Q4 2026 Production Start" />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-neutral-400 font-mono mb-2">Scope Parameters & Structural Requirements</label>
            <textarea rows={5} className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-colors" placeholder="Provide raw scale requirements, material choices, or production designer blueprints..." />
          </div>

          <button type="submit" className="w-full py-4 bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors">
            Transmit Brief to Studio Floor
          </button>
        </form>
      </div>
    </main>
  );
}
