'use client';

import { motion } from 'framer-motion';

export default function AboutPage() {
  const blueprintSteps = [
    {
      phase: "01",
      title: "Digital Blueprinting & Directives",
      desc: "We ingest director briefs, CAD layouts, or loose concept sketches, translating them into millimetre-precise 3D schematic models for structural approval."
    },
    {
      phase: "02",
      title: "Material Science & Prototyping",
      desc: "Whether executing lightweight film props or structural modular installations, we source and test optimal mediums—ranging from CNC-milled timbers to complex resins."
    },
    {
      phase: "03",
      title: "Rapid Studio Floor Fabrication",
      desc: "Operating on compressed industry timelines, our studio floor coordinates precise parallel manufacturing to ensure rapid, stress-free delivery without cutting corners."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] py-16 lg:py-24 text-white">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Hero Concept Intro */}
        <div className="border-b border-white/10 pb-12 mb-16 space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block px-2.5 py-1 bg-white/5 border border-white/10 w-fit rounded">
            Operational Blueprint // Studio floor
          </span>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">
            Engineered for Vision. <br />
            <span className="text-neutral-400">Built for Tight Timelines.</span>
          </h1>
          <p className="text-neutral-400 text-lg font-light leading-relaxed max-w-3xl pt-2">
            Studio Apex bridges the gap between raw conceptual imagination and massive, physical reality. We specialize in precision custom builds, architectural miniatures, and spatial environments optimized specifically for screen capture and high-impact corporate physical staging.
          </p>
        </div>

        {/* Process Steps — Building Commercial Trust */}
        <div className="space-y-12">
          <h2 className="text-xs uppercase tracking-widest font-mono text-neutral-500">
            The Fabrication Workflow Matrix
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blueprintSteps.map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="border border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent p-6 rounded-lg flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-mono font-black text-neutral-700 block mb-4">
                    {step.phase}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight mb-2 text-neutral-200">
                    {step.title}
                  </h3>
                  <p className="text-neutral-400 text-xs font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
