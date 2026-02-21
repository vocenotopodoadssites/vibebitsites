import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Empresário Satisfeito",
    role: "Dono de Oficina Mecânica",
    content: "Eu achava que site era coisa de empresa grande e cara. Com o Vibebit, eu só falei o que fazia e o site ficou pronto. Meus clientes agora me acham no Google e agendam tudo pelo WhatsApp. Mudou meu jogo!",
    image: "https://picsum.photos/seed/mechanic/100/100"
  },
  {
    name: "Dona de Loja de Doces",
    role: "Confeiteira Artesanal",
    content: "Tentei fazer em outras plataformas e desisti em 10 minutos. No Vibebit foi como conversar com um amigo. O site ficou lindo, com as cores da minha marca e fotos maravilhosas. Vendi o dobro no primeiro mês.",
    image: "https://picsum.photos/seed/candy/100/100"
  },
  {
    name: "Consultora de Marketing",
    role: "Freelancer",
    content: "Como profissional, eu precisava de algo que passasse autoridade. A IA do Vibebit gerou uma landing page que converte mais do que as que eu levava dias para montar. É a ferramenta definitiva para 2026.",
    image: "https://picsum.photos/seed/consultant/100/100"
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-16 md:py-24 px-4 md:px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Milhares de Empreendedores Já Transformaram Suas Vidas com Vibebit.</h2>
          <p className="text-zinc-400">Histórias reais de quem parou de lutar com a tecnologia e começou a prosperar.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 md:p-8 rounded-2xl md:rounded-3xl relative group hover:bg-white/[0.08] transition-colors"
            >
              <Quote className="absolute top-6 right-8 w-8 md:w-10 h-8 md:h-10 text-blue-500/10 group-hover:text-blue-500/20 transition-colors" />
              
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 md:w-4 h-3 md:h-4 text-blue-500 fill-current" />)}
              </div>

              <p className="text-zinc-300 mb-6 md:mb-8 leading-relaxed italic text-sm md:text-base">
                "{t.content}"
              </p>

              <div className="flex items-center gap-3 md:gap-4">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-blue-500/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm md:text-base">{t.name}</h4>
                  <p className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
