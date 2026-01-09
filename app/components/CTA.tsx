"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import Image from "next/image"

const bookCovers = [
  {
    id: 1,
    title: "beyond FREEDOM",
    subtitle: "DIARY OF AN IRANIAN GIRL",
    author: "SANAZ SEPIDAR",
    image: "/artistic-book-cover-woman-in-red-dress-illustratio.jpg",
  },
  {
    id: 2,
    title: "GIDEON FALLS",
    subtitle: "",
    author: "",
    image: "/fantasy-book-cover-puzzle-masters-dark-magic-red-h.jpg",
  },
  {
    id: 3,
    title: "TO BE DISCUS",
    subtitle: "subtitle subtitle subtitlesubtitle",
    author: "KATHERINE PRO",
    image: "/book-cover-the-chemistry-of-life-tree-branches-blu.jpg",
  },
]

export function CTASection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bookCovers.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section className="relative bg-[#0c1222] py-16 md:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Section - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight"
            >
              Partner with Top{" "}
              <span className="text-[#F29E05]">Book Writing and Publishing Services</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-white text-base md:text-lg mb-8 leading-relaxed"
            >
              We handle the writing, editing, illustrating, publishing, and marketing of books.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#F29E05] hover:bg-[#d97706] text-white font-medium px-8 py-3 rounded-lg text-base transition-colors"
              >
                GET STARTED
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white rounded-full
                 hover:bg-gray-100 text-black
                  font-medium px-8 py-3  text-base transition-colors"
              >
                FREE CONSULTATION
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Section - Book Covers Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="overflow-hidden">
              <motion.div
                className="flex"
                animate={{
                  x: `-${currentIndex * 100}%`,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {bookCovers.map((book, index) => (
                  <div
                    key={book.id}
                    className="min-w-full px-4"
                  >
                    <div className="relative border-2 border-[#DAA520] rounded-lg overflow-hidden shadow-2xl">
                      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px]">
                        <Image
                          src={book.image}
                          alt={book.title}
                          fill
                          className="object-cover"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {bookCovers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-[#F29E05] w-8"
                      : "bg-gray-400 hover:bg-gray-500 w-2"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
