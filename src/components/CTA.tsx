import { motion } from 'motion/react';
import { ArrowRight, Zap, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 md:py-32 px-4 md:px-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-500/20 blur-[80px] md:blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-5xl mx-auto glass p-8 md:p-24 rounded-[2rem] md:rounded-[4rem] text-center relative border-blue-500/30 shadow-[0_0_100px_rgba(37,99,235,0.1)]">
        <div className="absolute -top-4 md:-top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 md:px-8 py-2 md:py-2.5 rounded-full font-bold text-[10px] md:text-sm flex items-center gap-2 shadow-[0_0_30px_rgba(37,99,235,0.6)] animate-bounce">
          <Zap className="w-3 md:w-4 h-3 md:h-4 fill-current" />
          Oferta por Tempo Limitado!
        </div>

        <h2 className="text-3xl md:text-7xl font-display font-extrabold mb-6 md:mb-8 leading-[1.1] px-2">
          Sua Empresa Merece o Melhor. <br className="hidden md:block" />
          <span className="text-gradient">E Você Merece Simplificar.</span>
        </h2>
        
        <p className="text-base md:text-2xl text-zinc-400 mb-8 md:mb-12 max-w-3xl mx-auto font-light px-4">
          Junte-se a milhares de empreendedores que estão prosperando online com a Vibebit. Desenvolva seu projeto hoje mesmo!
        </p>

        <div className="flex flex-col items-center justify-center gap-6 md:gap-8">
          <a 
            href="https://joaovictorvni99.bubbleapps.io/version-test/index/Lorem%20ipsum...?debug_mode=true"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto neumorphic-btn text-white px-8 md:px-12 py-4 md:py-6 rounded-xl md:rounded-2xl font-bold text-lg md:text-2xl flex items-center justify-center gap-3 md:gap-4 transition-all hover:scale-105 active:scale-95 animate-pulse-soft"
          >
            Criar Meu Site Grátis Agora!
            <ArrowRight className="w-6 md:w-7 h-6 md:h-7" />
          </a>
          
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-zinc-500 font-medium">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 md:-space-x-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i + 100}/48/48`} className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-black shadow-lg" referrerPolicy="no-referrer" />
                ))}
              </div>
              <span className="text-xs md:text-zinc-300">Aprovado por +2.400 especialistas</span>
            </div>
            <div className="hidden md:block w-1 h-1 rounded-full bg-zinc-700" />
            <div className="flex items-center gap-2 text-blue-400 text-xs md:text-base">
              <Sparkles className="w-4 md:w-5 h-4 md:h-5" />
              <span>Domínio .com grátis no 1º ano!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
