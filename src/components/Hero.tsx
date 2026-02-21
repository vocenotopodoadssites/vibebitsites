import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Layout, Image as ImageIcon, Palette, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Hero() {
  const [prompt, setPrompt] = useState('Crie um site para minha loja de moda sustentável');

  return (
    <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-6 overflow-hidden min-h-screen flex flex-col items-center">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[300px] md:h-[500px] bg-blue-500/10 blur-[80px] md:blur-[120px] -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-5xl mx-auto mb-8 md:mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 md:mb-8">
          <Sparkles className="w-3 md:w-3.5 h-3 md:h-3.5" />
          A Revolução da Web em 2026
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-display font-extrabold mb-6 md:mb-8 leading-[1.1] md:leading-[1] tracking-tight px-2">
          Seu Site Profissional, <br className="hidden sm:block" />
          Criado pela IA, Em 60 Segundos. <br />
          <span className="text-gradient">Criação 100% Grátis.</span>
        </h1>
        
        <p className="text-base md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed font-light px-4">
          Sem código, sem designer, sem complicação. O Vibebit transforma sua visão em um projeto de alta conversão instantaneamente.
        </p>

        <div className="flex flex-col items-center gap-4 md:gap-6 px-4">
          <a 
            href="https://joaovictorvni99.bubbleapps.io/version-test/index/Lorem%20ipsum...?debug_mode=true"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto neumorphic-btn text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-lg md:text-xl flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 animate-pulse-soft"
          >
            Criar Meu Site Grátis Agora!
            <ArrowRight className="w-5 md:w-6 h-5 md:h-6" />
          </a>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 text-zinc-500 text-xs md:text-sm font-medium">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[6px] md:text-[8px]">⭐</div>
                ))}
              </div>
              <span>+50.000 sites criados</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-zinc-700" />
            <span>Melhor Avaliado 2026</span>
          </div>
        </div>
      </motion.div>

      {/* Magic Animation Area */}
      <div className="w-full max-w-6xl mx-auto mt-8 md:mt-16 relative aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden glass-dark shadow-2xl border border-white/10 group">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
        
        {/* Simulated Panel */}
        <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8">
          <div className="w-full max-w-3xl space-y-4 md:space-y-8 z-20">
            {/* Input Field Simulation */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass p-3 md:p-4 rounded-xl md:rounded-2xl border-blue-500/30 shadow-[0_0_30px_rgba(37,99,235,0.1)]"
            >
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-lg md:rounded-xl flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
                <div className="flex-1 font-mono text-blue-400 text-sm md:text-lg overflow-hidden whitespace-nowrap border-r-2 border-blue-500 animate-pulse">
                  {prompt}
                </div>
              </div>
            </motion.div>

            {/* Floating UI Components */}
            <div className="relative h-32 md:h-64">
              <FloatingComponent 
                delay={0.5} 
                mobileX="-40%" mobileY="-40%"
                x="-120%" y="-20%" 
                title="Cabeçalho" 
                icon={<Layout className="w-4 h-4" />}
              />
              <FloatingComponent 
                delay={0.8} 
                mobileX="40%" mobileY="-20%"
                x="120%" y="10%" 
                title="Galeria" 
                icon={<ImageIcon className="w-4 h-4" />}
              />
              <FloatingComponent 
                delay={1.1} 
                mobileX="-40%" mobileY="120%"
                x="-100%" y="100%" 
                title="Depoimentos" 
                icon={<Sparkles className="w-4 h-4" />}
              />
              <FloatingComponent 
                delay={1.4} 
                mobileX="40%" mobileY="120%"
                x="90%" y="110%" 
                title="Rodapé" 
                icon={<Palette className="w-4 h-4" />}
              />
              
              {/* Central Magic Glow */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 md:w-64 h-32 md:h-64 bg-blue-500/20 blur-[40px] md:blur-[80px] rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingComponent({ delay, x, y, mobileX, mobileY, title, icon }: { delay: number, x: string, y: string, mobileX: string, mobileY: string, title: string, icon: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
      animate={{ 
        opacity: 1, 
        x: isMobile ? mobileX : x, 
        y: isMobile ? mobileY : y, 
        scale: isMobile ? 0.8 : 1 
      }}
      transition={{ delay, duration: 0.8, type: 'spring' }}
      className="absolute top-0 left-1/2 -translate-x-1/2 glass p-2 md:p-4 rounded-lg md:rounded-xl border-white/10 flex items-center gap-2 md:gap-3 shadow-xl whitespace-nowrap"
    >
      <div className="w-6 h-6 md:w-8 md:h-8 bg-white/5 rounded-md md:rounded-lg flex items-center justify-center text-blue-400">
        {icon}
      </div>
      <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-zinc-300">{title}</span>
    </motion.div>
  );
}

function StatusItem({ active, icon, label }: { active: boolean, icon: React.ReactNode, label: string }) {
  return (
    <div className={cn(
      "flex items-center gap-3 p-3 rounded-xl transition-all duration-500",
      active ? "bg-emerald-500/20 text-emerald-400" : "text-zinc-600 grayscale"
    )}>
      <div className="w-5 h-5">{icon}</div>
      <span className="text-sm font-bold uppercase tracking-widest">{label}</span>
    </div>
  );
}
