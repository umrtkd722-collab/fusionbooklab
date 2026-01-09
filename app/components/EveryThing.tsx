'use client';

import { motion } from 'framer-motion';
import { Edit, BookOpen, Globe, Megaphone, PenTool, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const ComprehensiveSolutionsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [cardsPerView, setCardsPerView] = useState(4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const cards = [
    {
      icon: Sparkles,
      bgIcon: PenTool,
      title: 'Premium Editing',
      description: 'Our seasoned editors refine your voice, ensuring your manuscript is polished, professional, and ready for the world stage.',
      buttonText: 'Learn More',
      buttonHref: '#',
    },
    {
      icon: PenTool,
      bgIcon: BookOpen,
      title: 'Cover Design',
      description: 'Award-winning designers create covers that pop off the shelf and demand attention in a crowded marketplace.',
      buttonText: 'View Gallery',
      buttonHref: '#',
    },
    {
      icon: Megaphone,
      bgIcon: Globe,
      title: 'Global Marketing',
      description: 'Strategic launch campaigns, social media management, and PR outreach to get your book into readers\' hands.',
      buttonText: 'See Results',
      buttonHref: '#',
    },
    {
      icon: Megaphone,
      bgIcon: BookOpen,
      title: 'Book Marketing Services',
      description: 'Reach more readers and boost your book sales with targeted book marketing services. We offer social media campaigns and strategic outreach.',
      buttonText: 'See Results',
      buttonHref: '#',
    },
  ];

  // Determine cards per view based on screen size
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1280) {
        setCardsPerView(4);
      } else if (window.innerWidth >= 1024) {
        setCardsPerView(2);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, cards.length - cardsPerView);

  // Auto-play carousel (only on smaller screens)
  useEffect(() => {
    if (!isAutoPlaying || cardsPerView >= 4) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, cardsPerView, maxIndex]);

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 bg-white">
      <motion.div
        className="max-w-7xl mx-auto text-center mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <motion.p
          className="text-lg uppercase text-[#F29E05] md:text-xl lg:text-lg font-bold font-sans mb-6"
          variants={itemVariants}
        >
          COMPREHENSIVE SOLUTIONS
        </motion.p>
        <motion.h2
          className="text-4xl text-black md:text-5xl lg:text-6xl font-bold font-serif mb-6"
          variants={itemVariants}
        >
          Everything You Need to Succeed
        </motion.h2>
        <motion.p
          className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-[#4B5563] font-sans"
          variants={itemVariants}
        >
          We don&apos;t just print books; we craft careers. From the first draft to the bestseller list, our team of experts handles every detail.
        </motion.p>
      </motion.div>

      {/* Cards Container - Grid on XL, Carousel on smaller screens */}
      <div className="max-w-7xl mx-auto relative">
        {/* Grid Layout for XL screens (all 4 cards visible) */}
        <div className="hidden xl:grid xl:grid-cols-4 gap-6 md:gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 group relative overflow-hidden h-full">
                {/* Large Background Icon */}
                <div className="absolute right-0 top-0 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                  <card.bgIcon className="w-48 h-48 md:w-64 md:h-64 text-gray-400" />
                </div>

                {/* Content */}
                <div className="flex flex-col text-left h-full relative z-10">
                  {/* Icon Container - Orange Square */}
                  <div className="w-12 h-12 bg-[#F29E05] flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-semibold text-black font-serif mb-3">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm md:text-base mb-6 flex-1 leading-relaxed">
                    {card.description}
                  </p>

                  {/* CTA Link */}
                  <a
                    href={card.buttonHref}
                    className="inline-flex items-center gap-1 text-[#F29E05] font-medium hover:underline transition-colors text-sm md:text-base"
                  >
                    {card.buttonText}
                    <span className="text-[#F29E05]">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Carousel Layout for smaller screens */}
        <div className="xl:hidden relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              animate={{
                x: `-${currentIndex * (100 / cardsPerView)}%`,
              }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              style={{
                width: `${(cards.length / cardsPerView) * 100}%`,
              }}
            >
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="shrink-0"
                  style={{
                    width: `${100 / cards.length}%`,
                  }}
                >
                  <div className="px-3">
                    <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 group relative overflow-hidden h-full">
                      {/* Large Background Icon */}
                      <div className="absolute right-0 top-0 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                        <card.bgIcon className="w-48 h-48 md:w-64 md:h-64 text-gray-400" />
                      </div>

                      {/* Content */}
                      <div className="flex flex-col text-left h-full relative z-10">
                        {/* Icon Container - Orange Square */}
                        <div className="w-12 h-12 bg-[#F29E05] flex items-center justify-center mb-4">
                          <card.icon className="w-6 h-6 text-white" />
                        </div>

                        {/* Title */}
                        <h3 className="text-lg md:text-xl font-semibold text-black font-serif mb-3">
                          {card.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 text-sm md:text-base mb-6 flex-1 leading-relaxed">
                          {card.description}
                        </p>

                        {/* CTA Link */}
                        <a
                          href={card.buttonHref}
                          className="inline-flex items-center gap-1 text-[#F29E05] font-medium hover:underline transition-colors text-sm md:text-base"
                        >
                          {card.buttonText}
                          <span className="text-[#F29E05]">→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows */}
          {cardsPerView < 4 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 hover:border-[#F29E05] z-20"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700 hover:text-[#F29E05] transition-colors" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 hover:border-[#F29E05] z-20"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6 text-gray-700 hover:text-[#F29E05] transition-colors" />
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {cardsPerView < 4 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-[#F29E05] w-8'
                      : 'bg-gray-300 hover:bg-gray-400 w-2'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ComprehensiveSolutionsSection;