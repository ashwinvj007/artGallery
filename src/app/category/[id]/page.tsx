'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import categoriesData from '@/config/categories.json';
import worksData from '@/config/works.json';
import { Category, WorkItem } from '@/types';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function CategoryPage() {
  const params = useParams();
  const categoryId = params.id as string;

  const category = (categoriesData as Category[]).find((cat) => cat.id === categoryId);
  const filteredWorks = (worksData as WorkItem[]).filter((work) => work.categoryId === categoryId);

  if (!category) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-xl font-bold uppercase tracking-wider text-red-500">Profile Not Found</h2>
      </div>
    );
  }

  // Define Category-Specific Component Animation Styles for tailored buyer psychology
  const getAnimationConfig = (index: number): any => {
    switch (categoryId) {
      case 'film-concept':
        // Cinematic Camera Track/Slide Reveal
        return {
          initial: { opacity: 0, x: -50 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1], delay: index * 0.15 }
        };
      case 'event-installations':
        // Immersive "Physical Construction" Pop Scale up
        return {
          initial: { opacity: 0, scale: 0.8, y: 40 },
          animate: { opacity: 1, scale: 1, y: 0 },
          transition: { type: 'spring', damping: 15, stiffness: 100, delay: index * 0.1 }
        };
      case 'sculptures':
      default:
        // High-end Fine Art Gallery Float Fade
        return {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: 'easeInOut', delay: index * 0.2 }
        };
    }
  };

  // Themed Solid Placeholder SVG generation patterns to act as high-end media mockups
  const getMockBg = () => {
    if (categoryId === 'film-concept') return 'bg-gradient-to-tr from-neutral-950 via-slate-900 to-neutral-950 border-cyan-500/10';
    if (categoryId === 'event-installations') return 'bg-gradient-to-tr from-neutral-950 via-amber-950/40 to-neutral-950 border-amber-500/10';
    return 'bg-gradient-to-tr from-neutral-950 via-stone-900 to-neutral-950 border-stone-500/10';
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="border-b border-white/10 pb-12 mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block px-2.5 py-1 bg-white/5 border border-white/10 w-fit rounded">
              Procurement Target // {category.buyerFocus}
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white">{category.title}</h1>
            <p className="text-neutral-400 text-base font-light max-w-2xl leading-relaxed">{category.description}</p>
          </div>
          <Link href="/contact" className="px-6 py-3 bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors whitespace-nowrap">
            Request Capabilities Manifest
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredWorks.map((work, index) => {
            const animation = getAnimationConfig(index);
            return (
              <motion.div
                key={work.id}
                initial={animation.initial}
                animate={animation.animate}
                transition={animation.transition}
                className="group flex flex-col justify-between"
              >
                <div>
                  {/* Dynamic Interactive Media Box */}
                  <div className="aspect-[16/10] w-full rounded-lg mb-6 overflow-hidden relative border border-white/5 bg-neutral-900 group/media cursor-pointer">
                    {/* Layer 1: High-End Conceptual Stock Display (Changes based on current category ID) */}
                    <img 
                      src={work.images[0] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'} 
                      alt={work.title} 
                      className="w-full h-full object-cover opacity-60 transition-transform duration-700 ease-out group-hover/media:scale-110"
                      loading="lazy"
                    />
                    
                    {/* Layer 2: Interactive Ambient Overlay Grid */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover/media:opacity-40 transition-opacity duration-500" />
                    
                    {/* Layer 3: Tech Spec Floating HUD Badge */}
                    <span className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/10 text-[9px] font-mono tracking-widest text-neutral-400 px-2.5 py-1 uppercase rounded-sm">
                      ID // {work.id}
                    </span>
                  </div>

                  {/* B2B Technical Credibility Indicators */}
                  <div className="grid grid-cols-2 gap-6 border-b border-white/5 pb-4 mb-4 text-[10px] uppercase tracking-wider font-mono text-neutral-500">
                    <div>
                      <span className="text-neutral-600 block">Production Speed:</span>
                      <span className="text-white font-medium">{work.turnaroundTime}</span>
                    </div>
                    <div>
                      <span className="text-neutral-600 block">Dimensional Scope:</span>
                      <span className="text-white font-medium">{work.scale}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-neutral-300 transition-colors">{work.title}</h3>
                  <p className="text-xs text-neutral-400 mt-1 font-mono tracking-wide">{work.client} — <span className="text-neutral-600">{work.credits}</span></p>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed mt-4">
                    {work.description}
                  </p>
                </div>

                {/* NEW: Inject the instant WhatsApp procurement utility here */}
                <WhatsAppButton title={work.title} id={work.id} scale={work.scale} />

                <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                  {work.materials.split(', ').map((material, i) => (
                    <span key={i} className="text-[9px] uppercase tracking-widest px-2.5 py-1 bg-white/[0.03] text-neutral-400 border border-white/5 rounded-sm font-mono">
                      {material}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </main>
  );
}
