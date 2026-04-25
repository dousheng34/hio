import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-accent/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-accent/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ink/10 bg-white/50 backdrop-blur-sm mb-8">
            <Sparkles size={14} className="text-blue-accent" />
            <span className="label-mono text-[10px] tracking-widest text-ink/60 uppercase">
              AI-Powered Creative Vision
            </span>
          </div>

          <h1 className="font-display font-bold text-6xl md:text-8xl lg:text-9xl text-ink uppercase tracking-tighter leading-[0.85] mb-8">
            AETHER <br />
            <span className="text-blue-accent">STUDIO</span>
          </h1>

          <p className="max-w-2xl mx-auto text-ink/60 text-lg md:text-xl font-light leading-relaxed mb-12">
            Исследование границ между человеческим воображением и нейронными сетями. 
            Создаю визуальные миры, где алгоритмы обретают эстетику.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#portfolio" className="btn-primary group">
              СМОТРЕТЬ РАБОТЫ
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="label-mono text-xs text-ink/40 hover:text-ink transition-colors tracking-widest border-b border-transparent hover:border-ink/20 pb-1">
              ОБСУДИТЬ ПРОЕКТ
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="label-mono text-[9px] vertical-text tracking-[0.3em] text-ink/20">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-accent/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
