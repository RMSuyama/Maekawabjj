import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Camera } from 'lucide-react';

const NossaFamilia = () => {
  // Placeholder para as fotos do Instagram. 
  // Em um ambiente de produção real, usaríamos a API do Instagram (com Token) 
  // ou um Widget (como Elfsight/Snapwidget) para puxar automaticamente.
  const feedMocks = [
    "/gallery/photo-1.webp",
    "/gallery/photo-2.webp",
    "/gallery/photo-3.webp",
    "/gallery/photo-4.webp",
    "/gallery/photo-5.webp",
    "/gallery/photo-6.webp",
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  // Ícone SVG personalizado do Instagram para garantir compatibilidade
  const InstagramIcon = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.svgrepo.com/show/512399/instagram-167.svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <h1 className="font-outfit text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
              NOSSA <span className="text-brand-yellow">FAMÍLIA</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              O tatame é nossa casa e nossos parceiros de treino são nossa família. 
              Acompanhe o nosso dia a dia no dojô.
            </p>
          </div>
          
          <a 
            href="https://www.instagram.com/maekawadojobjj/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-full font-bold transition-all border border-white/10"
          >
            <InstagramIcon className="text-brand-yellow" size={20} />
            @maekawadojobjj
          </a>
        </motion.div>

        {/* Instagam Grid Simulation */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4"
        >
          {feedMocks.map((src, index) => (
            <motion.a
              key={index}
              variants={itemAnim}
              href="https://www.instagram.com/maekawadojobjj/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-brand-light-gray flex items-center justify-center cursor-pointer"
            >
              <img 
                src={src} 
                alt="Momento Dojo Maekawa" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-brand-yellow/0 group-hover:bg-brand-yellow/20 transition-colors duration-300 flex items-center justify-center">
                <InstagramIcon size={40} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-50 group-hover:scale-100" />
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a 
            href="https://www.instagram.com/maekawadojobjj/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-brand-yellow font-bold uppercase tracking-widest hover:text-white transition-colors"
          >
            Ver mais no Instagram
            <ArrowRight size={20} />
          </a>
        </motion.div>

      </div>
    </div>
  );
};

export default NossaFamilia;
