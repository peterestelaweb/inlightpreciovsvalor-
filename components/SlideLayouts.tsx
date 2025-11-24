import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../types';
import { ArrowRight, DollarSign, Clock, TrendingUp, ShieldCheck, Zap, Layers, Target, ChevronDown, Play, ExternalLink } from 'lucide-react';

interface SlideProps {
  data: SlideData;
}

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { type: "spring", stiffness: 50 }
  }
};

export const CoverSlide: React.FC<SlideProps> = ({ data }) => (
  <div className="flex flex-col items-center justify-center w-full min-h-full py-4 md:py-0 text-center space-y-6 md:space-y-8 relative z-10">
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative w-full max-w-4xl aspect-[4/5] md:aspect-video rounded-2xl overflow-hidden shadow-2xl border border-amber-500/20 group"
    >
      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-all duration-500 z-10"></div>
      <img src={data.image} alt="Cover" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 p-6 md:p-12">
         <motion.span 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-amber-400 tracking-[0.2em] text-xs md:text-sm font-semibold uppercase mb-3 md:mb-4"
        >
          {data.highlight}
        </motion.span>
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg max-w-3xl leading-tight font-serif">
          {data.title}
        </h1>
        <p className="text-base sm:text-lg md:text-2xl text-zinc-200 font-light tracking-wide max-w-2xl drop-shadow-md">
          {data.subtitle}
        </p>
      </div>
    </motion.div>
  </div>
);

