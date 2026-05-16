import React from 'react';
import { Clock, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';

const Horarios = () => {
  const scheduleData = [
    { title: "Jiu Jitsu (Misto)", days: "Seg - Qua - Sex", time: "18h às 19h", tag: "TODOS OS NÍVEIS" },
    { title: "Jiu Jitsu (Kids)", days: "Seg - Qua - Sex", time: "19h às 20h", tag: "INFANTIL" },
    { title: "Jiu Jitsu (Adulto)", days: "Seg - Qua - Sex", time: "20h às 21:30h", tag: "INTENSO" },
    { title: "Jiu Jitsu (Iniciante)", days: "Ter - Qui", time: "18h às 19h", tag: "COMECE AQUI" },
    { title: "No-Gi", days: "Ter - Qui", time: "19h às 20h", tag: "SEM QUIMONO" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <h1 className="font-outfit text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
              GRADE DE <span className="text-brand-yellow">AULAS</span>
            </h1>
            <p className="text-xl text-gray-400">Encontre o melhor horário para a sua rotina e venha treinar.</p>
          </div>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {scheduleData.map((item, index) => (
            <motion.div 
              variants={itemAnim}
              key={index} 
              className="group relative bg-brand-light-gray rounded-sm p-8 border border-white/5 hover:border-brand-yellow hover:bg-[#1a1800] transition-colors duration-300 overflow-hidden transform"
            >
              {/* Background Number */}
              <div className="absolute -right-4 -bottom-8 font-outfit text-9xl font-black text-white/[0.02] group-hover:text-brand-yellow/[0.05] transition-colors duration-500 pointer-events-none">
                0{index + 1}
              </div>
              
              <div className="inline-block px-3 py-1 bg-white/10 group-hover:bg-brand-yellow/20 text-xs font-bold text-gray-300 group-hover:text-brand-yellow rounded-sm mb-6 uppercase tracking-wider transition-colors">
                {item.tag}
              </div>

              <h3 className="font-outfit text-2xl font-bold uppercase text-white mb-6 tracking-tight">{item.title}</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gray-300 bg-black/40 p-3 rounded-sm border border-white/5">
                  <CalendarDays size={20} className="text-brand-yellow" />
                  <span className="font-semibold tracking-wide text-sm">{item.days}</span>
                </div>
                <div className="flex items-center gap-4 text-gray-300 bg-black/40 p-3 rounded-sm border border-white/5">
                  <Clock size={20} className="text-brand-yellow" />
                  <span className="font-semibold tracking-wide text-sm">{item.time}</span>
                </div>
              </div>

              <div className="mt-8 w-full h-[2px] bg-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-0 bg-brand-yellow group-hover:w-full transition-all duration-700 ease-out"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Horarios;
