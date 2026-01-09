"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"

const books = [
  {
    id: 1,
    title: "The Silent Ocean",
    author: "Sarah Jenkins",
    image: "/artistic-book-cover-woman-in-red-dress-illustratio.jpg",
    size: "small",
  },
  {
    id: 2,
    title: "Echoes of Time",
    author: "Michael Ross",
    image: "/book-cover-chemistry-of-life-tree-branches-scienti.jpg",
  },
  {
    id: 3,
    title: "Future Economies",
    author: "Dr. Elena Wood",
    image: "/fantasy-book-cover-sea-witch-sarah-henning-octopus.jpg",
  },
  {
    id: 4,
    title: "Nordic Living",
    author: "Lars Hansen",
    image: "/book-cover-the-good-sister-alexa-blye-light-elegan.jpg",
  },
]

export function BookShowcase2Section() {
  return (
    <section className="relative bg-[#0c1222] py-16 md:py-20 lg:py-24 overflow-hidden">
      {/* Background blurred bookshelves */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('/dark-library-bookshelves-atmospheric.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(4px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Upper Section: Book Portfolio */}
        <div className="mb-16 md:mb-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12"
          >
            <div>
              <p className="text-[#F29E05] uppercase text-sm md:text-base font-sans font-semibold mb-2">
                OUR PORTFOLIO
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold">
                Books That Made History
              </h2>
            </div>
            <Link
              href="#"
              className="text-white hover:text-[#F29E05] transition-colors flex items-center gap-2 mt-4 md:mt-0 font-sans"
            >
              View Full Portfolio
              <span className="text-[#F29E05]">→</span>
            </Link>
          </motion.div>

          {/* Book Covers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative w-full h-64 mb-4 rounded overflow-hidden">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-sans font-bold text-gray-900 text-base mb-1">
                  {book.title}
                </h3>
                <p className="font-sans text-gray-600 text-sm">
                  {book.author}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lower Section: Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-[#0c122260] rounded-lg border-2  overflow-hidden relative">
            {/* Small circular icon in top-left overlapping portrait */}
            <div className="absolute top-4 left-4 w-6 h-6 md:w-8 md:h-8 bg-[#F29E05] rounded-full z-20"></div>

            <div className="flex flex-col md:flex-row">
              {/* Left Section: Portrait */}
              <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
                <Image
                  src="/Author.png"
                  alt="Eleanor Fitzgerald"
                  fill
                  className="object-cover object-center"
                />
              </div>

              {/* Right Section: Testimonial Content */}
              <div className="w-full md:w-3/5 bg-[#0c122225] p-6 md:p-8 flex flex-col justify-center">
                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 md:w-5 md:h-5 fill-[#F29E05] text-[#F29E05]"
                    />
                  ))}
                </div>

                {/* Main Quote */}
                <p className="font-serif text-[#F29E05] text-xl md:text-2xl lg:text-3xl font-bold mb-4">
                  Fusion Book Lab transformed my rough draft into a bestseller that changed my life.
                </p>

                {/* Detailed Testimonial */}
                <p className="font-sans text-gray-300 text-sm md:text-base mb-6 leading-relaxed">
                  I was hesitant about self-publishing, but the team&apos;s attention to detail, from the cover design to the marketing strategy, was world-class. Within three months, I sold over 10,000 copies.
                </p>

                {/* Author Information */}
                <div>
                  <p className="font-sans font-bold text-white text-base mb-1">
                    Eleanor Fitzgerald
                  </p>
                  <p className="font-sans text-gray-400 text-sm">
                    Author of &apos;The Glass Garden&apos;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
