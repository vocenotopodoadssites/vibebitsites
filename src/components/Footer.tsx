import { Zap, Instagram, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-md">
            <div className="flex items-center gap-2 font-display font-bold text-2xl mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                <Zap className="w-6 h-6 text-white fill-current" />
              </div>
              <span>Vibebit</span>
            </div>
            <p className="text-zinc-500 leading-relaxed">
              Empoderando iniciantes a conquistar a internet através da inteligência artificial. O futuro da web é conversacional e acessível para todos.
            </p>
          </div>

          <div className="text-right">
            <h4 className="font-bold mb-4 uppercase tracking-widest text-xs text-zinc-400">Contato</h4>
            <p className="text-zinc-500">contato@vibebit.com.br</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-sm">
          <p>© 2026 Vibebit AI. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
