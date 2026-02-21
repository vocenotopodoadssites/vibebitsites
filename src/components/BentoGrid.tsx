import { motion } from 'motion/react';
import { Zap, Shield, Rocket, Globe, Clock, Smartphone } from 'lucide-react';

const features = [
  {
    title: "Velocidade da Luz",
    desc: "Seu site online em menos de 60 segundos. Literalmente.",
    icon: <Zap className="w-6 h-6" />,
    className: "md:col-span-2 bg-emerald-500/10 border-emerald-500/20",
    iconColor: "text-emerald-400"
  },
  {
    title: "Mobile First",
    desc: "Perfeito em qualquer tela, sem ajustes manuais.",
    icon: <Smartphone className="w-6 h-6" />,
    className: "bg-blue-500/10 border-blue-500/20",
    iconColor: "text-blue-400"
  },
  {
    title: "Hospedagem Inclusa",
    desc: "Não se preocupe com servidores. Nós cuidamos de tudo.",
    icon: <Globe className="w-6 h-6" />,
    className: "bg-purple-500/10 border-purple-500/20",
    iconColor: "text-purple-400"
  },
  {
    title: "Segurança Total",
    desc: "SSL gratuito e proteção contra ataques em todos os planos.",
    icon: <Shield className="w-6 h-6" />,
    className: "md:col-span-2 bg-rose-500/10 border-rose-500/20",
    iconColor: "text-rose-400"
  }
];

export default function BentoGrid() {
  return (
    <section id="como-funciona" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Poderoso por dentro.</h2>
          <p className="text-zinc-400">Simples por fora. Tudo o que você precisa para brilhar na web.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-[2rem] border glass ${f.className} group hover:scale-[1.02] transition-transform duration-500`}
            >
              <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${f.iconColor}`}>
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
