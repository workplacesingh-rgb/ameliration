import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 inset-x-0 z-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold font-display text-white tracking-tight flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-sm" />
              </div>
              <span className="hidden sm:block">Amelioration, Inc.</span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-brand-100 hover:text-white transition-colors">Services</a>
            <a href="#team" className="text-sm font-medium text-brand-100 hover:text-white transition-colors">Team</a>
            <button 
              onClick={onOpenModal}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all backdrop-blur-sm"
            >
              Get Started
            </button>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-24 inset-x-0 bg-brand-900 border-t border-white/10 px-6 py-8 flex flex-col gap-6 shadow-2xl"
        >
          <a href="#services" onClick={() => setIsOpen(false)} className="text-lg font-medium text-brand-100 hover:text-white">Services</a>
          <a href="#team" onClick={() => setIsOpen(false)} className="text-lg font-medium text-brand-100 hover:text-white">Team</a>
          <button 
            onClick={() => {
              setIsOpen(false);
              onOpenModal();
            }}
            className="bg-white text-brand-900 px-5 py-3 rounded-lg font-semibold mt-4"
          >
            Get Started
          </button>
        </motion.div>
      )}
    </nav>
  );
}
