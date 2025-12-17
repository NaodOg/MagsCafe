import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from 'lucide-react';

const CarouselCard = ({ items }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  useEffect(() => {
    setCanScrollPrev(currentSlide > 0);
    setCanScrollNext(currentSlide < items.length - 1);
  }, [currentSlide, items.length]);

  const goToPrevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToNextSlide = () => {
    if (currentSlide < items.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto relative">
      <div className="relative h-96 overflow-hidden rounded-2xl">
        {items.map((item, index) => (
          <motion.div
            key={index}
            className={`absolute inset-0 rounded-2xl overflow-hidden ${
              index === currentSlide ? "z-10" : "z-0"
            }`}
            initial={{ opacity: 0, x: index > currentSlide ? 300 : -300 }}
            animate={{ 
              opacity: index === currentSlide ? 1 : 0,
              x: index === currentSlide ? 0 : (index < currentSlide ? -300 : 300)
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-accent/90 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-left text-white">
              <h3 className="font-display text-2xl font-semibold mb-2">{item.title}</h3>
              <p className="text-white/90">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="absolute top-1/2 left-4 -translate-y-1/2 z-20">
        <button
          onClick={goToPrevSlide}
          disabled={!canScrollPrev}
          className={`p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg ${
            canScrollPrev ? "hover:bg-white text-accent" : "opacity-50 cursor-not-allowed"
          }`}
        >
          <ArrowLeft size={20} />
        </button>
      </div>
      
      <div className="absolute top-1/2 right-4 -translate-y-1/2 z-20">
        <button
          onClick={goToNextSlide}
          disabled={!canScrollNext}
          className={`p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg ${
            canScrollNext ? "hover:bg-white text-accent" : "opacity-50 cursor-not-allowed"
          }`}
        >
          <ArrowRight size={20} />
        </button>
      </div>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CarouselCard;