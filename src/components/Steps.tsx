import { motion } from 'motion/react';
import { Mic, Wand2, Rocket } from 'lucide-react';

const steps = [
  {
    title: "Fale o Que Você Precisa",
    desc: "Apenas descreva sua ideia. Nossa IA entende cada detalhe do seu negócio.",
    icon: <Mic className="w-8 h-8" />,
    color: "bg-blue-500/20 text-blue-400"
  },
  {
    title: "Veja a Mágica Acontecer",
    desc: "Em segundos, o Vibebit constrói layout, textos e imagens profissionais para você.",
    icon: <Wand2 className="w-8 h-8" />,
    color: "bg-sky-500/20 text-sky-400"
  },
  {
    title: "Lance Seu Site em Minutos",
    desc: "Revise, publique e comece a vender. Sem código, sem estresse e com total autonomia.",
    icon: <Rocket className="w-8 h-8" />,
    color: "bg-indigo-500/20 text-indigo-400"
  }
];

export default function Steps() {
  return (
    <section id="como-funciona" className="py-16 md:py-24 px-4 md:px-6 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Como a Vibebit Transforma Sua Ideia em Realidade Online</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">O processo mais simples do mundo para colocar seu negócio na internet.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center group"
            >
              <div className={`w-16 md:w-20 h-16 md:h-20 rounded-2xl md:rounded-3xl ${s.color} flex items-center justify-center mx-auto mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                {s.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{s.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
