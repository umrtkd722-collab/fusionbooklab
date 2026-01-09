"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

const packages = [
  {
    id: 1,
    name: "Essential",
    subtitle: "Perfect for first-time authors",
    price: "$2,999",
    features: [
      "Professional editing",
      "Custom cover design",
      "ISBN & copyright",
      "Amazon distribution",
    ],
    buttonStyle: "gray",
    isPopular: false,
  },
  {
    id: 2,
    name: "Professional",
    subtitle: "For serious authors",
    price: "$5,999",
    features: [
      "Everything in Essential",
      "Premium marketing package",
      "Global distribution",
      "Author website",
      "PR campaign",
    ],
    buttonStyle: "orange",
    isPopular: true,
  },
  {
    id: 3,
    name: "Premium",
    subtitle: "Complete bestseller package",
    price: "$9,999",
    features: [
      "Everything in Professional",
      "Audiobook production",
      "Video book trailer",
      "Media kit & press release",
      "Dedicated account manager",
    ],
    buttonStyle: "gray",
    isPopular: false,
  },
]

export function PricingSection() {
  return (
    <section className="relative bg-[#0c1222] py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="text-[#F29E05] uppercase text-sm md:text-base font-sans font-semibold mb-4">
            INVESTMENT PLANS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-4">
            Choose Your Package
          </h2>
          <p className="font-sans text-white text-base md:text-lg max-w-2xl mx-auto">
            Premium publishing solutions tailored to your needs and budget
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-lg p-6 md:p-8 ${
                pkg.isPopular
                  ? "bg-[#0c1222] border-2 border-[#F29E05] shadow-xl"
                  : "bg-white shadow-lg"
              }`}
            >
              {/* Most Popular Tag */}
              {pkg.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#F29E05] text-white uppercase text-xs font-semibold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Package Info */}
              <div className="mb-6">
                <h3
                  className={`font-sans font-bold text-2xl md:text-3xl mb-2 ${
                    pkg.isPopular ? "text-white" : "text-gray-900"
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`font-sans text-sm md:text-base ${
                    pkg.isPopular ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {pkg.subtitle}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <p
                  className={`font-sans font-bold text-4xl md:text-5xl ${
                    pkg.isPopular ? "text-white" : "text-gray-900"
                  }`}
                >
                  {pkg.price}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        pkg.isPopular ? "text-[#F29E05]" : "text-[#F29E05]"
                      }`}
                    />
                    <span
                      className={`font-sans text-sm md:text-base ${
                        pkg.isPopular ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3  rounded-full font-sans font-medium text-sm md:text-base transition-colors ${
                  pkg.buttonStyle === "orange"
                    ? "bg-[#F29E05] hover:bg-[#d97706] text-white"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-900"
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

