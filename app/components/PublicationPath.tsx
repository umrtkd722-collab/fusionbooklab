"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: 1,
    title: "Consultation",
    description: "We define your goals, target audience, and publishing roadmap.",
    isOrange: false,
  },
  {
    number: 2,
    title: "Production",
    description: "Editing, typesetting, and cover design by industry experts.",
    isOrange: true,
  },
  {
    number: 3,
    title: "Distribution",
    description: "Your book goes live on Amazon, B&N, and 40,000+ retailers.",
    isOrange: false,
  },
  {
    number: 4,
    title: "Launch",
    description: "Marketing campaigns kick off to drive sales and reviews.",
    isOrange: true,
  },
]

export function PublicationPathSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="text-[#F29E05] uppercase text-sm md:text-base font-sans font-semibold mb-4">
            THE JOURNEY
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900">
            Your Path to Publication
          </h2>
        </motion.div>

        {/* Four-Step Process */}
        <div className="relative mb-16 md:mb-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 lg:gap-8 relative">
            {/* Connecting Line - Hidden on mobile, positioned to connect circles */}
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 z-0"></div>

            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex flex-col items-center text-center z-10"
              >
                {/* Number Circle */}
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 relative z-10 ${
                    step.isOrange ? "bg-[#F29E05]" : "bg-gray-900"
                  }`}
                >
                  {step.number}
                </div>

                {/* Title */}
                <h3 className="font-sans font-bold text-gray-900 text-lg mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call-to-Action Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gray-100 rounded-lg p-6 md:p-8 max-w-5xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left Text */}
            <div className="text-left md:text-left flex-1">
              <h3 className="font-sans font-bold text-gray-900 text-lg md:text-xl mb-2">
                Ready to start your journey?
              </h3>
              <p className="font-sans text-gray-600 text-sm md:text-base">
                Get a free publishing consultation with our experts today.
              </p>
            </div>

            {/* Right Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-900 hover:bg-gray-800 text-white font-medium px-6 py-3  rounded-full text-sm md:text-base transition-colors whitespace-nowrap"
            >
              Schedule Call
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

