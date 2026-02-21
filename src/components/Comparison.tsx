import { motion } from 'motion/react';
import { XCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Comparison() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 px-2">Chega de Dor de Cabeça. Chega de Perder Dinheiro.</h2>
          <p className="text-zinc-400">A diferença entre o passado complicado e o futuro com Vibebit.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" />

          {/* Pain Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] border-red-500/10 bg-red-500/[0.02]"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-red-400 flex items-center gap-3">
              <XCircle className="w-5 md:w-6 h-5 md:h-6" /> O Jeito Antigo
            </h3>
            <ul className="space-y-4 md:space-y-6">
              <PainItem text="Meses de Desenvolvimento" />
              <PainItem text="Milhares em Designers" />
              <PainItem text="Códigos Complicados" />
              <PainItem text="Atualizações Sem Fim" />
            </ul>
          </motion.div>

          {/* Solution Column */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] border-blue-500/30 bg-blue-500/[0.05] shadow-[0_0_50px_rgba(37,99,235,0.1)]"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-blue-400 flex items-center gap-3">
              <CheckCircle2 className="w-5 md:w-6 h-5 md:h-6" /> Com Vibebit
            </h3>
            <ul className="space-y-4 md:space-y-6">
              <SolutionItem text="Pronto em Minutos" />
              <SolutionItem text="Criação Grátis" />
              <SolutionItem text="Sua Voz é o Comando" />
              <SolutionItem text="Sempre Atualizado pela IA" />
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PainItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3 md:gap-4 text-zinc-500">
      <div className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-red-500/30" />
      <span className="text-base md:text-lg">{text}</span>
    </li>
  );
}

function SolutionItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3 md:gap-4 text-zinc-100 font-medium">
      <div className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
      <span className="text-base md:text-lg">{text}</span>
    </li>
  );
}
