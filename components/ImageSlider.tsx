import React, { useState, useEffect, useRef } from 'react';

interface Slide {
  src: string;
  heading?: string;
  paragraph?: string;
}

interface ImageSliderProps {
  slides: Slide[];
  interval?: number;
}

export const ImageSlider: React.FC<ImageSliderProps> = ({ slides, interval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === slides.length - 1 ? 0 : prevIndex + 1
        ),
      interval
    );

    return () => {
      resetTimeout();
    };
  }, [currentIndex, slides.length, interval]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="relative w-full h-full flex-shrink-0">
            <img
              src={slide.src}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {(slide.heading || slide.paragraph) && (
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4 sm:p-8">
                {slide.heading && (
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-wide mb-4 text-shadow-lg">
                    {slide.heading}
                  </h1>
                )}
                {slide.paragraph && (
                  <p className="max-w-2xl text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed text-shadow-lg">
                    {slide.paragraph}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === index ? 'bg-amber-400 scale-125' : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};