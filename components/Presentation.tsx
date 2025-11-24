import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Menu } from 'lucide-react';
import { SLIDES } from '../constants';
import { SlideType } from '../types';
import { 
  CoverSlide, 
  ContentSplitSlide, 
  ContentListSlide, 
  DiagramBridgeSlide, 
  EquationSlide, 
  ClosingSlide,
  VideoCtaSlide
} from './SlideLayouts';

const Presentation: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  
  // Touch handling state
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const nextSlide = useCallback(() => {
    if (currentIndex < SLIDES.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Touch handlers
  const onTouchStartHandler = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMoveHandler = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEndHandler = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  const currentSlideData = SLIDES[currentIndex];

  const renderSlide = () => {
    switch (currentSlideData.type) {
      case SlideType.COVER:
        return <CoverSlide data={currentSlideData} />;
      case SlideType.CONTENT_SPLIT:
        return <ContentSplitSlide data={currentSlideData} />;
      case SlideType.CONTENT_LIST:
        return <ContentListSlide data={currentSlideData} />;
      case SlideType.DIAGRAM_BRIDGE:
        return <DiagramBridgeSlide data={currentSlideData} />;
      case SlideType.EQUATION:
        return <EquationSlide data={currentSlideData} />;
      case SlideType.CLOSING:
        return <ClosingSlide data={currentSlideData} />;
      case SlideType.VIDEO_CTA:
        return <VideoCtaSlide data={currentSlideData} />;
      default:
        return <ContentSplitSlide data={currentSlideData} />;
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    })
  };

  return (
    <div className="w-full h-[100dvh] bg-zinc-950 flex flex-col overflow-hidden text-zinc-100 selection:bg-amber-500 selection:text-black font-sans">
      {/* Top Bar */}
      <div className="h-14 md:h-16 border-b border-zinc-800/50 flex items-center justify-between px-4 md:px-8 bg-zinc-950/80 backdrop-blur z-50 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
          <span className="font-serif font-bold text-lg md:text-xl tracking-wide text-white">IN LIGHT</span>
        </div>
        <div className="text-zinc-500 text-xs md:text-sm font-mono">
          {currentIndex + 1} / {SLIDES.length}
        </div>
      </div>

      {/* Main Stage */}
      <div 
        className="flex-1 relative overflow-hidden bg-zinc-950"
        onTouchStart={onTouchStartHandler}
        onTouchMove={onTouchMoveHandler}
        onTouchEnd={onTouchEndHandler}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-black pointer-events-none"></div>
        
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="w-full h-full absolute inset-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent"
          >
            <div className="min-h-full w-full max-w-7xl mx-auto p-4 md:p-12 lg:p-16 flex flex-col justify-center">
               {renderSlide()}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls / Progress */}
      <div className="h-16 md:h-20 border-t border-zinc-800/50 flex items-center justify-between px-4 md:px-8 bg-zinc-950 z-50 shrink-0">
        <div className="flex-1 max-w-[120px] md:max-w-xs mr-4">
           {/* Progress Bar */}
           <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
             <motion.div 
               className="h-full bg-amber-500"
               initial={{ width: 0 }}
               animate={{ width: `${((currentIndex + 1) / SLIDES.length) * 100}%` }}
               transition={{ duration: 0.5 }}
             />
           </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={prevSlide} 
            disabled={currentIndex === 0}
            className="p-2 md:p-3 rounded-full hover:bg-zinc-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-amber-500 active:scale-95"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6" />
          </button>
          <button 
            onClick={nextSlide}
            disabled={currentIndex === SLIDES.length - 1}
            className="p-2 md:p-3 rounded-full bg-amber-500 text-black hover:bg-amber-400 disabled:opacity-30 disabled:bg-zinc-800 disabled:text-zinc-500 transition-colors active:scale-95"
            aria-label="Next Slide"
          >
            <ChevronRight size={20} className="md:w-6 md:h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Presentation;