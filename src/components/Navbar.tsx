import { motion } from 'motion/react';
import { Sparkles, Zap, MessageSquare } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
    >
      <div className="glass px-6 py-3 rounded-full flex items-center gap-12">
        <div className="flex items-center gap-2 font-display font-bold text-xl">
          <span>Vibebit</span>
        </div>

        <a 
          href="https://joaovictorvni99.bubbleapps.io/version-test/index/Lorem%20ipsum...?debug_mode=true"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.3)]"
        >
          Crie Seu Site Grátis
        </a>
      </div>
    </motion.nav>
  );
}
