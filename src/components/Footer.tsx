import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0a0a0a] text-neutral-500 text-xs py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="tracking-widest uppercase font-bold text-sm text-white">
            STUDIO APEX <span className="text-neutral-500 font-light">FINE FABRICATIONS</span>
          </p>
          <p className="mt-1 text-[11px] text-neutral-400">Commissioned Art Fabrications & Physical Set Design</p>
        </div>
        
        <div className="flex space-x-8 tracking-wider">
          <Link href="/about" className="hover:text-white transition-colors">Process</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Inquiries</Link>
          <span className="text-neutral-700">|</span>
          <p>© {new Date().getFullYear()} — Built for Production Scale</p>
        </div>
      </div>
    </footer>
  );
}
