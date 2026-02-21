import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: "A criação é realmente grátis?", a: "Sim! Você pode usar nossa IA para desenvolver todo o seu site, escolher layouts e gerar conteúdos sem pagar nada. Cobramos apenas uma taxa de ativação quando você decidir colocar seu site no ar para o mundo." },
  { q: "Preciso saber programar?", a: "Absolutamente não. O Vibebit foi feito para quem não entende nada de tecnologia. Você só precisa saber conversar." },
  { q: "Posso usar meu próprio domínio?", a: "Sim! No plano Pro você pode conectar seu domínio personalizado (ex: www.suaempresa.com.br) em poucos cliques." },
  { q: "O site é otimizado para o Google (SEO)?", a: "Com certeza. Nossa IA já gera o código seguindo as melhores práticas de SEO, garantindo que seu site seja encontrado pelos seus clientes." },
  { q: "E se eu quiser mudar algo depois?", a: "É só pedir! Você pode conversar com a IA a qualquer momento para mudar cores, textos, imagens ou adicionar novas seções." },
  { q: "Terei suporte se precisar?", a: "Sim, oferecemos suporte via chat e e-mail para todos os usuários, garantindo que você nunca fique na mão." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Ainda Tem Dúvidas? A Gente Responde.</h2>
          <p className="text-zinc-400">Tudo o que você precisa saber para começar com confiança.</p>
        </div>

        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-xl md:rounded-2xl border-white/5 overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-5 md:p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-base md:text-lg font-bold pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-zinc-500 transition-transform duration-300 shrink-0 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 md:p-6 pt-0 text-zinc-400 leading-relaxed border-t border-white/5 text-sm md:text-base">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
