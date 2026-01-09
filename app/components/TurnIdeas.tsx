"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function TurnIdeasSection() {
  return (
    <section className="relative bg-gray-50 py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="text-start mb-12"> 
            {/* Main Headline */}
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gray-900">Turn Your Ideas Into a </span>
                <span className="text-[#F29E05]">Published Book</span>
            </h1>
            <p className="font-sans    text-gray-700 text-base md:text-lg max-w-3xl mx-auto  leading-relaxed">
              Don&apos;t let time constraints or lack of energy stop your stories from being told. Our expert book writing services transform your concepts into engaging manuscripts, ensuring your unique voice reaches a broad audience.
            </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Section: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >

            {/* Introductory Paragraph */}

            {/* Secondary Headline */}
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
              <span className="text-gray-900">Collaborate with </span>
              <span className="text-[#F29E05]">Fusion Book Lab for Top-Tier Book Writing Services</span>
            </h2>

            {/* Body Paragraphs */}
            <div className="space-y-4 font-sans text-gray-700 text-sm md:text-base leading-relaxed">
              <p>
                Your book deserves more than simple ghostwriting — it deserves to be a literary gem that resonates with readers seeking genuine, quality content.
              </p>
              <p>
                At Fusion Book Lab, quality is embedded in every phase of our writing and publishing workflow. We bring creativity, skill, and passion to each project, supported by an expert team and streamlined processes.
              </p>
              <p>
                For over seven years, we have assisted authors in beginning their writing journey and helped brands broaden their reach through expertly crafted books designed to captivate readers now and for years ahead.
              </p>
              <p>
                With Fusion Book Lab, your story will be expertly shaped for maximum effect and receive comprehensive support throughout the entire publishing process. Place your literary aspirations in the hands of dedicated professionals.
              </p>
            </div>

            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#F29E05] hover:bg-[#d97706] text-white font-semibold px-8 py-3 rounded-lg text-base transition-colors"
              >
                GET STARTED
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg text-base transition-colors"
              >
                FREE CONSULTATION
              </motion.button>
            </div>
          </motion.div>

          {/* Right Section: Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-96 md:h-[500px] lg:h-[600px] flex items-center justify-center"
          >
            <div className="relative w-full h-full">
              <Image
                src="/liberia-national-emblem-national-independence-day 1.png"
                alt="Book transforming into waves"
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

