import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Check, X, Palette, Layout, MousePointer2, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export default function InteractiveShowcase() {
  const [activeWidget, setActiveWidget] = useState<string | null>(null);
  const [chatStep, setChatStep] = useState(0);
  const [isNeon, setIsNeon] = useState(false);
  const [isGrid, setIsGrid] = useState(false);

  const handleWidgetClick = (id: string) => {
    setActiveWidget(id);
    setChatStep(1);
  };

  const reset = () => {
    setActiveWidget(null);
    setChatStep(0);
  };

  return (
    <section id="showcase" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Clique e Transforme</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Experimente o poder da edição em tempo real. Clique em qualquer elemento abaixo para ver como a IA entende seus desejos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Interactive Area */}
          <div className="relative glass-dark rounded-[2rem] p-12 min-h-[400px] flex items-center justify-center overflow-hidden">
            <div className="absolute top-4 left-4 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>

            <div className={cn(
              "transition-all duration-700 w-full max-w-sm",
              isGrid ? "grid grid-cols-2 gap-4" : "flex flex-col gap-4"
            )}>
              <motion.div 
                layout
                onClick={() => handleWidgetClick('card')}
                className={cn(
                  "p-6 rounded-2xl cursor-pointer transition-all duration-500 group relative",
                  isNeon ? "bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.4)] text-black" : "glass hover:bg-white/10"
                )}
              >
                <MousePointer2 className="absolute -top-2 -right-2 w-5 h-5 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="font-bold mb-2">Serviço Premium</h3>
                <p className={cn("text-sm", isNeon ? "text-black/70" : "text-zinc-400")}>
                  O melhor para o seu negócio crescer rápido.
                </p>
              </motion.div>

              <motion.div 
                layout
                onClick={() => handleWidgetClick('button')}
                className={cn(
                  "p-4 rounded-xl text-center font-bold cursor-pointer transition-all duration-500",
                  isNeon ? "bg-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.4)] text-white" : "bg-emerald-500 text-black"
                )}
              >
                Agendar Agora
              </motion.div>
            </div>

            {/* AI Chat Bubble */}
            <AnimatePresence>
              {activeWidget && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="absolute bottom-8 right-8 w-72 glass p-4 rounded-2xl shadow-2xl border-emerald-500/30"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-black" />
                    </div>
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-tighter">SiteMagic AI</span>
                  </div>
                  
                  <p className="text-sm mb-4 leading-relaxed">
                    {activeWidget === 'card' 
                      ? "Notei que você clicou no card. Quer que eu mude o estilo para um visual Neon vibrante?" 
                      : "Esse botão ficaria ótimo em uma grade moderna. Quer transformar o layout em um Grid?"}
                  </p>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        if (activeWidget === 'card') setIsNeon(!isNeon);
                        if (activeWidget === 'button') setIsGrid(!isGrid);
                        reset();
                      }}
                      className="flex-1 bg-emerald-500 text-black py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Check className="w-3 h-3" /> Sim, mude!
                    </button>
                    <button 
                      onClick={reset}
                      className="px-3 bg-white/5 hover:bg-white/10 rounded-lg text-xs"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Copy Area */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center shrink-0">
                <Palette className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Design que entende você</h4>
                <p className="text-zinc-400">Não lute com seletores de cores ou margens. Apenas diga "deixe mais alegre" e a IA ajusta tudo.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center shrink-0">
                <Layout className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Layouts Inteligentes</h4>
                <p className="text-zinc-400">Mude de uma lista para uma galeria ou um carrossel em um clique. A IA reorganiza o conteúdo perfeitamente.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center shrink-0">
                <MessageSquare className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Chat Contextual</h4>
                <p className="text-zinc-400">A IA sabe exatamente o que você está olhando. Edições precisas sem precisar explicar o óbvio.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
