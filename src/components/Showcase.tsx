import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Search } from 'lucide-react';

const showcases = [
  { id: 1, title: "Restaurante Gourmet", prompt: "Crie um site elegante para um restaurante italiano com reserva online", img: "https://i.imgur.com/moUiTaw.png" },
  { id: 2, title: "Eletricista Profissional", prompt: "Crie uma landing page para serviços de eletricista residencial e industrial", img: "https://i.imgur.com/p0sz3tv.png" },
  { id: 3, title: "Clínica Odontológica", prompt: "Crie um site para um dentista com foco em implantes e estética", img: "https://i.imgur.com/KcMTyjx.png" },
];

export default function Showcase() {
  const [selected, setSelected] = useState<typeof showcases[0] | null>(null);

  return (
    <section id="showcase" className="py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Sites Incríveis para Cada Tipo de Negócio. Qual é o Seu?</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">Inspire-se com o que a nossa IA é capaz de criar em segundos.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {showcases.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelected(item)}
              className="relative aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer group glass-dark border border-white/5"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 md:p-8">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">{item.title}</h3>
                <div className="flex items-center gap-2 text-blue-400 text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  <Search className="w-3 h-3" /> Ver Prompt
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="https://fizzy-exemplo-91za.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto glass px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
          >
            Visitar Exemplo 1
            <Sparkles className="w-4 h-4 text-blue-400" />
          </a>
          <a 
            href="https://aura-exemplo-2.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto glass px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all text-center flex items-center justify-center gap-2"
          >
            Visitar Exemplo 2
            <Sparkles className="w-4 h-4 text-blue-400" />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl glass p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border-blue-500/30 shadow-2xl"
            >
              <button 
                onClick={() => setSelected(null)}
                className="absolute top-4 md:top-6 right-4 md:right-6 w-8 h-8 md:w-10 md:h-10 rounded-full glass flex items-center justify-center hover:bg-white/10"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-lg md:rounded-xl flex items-center justify-center">
                  <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-400 uppercase tracking-tighter text-[10px] md:text-xs">Vibebit AI Insight</h4>
                  <p className="text-base md:text-lg font-display font-bold">{selected.title}</p>
                </div>
              </div>

              <div className="bg-black/40 p-4 md:p-6 rounded-xl md:rounded-2xl border border-white/5 mb-4 md:mb-6">
                <p className="text-zinc-400 text-[10px] md:text-sm mb-2 font-mono uppercase tracking-widest">Prompt Utilizado:</p>
                <p className="text-lg md:text-xl font-medium leading-relaxed italic">"{selected.prompt}"</p>
              </div>

              <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">
                Este site foi gerado instantaneamente pela nossa IA, incluindo a seleção de paleta de cores, tipografia e curadoria de imagens otimizadas para conversão.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
