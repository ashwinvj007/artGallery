'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import categoriesData from '@/config/categories.json';
import { Category } from '@/types';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const categories: Category[] = categoriesData;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo Configuration */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 bg-white text-black font-mono font-black text-sm flex items-center justify-center tracking-tighter transition-transform group-hover:scale-105">
            SA
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-widest uppercase text-white leading-none">
              STUDIO APEX
            </span>
            <span className="text-[9px] font-mono tracking-widest uppercase text-neutral-500 mt-0.5">
              FINE FABRICATIONS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-wider font-medium text-neutral-400">
          <Link href="/about" className="hover:text-white transition-colors">
            About & Process
          </Link>
          
          {/* Main Desktop Dropdown Container */}
          <div className="relative group pt-4 pb-4 -mt-4 -mb-4">
            <span className="cursor-pointer hover:text-white transition-colors py-2">Capabilities</span>
            {/* Eliminated cursor dead-zone gap by using top-full directly with zero padding shifts */}
            <div className="absolute top-full left-0 mt-0 w-72 bg-[#0a0a0a] border border-white/10 p-4 rounded shadow-xl hidden group-hover:block space-y-4 z-50">
              {categories.map((cat) => (
                <div key={cat.id} className="space-y-1">
                  <Link
                    href={`/category/${cat.id}`}
                    className="block font-bold text-xs text-white hover:text-neutral-300 transition-colors tracking-wide uppercase"
                  >
                    {cat.title}
                  </Link>
                  
                  {cat.subDivisions && (
                    <div className="pl-2 flex flex-col space-y-1 border-l border-white/5">
                      {cat.subDivisions.map((sub) => (
                        <Link
                          key={sub.slug}
                          href={`/category/${cat.id}?filter=${sub.slug}`}
                          className="text-[11px] text-neutral-400 hover:text-white transition-colors py-0.5 font-mono"
                        >
                          ↳ {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <Link href="/contact" className="hover:text-white transition-colors">
            Inquire
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-end space-y-1.5 w-8 h-8 z-50 relative"
          aria-label="Toggle Menu"
        >
          <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`} />
          <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-0 opacity-0' : 'w-4'}`} />
          <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-5'}`} />
        </button>
      </div>

      {/* Re-engineered Mobile Takeover Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-20 left-0 w-full bg-[#0a0a0a] z-40 border-b border-white/10 overflow-hidden md:hidden flex flex-col"
          >
            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              <Link onClick={() => setIsOpen(false)} href="/about" className="block text-lg tracking-wide font-light text-neutral-300 hover:text-white">
                About & Process
              </Link>
              
              <div className="border-t border-white/10 pt-4 space-y-4">
                <span className="text-xs uppercase tracking-widest text-neutral-500 block">Capabilities</span>
                {categories.map((cat) => (
                  <div key={cat.id} className="space-y-2 pl-2">
                    <Link
                      onClick={() => setIsOpen(false)}
                      href={`/category/${cat.id}`}
                      className="block text-sm font-bold text-white uppercase"
                    >
                      {cat.title}
                    </Link>
                    {cat.subDivisions && (
                      <div className="pl-3 flex flex-col space-y-2 border-l border-white/5">
                        {cat.subDivisions.map((sub) => (
                          <Link
                            key={sub.slug}
                            onClick={() => setIsOpen(false)}
                            href={`/category/${cat.id}?filter=${sub.slug}`}
                            className="text-xs text-neutral-400 hover:text-white font-mono"
                          >
                            ↳ {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <Link onClick={() => setIsOpen(false)} href="/contact" className="block text-lg tracking-wide font-light text-neutral-300 border-t border-white/10 pt-4 hover:text-white">
                Inquire
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
