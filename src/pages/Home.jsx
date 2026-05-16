import React from 'react';
import { MapPin, User, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative py-24 px-6 flex flex-col items-center justify-center min-h-[80vh] clip-path-slant bg-brand-gray/50">
        <motion.div 
          className="max-w-5xl mx-auto w-full flex flex-col items-center text-center"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
            <User size={16} className="text-brand-yellow" />
            <span className="text-sm font-medium tracking-wide text-gray-300">SENSEI MURILO MAEKAWA</span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-outfit text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-6 relative">
            <span className="block text-white">DOJO MAEKAWA</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-yellow-600">JJ REGISTRO</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Disciplina, técnica e superação. Junte-se à nossa equipe e transforme sua vida através do <strong className="text-white font-semibold">Brazilian Jiu-Jitsu</strong>.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
            <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" 
               className="group relative flex items-center justify-center gap-3 bg-brand-yellow text-black px-10 py-5 font-outfit text-lg uppercase tracking-widest font-bold overflow-hidden w-full sm:w-auto transition-transform duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 w-full h-full bg-white/40 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out skew-x-12"></div>
              <Zap size={24} className="group-hover:scale-110 transition-transform" />
              Agendar Aula
            </a>
            
            <a href="https://maps.google.com/?q=Avenida+Kazuo+Oiwa+,79+Jardim+Paulista" target="_blank" rel="noopener noreferrer"
               className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white px-10 py-5 font-outfit text-lg uppercase tracking-widest font-bold border border-white/10 w-full sm:w-auto transition-transform duration-300 hover:-translate-y-1">
              <MapPin size={24} className="text-brand-yellow" />
              Como Chegar
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex items-center gap-2 text-sm text-gray-500 font-medium">
            <MapPin size={16} />
            Avenida Kazuo Oiwa, 79 - Jardim Paulista
          </motion.div>
        </motion.div>
      </section>

      {/* Venha nos Visitar CTA */}
      <section className="relative py-24 border-t border-white/10 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeUp} className="font-outfit text-3xl md:text-4xl font-black uppercase tracking-tighter mb-6">
              VENHA NOS <span className="text-brand-yellow">VISITAR</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 text-lg mb-8 leading-relaxed">
              Temos uma estrutura preparada para receber alunos de todos os níveis. Faça-nos uma visita, conheça o Sensei Murilo Maekawa e participe de uma aula experimental gratuita.
            </motion.p>
            <motion.ul variants={fadeUp} className="space-y-4 mb-10">
              {['Ambiente familiar', 'Tatame de alta qualidade', 'Treinos focados na técnica'].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-white font-medium">
                  <CheckCircle2 size={24} className="text-brand-yellow" />
                  {benefit}
                </li>
              ))}
            </motion.ul>
            <motion.a variants={fadeUp} href="https://maps.google.com/?q=Avenida+Kazuo+Oiwa+,79+Jardim+Paulista" target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-3 text-brand-yellow font-bold uppercase tracking-widest hover:text-white transition-colors">
              <MapPin size={24} />
              Avenida Kazuo Oiwa, 79 - Jardim Paulista
              <ArrowRight size={20} className="ml-2" />
            </motion.a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-brand-black p-8 md:p-12 rounded-sm border border-white/10 relative overflow-hidden"
          >
             <h3 className="font-outfit text-2xl font-bold uppercase mb-4 text-white">Pronto para treinar?</h3>
             <p className="text-gray-400 mb-8">
               Não deixe para depois. Entre em contato agora pelo WhatsApp e agende a sua primeira aula experimental. É gratuita e sem compromisso.
             </p>
             <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" 
                className="group relative flex items-center justify-between bg-brand-yellow text-black px-8 py-5 font-outfit text-lg uppercase tracking-widest font-bold overflow-hidden w-full transition-colors duration-300 hover:bg-yellow-400">
               <span>Falar no WhatsApp</span>
               <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
             </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