export const ContentSplitSlide: React.FC<SlideProps> = ({ data }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 w-full min-h-full items-center py-4 md:py-0">
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 md:space-y-8 order-1">
      <motion.div variants={itemVariants}>
        <div className="w-12 h-1 bg-amber-500 mb-4 md:mb-6"></div>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 md:mb-4 leading-tight font-serif">{data.title}</h2>
        <h3 className="text-xl md:text-2xl text-amber-500/80 font-serif italic">{data.subtitle}</h3>
      </motion.div>
      <motion.div variants={itemVariants} className="p-4 md:p-6 bg-zinc-900/50 border border-zinc-800 rounded-lg backdrop-blur-sm">
        <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
          {data.highlight}
        </p>
      </motion.div>
    </motion.div>
    
    <motion.div 
      variants={containerVariants} 
      initial="hidden" 
      animate="visible" 
      className="space-y-4 md:space-y-6 order-2"
    >
      {data.content?.map((item, idx) => (
        <motion.div key={idx} variants={itemVariants} className="flex items-start gap-3 md:gap-4 p-3 md:p-4 hover:bg-zinc-800/30 rounded-lg transition-colors">
          <div className="mt-1 min-w-[20px] md:min-w-[24px] text-amber-500">
             {idx === 0 ? <Target className="w-5 h-5 md:w-6 md:h-6"/> : idx === 1 ? <TrendingUp className="w-5 h-5 md:w-6 md:h-6"/> : <Zap className="w-5 h-5 md:w-6 md:h-6"/>}
          </div>
          <p className="text-zinc-100 text-base md:text-xl font-light leading-relaxed">{item}</p>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

export const ContentListSlide: React.FC<SlideProps> = ({ data }) => (
  <div className="flex flex-col w-full min-h-full justify-center max-w-4xl mx-auto py-4 md:py-0">
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-8 md:mb-16"
    >
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 md:mb-3 font-serif">{data.title}</h2>
      <p className="text-zinc-400 text-base md:text-xl">{data.subtitle}</p>
    </motion.div>

    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-4 md:gap-6"
    >
      {data.content?.map((item, idx) => (
        <motion.div 
          key={idx} 
          variants={itemVariants}
          className="flex items-start md:items-center gap-4 md:gap-6 p-4 md:p-6 bg-zinc-900 border border-zinc-800 rounded-xl shadow-lg group hover:border-amber-500/50 transition-all"
        >
          <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-full bg-zinc-800 text-amber-500 font-bold text-sm md:text-xl group-hover:bg-amber-500 group-hover:text-black transition-colors">
            {idx + 1}
          </div>
          <p className="text-base md:text-xl text-zinc-100 leading-snug">{item}</p>
        </motion.div>
      ))}
    </motion.div>

    {data.highlight && (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 md:mt-12 text-center"
      >
        <span className="inline-block px-4 py-2 md:px-6 border border-amber-500 text-amber-400 rounded-full text-xs md:text-sm tracking-widest uppercase bg-amber-500/10">
          {data.highlight}
        </span>
      </motion.div>
    )}
  </div>
);

export const DiagramBridgeSlide: React.FC<SlideProps> = ({ data }) => (
  <div className="flex flex-col items-center justify-center w-full min-h-full py-8 md:py-0">
    <motion.div className="text-center mb-8 md:mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 font-serif">{data.title}</h2>
      <p className="text-zinc-400 text-base md:text-lg">{data.subtitle}</p>
    </motion.div>

    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center md:items-stretch mb-8 md:mb-12 relative"
    >
      {/* Point A */}
      <motion.div variants={itemVariants} className="bg-zinc-900/80 p-6 md:p-8 rounded-2xl border border-zinc-800 flex flex-col items-center text-center relative z-10 w-full">
        <div className="w-12 h-12 md:w-16 md:h-16 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mb-4">
          <Layers className="w-6 h-6 md:w-8 md:h-8" />
        </div>
        <h3 className="text-lg md:text-xl font-bold text-white mb-2">Situación Actual</h3>
        <p className="text-zinc-400 text-xs md:text-sm">Dolor, confusión, pérdida de dinero, caos.</p>
      </motion.div>

      {/* The Bridge */}
      <motion.div variants={itemVariants} className="flex flex-col items-center justify-center relative z-0 py-4 md:py-0">
        {/* Horizontal Line for Desktop */}
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-zinc-800 via-amber-500 to-zinc-800 -z-10 transform -translate-y-1/2"></div>
        {/* Vertical Line for Mobile */}
        <div className="block md:hidden absolute top-0 bottom-0 left-1/2 w-1 bg-gradient-to-b from-zinc-800 via-amber-500 to-zinc-800 -z-10 transform -translate-x-1/2"></div>
        
        <div className="bg-black p-3 md:p-4 border border-amber-500 rounded-xl z-10 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
          <h4 className="text-amber-500 font-bold text-base md:text-lg uppercase tracking-wider text-center">Tu Método</h4>
        </div>
        <p className="mt-2 md:mt-4 text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest bg-black/50 backdrop-blur px-2">La Brecha</p>
      </motion.div>

      {/* Point B */}
      <motion.div variants={itemVariants} className="bg-zinc-900/80 p-6 md:p-8 rounded-2xl border border-zinc-800 flex flex-col items-center text-center relative z-10 w-full">
        <div className="w-12 h-12 md:w-16 md:h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-4">
          <Target className="w-6 h-6 md:w-8 md:h-8" />
        </div>
        <h3 className="text-lg md:text-xl font-bold text-white mb-2">Situación Deseada</h3>
        <p className="text-zinc-400 text-xs md:text-sm">Resultado, claridad, beneficio, paz.</p>
      </motion.div>
    </motion.div>

    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-3xl text-center space-y-3 md:space-y-4">
        {data.content?.map((c, i) => (
             <motion.p key={i} variants={itemVariants} className="text-zinc-300 font-light text-base md:text-lg italic">"{c}"</motion.p>
        ))}
    </motion.div>
  </div>
);

export const EquationSlide: React.FC<SlideProps> = ({ data }) => (
  <div className="flex flex-col items-center justify-center w-full min-h-full py-8 md:py-0">
    <h2 className="text-2xl md:text-4xl font-bold text-white mb-8 md:mb-12 text-center font-serif">{data.title}</h2>
    
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, type: "spring" }}
      className="bg-zinc-900 border border-zinc-700 p-6 md:p-12 rounded-3xl shadow-2xl relative w-full max-w-4xl"
    >
      <div className="absolute -top-4 md:-top-6 left-1/2 transform -translate-x-1/2 bg-amber-500 text-black px-4 py-1 md:px-6 md:py-2 rounded-full font-bold uppercase tracking-widest text-xs md:text-sm shadow-lg whitespace-nowrap">
        Valor Percibido
      </div>

      <div className="flex flex-col items-center gap-6 md:gap-8 pt-4">
        {/* Numerator */}
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 text-xl md:text-3xl font-bold text-green-400 text-center">
           <motion.div 
             initial={{ y: 20, opacity: 0 }} 
             animate={{ y: 0, opacity: 1 }} 
             transition={{ delay: 0.5 }}
             className="flex items-center gap-2"
           >
             <Target className="w-5 h-5 md:w-6 md:h-6 shrink-0" /> 
             <span>{data.extra.numerator[0]}</span>
           </motion.div>
           <span className="text-zinc-600 hidden md:inline">×</span>
           <span className="text-zinc-600 md:hidden text-sm">multiplicado por</span>
           <motion.div 
             initial={{ y: 20, opacity: 0 }} 
             animate={{ y: 0, opacity: 1 }} 
             transition={{ delay: 0.7 }}
             className="flex items-center gap-2"
           >
             <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 shrink-0" /> 
             <span>{data.extra.numerator[1]}</span>
           </motion.div>
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 md:h-1 bg-zinc-600 rounded-full"></div>

        {/* Denominator */}
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 text-xl md:text-3xl font-bold text-red-400 text-center">
          <motion.div 
             initial={{ y: -20, opacity: 0 }} 
             animate={{ y: 0, opacity: 1 }} 
             transition={{ delay: 0.9 }}
             className="flex items-center gap-2"
           >
             <Clock className="w-5 h-5 md:w-6 md:h-6 shrink-0" /> 
             <span>{data.extra.denominator[0]}</span>
           </motion.div>
           <span className="text-zinc-600 hidden md:inline">×</span>
           <span className="text-zinc-600 md:hidden text-sm">multiplicado por</span>
           <motion.div 
             initial={{ y: -20, opacity: 0 }} 
             animate={{ y: 0, opacity: 1 }} 
             transition={{ delay: 1.1 }}
             className="flex items-center gap-2"
           >
             <TrendingUp className="w-5 h-5 md:w-6 md:h-6 transform rotate-180 shrink-0" /> 
             <span>{data.extra.denominator[1]}</span>
           </motion.div>
        </div>
      </div>
    </motion.div>

    <motion.p 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 1.5 }}
        className="mt-8 md:mt-12 text-zinc-400 text-center max-w-xl text-sm md:text-base px-4"
    >
        Para aumentar el valor exponencialmente, debes <span className="text-green-400">maximizar lo de arriba</span> y <span className="text-red-400">reducir a cero lo de abajo</span>.
    </motion.p>
  </div>
);

