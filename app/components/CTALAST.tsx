"use client"

import { motion } from "framer-motion"

export function CTALastSection() {
  return (
    <section className="relative bg-[#0c1222] py-16 md:py-20 lg:py-24 overflow-hidden">
      {/* Background decorative vertical shapes */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute left-[8%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
        <div className="absolute left-[18%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
        <div className="absolute left-[28%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
        <div className="absolute left-[38%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
        <div className="absolute left-[48%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
        <div className="absolute left-[58%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
        <div className="absolute left-[68%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
        <div className="absolute left-[78%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
        <div className="absolute left-[88%] top-0 bottom-0 w-2 bg-[#0a0f1a]"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl lg:text-4xl text-white mb-4"
        >
          Ready to Publish Your Masterpiece?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-gray-400 text-sm md:text-base mb-8 max-w-xl mx-auto font-sans"
        >
          Schedule a free consultation with our publishing experts. Let&apos;s discuss your vision and create a custom plan
          for your book.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#F29E05] hover:bg-[#d97706] text-white font-medium px-6 py-2.5 rounded text-sm transition-colors"
          >
            Get Free Quote
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-white hover:border-gray-300 text-white font-medium px-6 py-2.5 rounded text-sm transition-colors bg-transparent"
          >
            Schedule Call
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
