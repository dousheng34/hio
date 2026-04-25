import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Twitter, Github, Linkedin, Send } from "lucide-react";

// ─── ABOUT / PHILOSOPHY ────────────────────────────────────────────────────

const stack = [
  "STABLE DIFFUSION / COMFYUI",
  "MIDJOURNEY / RUNWAY GEN-2",
  "THREE.JS / WEBGL",
  "REACT / NEXT.JS",
  "TAILWIND CSS / FRAMER MOTION"
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-ink text-bone">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <p className="section-number text-bone/30 mb-8">02 / PHILOSOPHY</p>
          <h2 className="font-display font-bold text-5xl md:text-7xl uppercase tracking-tight leading-none mb-12">
            СЛИЯНИЕ <br />
            КОДА И <span className="text-blue-accent">ДУШИ</span>
          </h2>
          <div className="space-y-6 text-bone/60 text-lg font-light leading-relaxed max-w-xl">
            <p>
              Я верю, что искусственный интеллект — это не замена творцу, а самый мощный инструмент в истории человечества. 
              Моя цель — найти тот идеальный баланс, где холодные алгоритмы начинают резонировать с человеческими эмоциями.
            </p>
            <p>
              В AETHER STUDIO мы не просто создаем картинки. Мы проектируем цифровой опыт, 
              который расширяет восприятие реальности и заставляет задуматься о будущем медиа.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-end">
          <div className="border-t border-bone/10 pt-12">
            <p className="label-mono text-[10px] tracking-[0.3em] text-bone/30 mb-8 uppercase">TECH STACK / TOOLS</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stack.map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-3 border-b border-bone/5 group cursor-default">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-accent group-hover:scale-150 transition-transform" />
                  <span className="label-mono text-[11px] tracking-widest">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── CONTACT SECTION ───────────────────────────────────────────────────────

export const ContactSection = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-bone overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <p className="section-number mb-8 text-ink/20">03 / COLLABORATION</p>
            <h2 className="font-display font-bold text-5xl md:text-7xl text-ink uppercase tracking-tight leading-none mb-12">
              ДАВАЙТЕ <br />
              <span className="text-blue-accent">ТВОРИТЬ</span>
            </h2>
            
            <div className="space-y-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-ink/10 flex items-center justify-center text-blue-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="label-mono text-[10px] text-ink/30 mb-1 tracking-widest uppercase">EMAIL ME</p>
                  <a href="mailto:hello@aether-studio.ai" className="text-2xl font-display font-medium text-ink hover:text-blue-accent transition-colors">
                    hello@aether-studio.ai
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-ink/10 flex items-center justify-center text-blue-accent">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="label-mono text-[10px] text-ink/30 mb-1 tracking-widest uppercase">LOCATION</p>
                  <p className="text-2xl font-display font-medium text-ink">
                    DIGITAL NOMAD / EARTH
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-6">
                {[Twitter, Github, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 flex items-center justify-center text-ink/40 hover:text-blue-accent transition-colors border border-ink/5 hover:border-blue-accent/20 rounded-full">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-10 md:p-16 border border-ink/5 shadow-2xl shadow-ink/5 relative">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="label-mono text-[10px] text-ink/40 tracking-widest uppercase">YOUR NAME</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-blue-accent transition-colors font-display text-xl"
                  placeholder="JOHN DOE"
                />
              </div>
              <div className="space-y-2">
                <label className="label-mono text-[10px] text-ink/40 tracking-widest uppercase">YOUR EMAIL</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-blue-accent transition-colors font-display text-xl"
                  placeholder="HELLO@DOMAIN.COM"
                />
              </div>
              <div className="space-y-2">
                <label className="label-mono text-[10px] text-ink/40 tracking-widest uppercase">PROJECT DETAILS</label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-blue-accent transition-colors font-display text-xl resize-none"
                  placeholder="TELL ME ABOUT YOUR VISION..."
                />
              </div>
              
              <button className="w-full py-6 bg-ink text-bone font-mono text-xs tracking-[0.3em] uppercase hover:bg-blue-accent transition-colors flex items-center justify-center gap-4 group">
                SEND MESSAGE
                <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FOOTER ────────────────────────────────────────────────────────────────

export const Footer = () => {
  return (
    <footer className="py-12 px-6 md:px-12 bg-bone border-t border-ink/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="label-mono text-[9px] text-ink/30 tracking-[0.2em] uppercase">
          © 2024 AETHER STUDIO. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-10">
          <a href="#" className="label-mono text-[9px] text-ink/30 hover:text-ink transition-colors tracking-[0.2em] uppercase">PRIVACY POLICY</a>
          <a href="#" className="label-mono text-[9px] text-ink/30 hover:text-ink transition-colors tracking-[0.2em] uppercase">TERMS OF SERVICE</a>
        </div>
        <p className="label-mono text-[9px] text-ink/30 tracking-[0.2em] uppercase flex items-center gap-2">
          MADE WITH <span className="text-blue-accent">♥</span> AND AI
        </p>
      </div>
    </footer>
  );
};
