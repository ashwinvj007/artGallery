'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import categoriesData from '@/config/categories.json';
import { Category } from '@/types';

// Lazy-load Spline to prevent it from blocking the initial page load speed (critical for mobile QA)
const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-neutral-900/10 animate-pulse">
      <span className="text-xs uppercase tracking-widest text-neutral-500">Loading Studio Artifact...</span>
    </div>
  ),
});

export default function Home() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] w-full overflow-hidden bg-[#0a0a0a] flex flex-col justify-between">
      
      {/* Hero Content Section */}
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 lg:pt-24 items-center flex-grow">
        
        {/* Left: Positioning and Conversion Hooks */}
        <div className="lg:col-span-7 flex flex-col space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="inline-block border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest text-neutral-300 rounded-full">
              Studio Apex / Physical Fabrications
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
              Physical Art & Set Fabrications For <span className="text-neutral-400">Production Scale.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-neutral-400 text-lg max-w-xl font-light leading-relaxed"
          >
            Bespoke concept art, architectural miniatures, physical set pieces, and custom large-scale installations engineered precisely to director blueprints and strict agency timelines.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <Link 
              href="/contact" 
              className="px-8 py-4 bg-white text-black font-semibold text-sm uppercase tracking-wider text-center hover:bg-neutral-200 transition-colors"
            >
              Book Studio Consultation
            </Link>
            <Link 
              href="/about" 
              className="px-8 py-4 border border-white/20 text-white font-semibold text-sm uppercase tracking-wider text-center hover:bg-white/5 transition-colors"
            >
              View Turnaround Matrix
            </Link>
          </motion.div>
        </div>

        {/* Right: Spline Hero 3D Component — Hidden on mobile to prevent layout collision, optimized container for desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:block lg:col-span-5 w-full h-[600px] relative rounded-xl border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent overflow-hidden"
        >
          {/* Reverted to stable test scene from Spline to avoid buffer parsing error */}
          <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
        </motion.div>

      </div>

      {/* Interactive Studio Capability Matrix Selector */}
      <div className="max-w-7xl mx-auto px-6 w-full mb-12">
        <div className="border-t border-white/5 pt-12">
          <h2 className="text-xs uppercase tracking-widest font-mono text-neutral-500 mb-8">
            Select Studio Discipline // Explore Procurement Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(categoriesData as Category[]).map((cat) => (
              <Link 
                key={cat.id} 
                href={`/category/${cat.id}`}
                className="group block border border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent p-6 rounded-lg hover:border-white/20 hover:bg-white/[0.02] transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-mono text-neutral-600 group-hover:text-white transition-colors">
                    // 0{cat.id === 'film-concept' ? '1' : cat.id === 'architectural-drawings' ? '2' : '3'}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 bg-white/5 px-2 py-0.5 rounded">
                    {cat.buyerFocus.split(' ')[0]} Focus
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:translate-x-1 transition-transform duration-300">
                  {cat.title} →
                </h3>
                <p className="text-neutral-400 text-xs font-light mt-2 leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Trust & Credibility Value Strip */}
      <div className="w-full border-t border-white/10 bg-black/40 py-8 mt-12 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">Rapid Delivery</p>
            <p className="text-sm font-medium text-white mt-1">Guaranteed Turnaround</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">Production Match</p>
            <p className="text-sm font-medium text-white mt-1">Director Brief Compliance</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">Operational Scale</p>
            <p className="text-sm font-medium text-white mt-1">15ft+ Modular Capabilities</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">Industry Quality</p>
            <p className="text-sm font-medium text-white mt-1">Premium Fine Art Standards</p>
          </div>
        </div>
      </div>

    </section>
  );
}
