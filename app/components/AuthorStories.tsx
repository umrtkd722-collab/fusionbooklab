"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    id: 1,
    quote: "Fusion Book Lab transformed my memoir into something I'm truly proud of. Their editing was meticulous, and the cover design exceeded my wildest expectations. Highly recommend!",
    author: "Sarah Mitchell",
    role: "Memoir Author",
    image: "/placeholder-user.jpg",
  },
  {
    id: 2,
    quote: "Professional, timely, and incredibly supportive. They guided me through every step of publishing my first novel. My book is now on Amazon and selling well!",
    author: "Marcus Chen",
    role: "Fiction Author",
    image: "/placeholder-user.jpg",
  },
  {
    id: 3,
    quote: "The ghostwriting service was exceptional. They captured my voice perfectly and delivered a manuscript that required minimal revisions. Worth every penny.",
    author: "Elena Rodriguez",
    role: "Business Author",
    image: "/placeholder-user.jpg",
  },
  {
    id: 4,
    quote: "Professional, timely, and incredibly supportive. They guided me through every step of publishing my first novel. My book is now on Amazon and selling well!",
    author: "Marcus Chen",
    role: "Fiction Author",
    image: "/placeholder-user.jpg",
  },
]

export function AuthorStoriesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [cardsPerView, setCardsPerView] = useState(4)

  // Determine cards per view based on screen size
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1280) {
        setCardsPerView(4)
      } else if (window.innerWidth >= 1024) {
        setCardsPerView(3)
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2)
      } else {
        setCardsPerView(1)
      }
    }

    updateCardsPerView()
    window.addEventListener("resize", updateCardsPerView)
    return () => window.removeEventListener("resize", updateCardsPerView)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - cardsPerView)

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying || cardsPerView >= testimonials.length) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, cardsPerView, maxIndex, testimonials.length])

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index, maxIndex))
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-12 md:mb-16"
        >
          Author Stories
        </motion.h2>

        {/* Cards Container - Grid on XL, Carousel on smaller screens */}
        <div className="relative">
          {/* Grid Layout for XL screens (all 4 cards visible) */}
          <div className="hidden xl:grid xl:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-white rounded-lg border-2 border-[#FFD700] p-6 relative h-full">
                  {/* Large Quote Icon */}
                  <div className="absolute top-2 right-2 text-[#FFD700] opacity-25 font-serif text-7xl md:text-8xl leading-none pointer-events-none select-none -z-0">
                    "
                  </div>

                  {/* Quote */}
                  <p className="text-gray-900 text-base leading-relaxed mb-6 font-sans relative z-10">
                    {testimonial.quote}
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-sans font-bold text-gray-900 text-sm">
                        {testimonial.author}
                      </p>
                      <p className="font-sans text-gray-700 text-xs mt-1">
                        {testimonial.role}
                      </p>
                    </div>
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
                transition={{ duration: 0.5, ease: "easeInOut" }}
                style={{
                  width: `${(testimonials.length / cardsPerView) * 100}%`,
                }}
              >
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className="shrink-0"
                    style={{
                      width: `${100 / testimonials.length}%`,
                    }}
                  >
                    <div className="px-3">
                      <div className="bg-white rounded-lg border-2 border-[#FFD700] p-6 relative h-full">
                        {/* Large Quote Icon */}
                        <div className="absolute top-2 right-2 text-[#FFD700] opacity-25 font-serif text-7xl md:text-8xl leading-none pointer-events-none select-none -z-0">
                          "
                        </div>

                        {/* Quote */}
                        <p className="text-gray-900 text-base leading-relaxed mb-6 font-sans relative z-10">
                          {testimonial.quote}
                        </p>

                        {/* Author Info */}
                        <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                          <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                            <Image
                              src={testimonial.image}
                              alt={testimonial.author}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-sans font-bold text-gray-900 text-sm">
                              {testimonial.author}
                            </p>
                            <p className="font-sans text-gray-700 text-xs mt-1">
                              {testimonial.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation Arrows */}
            {cardsPerView < testimonials.length && (
              <>
                <button
                  onClick={goToPrevious}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 hover:border-[#FFD700] z-20"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-700 hover:text-[#FFD700] transition-colors" />
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 hover:border-[#FFD700] z-20"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-6 h-6 text-gray-700 hover:text-[#FFD700] transition-colors" />
                </button>
              </>
            )}

            {/* Dots Indicator */}
            {cardsPerView < testimonials.length && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "bg-[#FFD700] w-8"
                        : "bg-gray-400 hover:bg-gray-500 w-2"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

