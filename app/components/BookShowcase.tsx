"use client"

import { motion } from "framer-motion"

const books = [
  {
    id: 1,
    title: "Viajo Sola",
    image: "/artistic-book-cover-woman-in-red-dress-illustratio.jpg",
    size: "small",
  },
  {
    id: 2,
    title: "The Chemistry of Life",
    image: "/book-cover-chemistry-of-life-tree-branches-scienti.jpg",
    size: "medium",
  },
  {
    id: 3,
    title: "Sea Witch",
    image: "/fantasy-book-cover-sea-witch-sarah-henning-octopus.jpg",
    size: "large",
  },
  {
    id: 4,
    title: "The Good Sister",
    image: "/book-cover-the-good-sister-alexa-blye-light-elegan.jpg",
    size: "medium",
  },
  {
    id: 5,
    title: "Viajo Sola",
    image: "/artistic-book-cover-woman-in-red-dress-illustratio.jpg",
    size: "small",
  },
]

export function BookShowcaseSection() {
  return (
   <section className="relative bg-[#0c1222] py-16 md:py-24 overflow-hidden">
      {/* FULL-SECTION SIDE GRADIENT WALLS */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 
                   bg-gradient-to-r from-[#1B263B] via-[#1B263B]/70 to-transparent
                   z-10"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 
                   bg-gradient-to-l from-[#1B263B] via-[#1B263B]/70 to-transparent
                   z-10"
      />

      <div className="container mx-auto px-4 relative z-20">
        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-serif font-bold text-3xl md:text-4xl lg:text-3xl text-white mb-4">
            Ready to{" "}
            <span className="relative inline-block">
              <span className="text-amber-500">Publish</span>
            </span>{" "}
            Your Book?
          </h2>

          <p className="text-gray-400 text-sm md:text-base lg:text-xl max-w-xl mx-auto mb-8 leading-relaxed">
            Partner with a comprehensive book writing and design team
            that engages readers and strengthens your brand.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-3 rounded-md text-sm uppercase tracking-wider transition-colors"
            >
              Get Started
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border rounded-full border-gray-500 hover:border-white text-white font-semibold px-8 py-3  text-sm uppercase tracking-wider transition-colors"
            >
              Free Consultation
            </motion.button>
          </div>
        </motion.div>

        {/* Book Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          {/* Books Container */}
          <div className="flex items-end justify-center gap-3 md:gap-6 px-4">
            {/* Left Edge Book (partial) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 0.5, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block flex-shrink-0 -ml-20"
            >
              <div
                className="w-[120px] h-[180px] rounded-sm shadow-2xl transform -rotate-6 translate-x-1/2"
                style={{
                  backgroundImage: `url('/dark-book-cover-silhouette-artistic.jpg')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Book 1 - Small Left */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -10, rotate: 0 }}
              className="flex-shrink-0 hidden sm:block"
            >
              <div
                className="w-[100px] md:w-[130px] h-[150px] md:h-[200px] rounded-sm shadow-2xl transform -rotate-3"
                style={{
                  backgroundImage: `url('/book-cover-woman-red-dress-artistic-illustration-v.jpg')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Book 2 - Medium Left */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -10, rotate: 0 }}
              className="flex-shrink-0"
            >
              <div
                className="w-[110px] md:w-[150px] h-[170px] md:h-[240px] rounded-sm shadow-2xl transform -rotate-2"
                style={{
                  backgroundImage: `url('/book-cover-the-chemistry-of-life-tree-branches-blu.jpg')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Book 3 - Center Large */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -15, scale: 1.05 }}
              className="flex-shrink-0 z-20"
            >
              <div
                className="w-[140px] md:w-[200px] h-[210px] md:h-[300px] rounded-sm shadow-2xl"
                style={{
                  backgroundImage: `url('/fantasy-book-cover-sea-witch-sarah-henning-dark-bl.jpg')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  boxShadow:
                    "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                }}
              />
            </motion.div>

            {/* Book 4 - Medium Right */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ y: -10, rotate: 0 }}
              className="flex-shrink-0"
            >
              <div
                className="w-[110px] md:w-[150px] h-[170px] md:h-[240px] rounded-sm shadow-2xl transform rotate-2"
                style={{
                  backgroundImage: `url('/book-cover-the-good-sister-alexa-blye-light-beige-.jpg')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Book 5 - Small Right */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
              whileHover={{ y: -10, rotate: 0 }}
              className="flex-shrink-0 hidden sm:block"
            >
              <div
                className="w-[100px] md:w-[130px] h-[150px] md:h-[200px] rounded-sm shadow-2xl transform rotate-3"
                style={{
                  backgroundImage: `url('/book-cover-woman-red-dress-artistic-illustration-t.jpg')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Right Edge Book (partial) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 0.5, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="hidden lg:block flex-shrink-0 -mr-20"
            >
              <div
                className="w-[120px] h-[180px] rounded-sm shadow-2xl transform rotate-6 -translate-x-1/2"
                style={{
                  backgroundImage: `url('/dark-book-cover-silhouette-artistic-mystery.jpg')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