export const ClosingSlide: React.FC<SlideProps> = ({ data }) => (
  <div className="flex flex-col items-center justify-center w-full min-h-full py-8 md:py-0 text-center relative">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-black to-black -z-10"></div>
    
    <motion.h2 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="text-3xl md:text-6xl font-serif text-white mb-8 md:mb-12 leading-tight"
    >
      {data.title}
    </motion.h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl w-full mb-8 md:mb-16">
      {data.content?.map((item, idx) => (
        <motion.div 
          key={idx}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-zinc-900/50 backdrop-blur border border-zinc-800 p-4 md:p-6 rounded-xl hover:bg-zinc-800 transition-colors flex items-start md:items-center gap-4 text-left"
        >
          <div className="bg-amber-500 text-black p-2 rounded-lg shrink-0 mt-1 md:mt-0">
             {idx === 0 ? <Target size={20}/> : idx === 1 ? <Clock size={20}/> : idx === 2 ? <DollarSign size={20}/> : <TrendingUp size={20}/>}
          </div>
          <span className="text-zinc-200 font-medium text-base md:text-lg leading-snug">{item}</span>
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="mt-auto md:mt-0 pb-8 md:pb-0"
    >
        <p className="text-lg md:text-2xl font-serif text-amber-500 tracking-[0.3em]">{data.highlight}</p>
        <p className="text-zinc-600 text-xs md:text-sm mt-4">Resumen generado para InLight</p>
    </motion.div>
  </div>
);

export const VideoCtaSlide: React.FC<SlideProps> = ({ data }) => (
  <div className="flex flex-col items-center justify-center w-full min-h-full py-8 md:py-0 relative z-10">
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="relative group w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl border border-amber-500/30 cursor-pointer"
      onClick={() => data.link && window.open(data.link, '_blank')}
    >
      {/* Image */}
      <img
        src={data.image}
        alt="Video Thumbnail"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
        <motion.div
           whileHover={{ scale: 1.1 }}
           className="w-20 h-20 md:w-24 md:h-24 bg-amber-500 rounded-full flex items-center justify-center text-black shadow-[0_0_30px_rgba(245,158,11,0.6)]"
        >
          <Play className="w-8 h-8 md:w-10 md:h-10 fill-current ml-1" />
        </motion.div>
      </div>
    </motion.div>

    <div className="mt-8 md:mt-12 text-center space-y-4">
      <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">{data.title}</h2>
      <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">{data.subtitle}</p>

      {data.link && (
        <a
          href={data.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 font-bold tracking-widest uppercase mt-4 transition-colors border-b border-amber-500/50 hover:border-amber-400 pb-1"
        >
          Ver en YouTube <ExternalLink className="w-4 h-4" />
        </a>
      )}

       <div className="mt-12 md:mt-16">
          <span className="font-serif font-bold text-4xl md:text-6xl tracking-widest text-zinc-800 uppercase select-none">
            {data.highlight}
          </span>
       </div>
    </div>
  </div>
);