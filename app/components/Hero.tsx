"use client"

import { motion } from "framer-motion"
import { Star, Play } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "./Header"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0c1222]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/dark-library-bookshelves-atmospheric.jpg"
          alt="Library background"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1222]/95 via-[#0c1222]/80 to-[#0c1222]/60" />
      </div>

      <Header />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-2"
            >
              <Star className="h-4 w-4 fill-[#f59e0b] text-[#f59e0b]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#f59e0b]">
                Rated #1 Publishing Platform
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-serif text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
            >
              Creating{" "}
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="font-serif italic text-[#f59e0b]"
              >
                Masterpieces
              </motion.span>
              <br />
              From Your Story
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="max-w-md text-base leading-relaxed text-gray-400 md:text-lg"
            >
              Turn your manuscript into a global bestseller with our premium end-to-end publishing service. Professional
              editing, stunning design, and worldwide distribution.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-full border-2 border-white bg-white px-8 py-3 text-sm font-semibold text-[#0c1222] transition-all hover:bg-transparent hover:text-white"
              >
                Publish Your Book
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 rounded-full border-2 border-gray-600 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-all hover:border-gray-400"
              >
                <Play className="h-4 w-4 fill-white" />
                Watch Success Stories
              </motion.button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="space-y-3 pt-8"
            >
              <p className="text-xs text-gray-500">Trusted by authors on:</p>
              <div className="flex items-center gap-6">
                {/* Amazon */}
                <motion.div whileHover={{ scale: 1.1 }} className="text-gray-400 transition-colors hover:text-white">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.493.13.12.2.052.37-.2.516-.293.17-.617.33-.97.49-.9.41-1.9.722-3.02.93-1.12.21-2.21.314-3.27.314-1.91 0-3.76-.27-5.55-.81-1.79-.54-3.37-1.28-4.74-2.22-.18-.12-.27-.25-.27-.4 0-.07.03-.14.09-.22zm22.908-3.74c-.207-.314-.572-.475-1.096-.484-1.35-.024-2.396.078-3.14.306-.188.058-.338.157-.338.314 0 .06.033.127.1.2.093.105.2.2.32.28.23.153.508.32.832.503.81.44 1.314.956 1.56 1.56.31.77.16 1.76-.46 2.97-.36.7-.82 1.33-1.38 1.88-.56.55-1.17 1-1.85 1.37-.68.36-1.35.63-2.03.8-.68.17-1.37.26-2.08.26-1.87 0-3.57-.5-5.11-1.51-.45-.29-.66-.56-.66-.81 0-.14.08-.28.24-.42.15-.14.32-.25.5-.33.18-.08.33-.12.45-.12.12 0 .27.05.45.16.8.46 1.53.78 2.2.95.67.18 1.42.27 2.25.27.82 0 1.57-.1 2.24-.29.67-.19 1.25-.45 1.74-.8.49-.34.87-.76 1.14-1.26.27-.5.4-1.03.4-1.6 0-.65-.22-1.2-.65-1.63-.43-.44-1.02-.78-1.79-1.02-.76-.24-1.6-.42-2.53-.54-.93-.12-1.88-.22-2.86-.32s-1.87-.24-2.67-.42c-.8-.18-1.5-.44-2.1-.77-.6-.33-1.08-.75-1.43-1.27-.35-.52-.53-1.13-.53-1.85 0-.68.18-1.33.53-1.95.35-.62.87-1.13 1.54-1.54.67-.41 1.45-.71 2.34-.91.89-.2 1.89-.31 2.99-.31.58 0 1.12.02 1.63.07.51.05.97.11 1.38.19.41.08.78.17 1.1.27.32.1.58.2.78.3.2.1.36.19.46.26.1.07.16.13.19.16.12.1.2.22.27.36.06.14.09.28.09.44 0 .22-.06.46-.19.73s-.31.47-.55.59c-.1.05-.21.09-.31.11-.1.02-.23.03-.38.03s-.32-.04-.51-.12c-.19-.08-.39-.18-.6-.29-.21-.11-.45-.22-.71-.32-.26-.1-.56-.19-.88-.27-.32-.08-.67-.14-1.06-.19-.39-.05-.83-.07-1.33-.07-.85 0-1.62.1-2.3.31-.68.21-1.26.48-1.73.82-.47.34-.83.75-1.08 1.22-.25.47-.37.97-.37 1.5 0 .57.15 1.05.45 1.44.3.39.73.72 1.29.98.56.26 1.23.47 2.02.63.79.16 1.66.31 2.62.43.96.12 1.96.25 3 .39 1.04.14 1.98.34 2.83.59.85.25 1.55.58 2.09.99.54.41.81.93.81 1.57 0 .15-.01.32-.04.51-.03.19-.07.38-.14.57-.06.19-.15.37-.26.54-.11.17-.24.33-.4.47-.32.28-.73.52-1.24.72-.51.2-1.08.35-1.72.46-.64.11-1.32.17-2.06.17-.82 0-1.63.12-2.34.37-.71.25-1.32.6-1.83 1.06-.51.46-.92.99-1.23 1.58-.31.59-.52 1.22-.52 1.89 0 .67.21 1.27.52 1.86.31.59.82 1.03 1.23 1.58.51.46 1.12.81 1.83 1.06.71.25 1.52.37 2.34.37.82 0 1.63-.12 2.34-.37.71-.25 1.32-.6 1.83-1.06.51-.46.92-.99 1.23-1.58.31-.59.52-1.22.52-1.89 0-.67-.21-1.27-.52-1.86-.31-.59-.82-1.03-1.23-1.58-.51-.46-1.12-.81-1.83-1.06-.71-.25-1.52-.37-2.34-.37z" />
                  </svg>
                </motion.div>
                {/* Google Play */}
                <motion.div whileHover={{ scale: 1.1 }} className="text-gray-400 transition-colors hover:text-white">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                  </svg>
                </motion.div>
                {/* Apple */}
                <motion.div whileHover={{ scale: 1.1 }} className="text-gray-400 transition-colors hover:text-white">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                </motion.div>
                {/* Instagram */}
                <motion.div whileHover={{ scale: 1.1 }} className="text-gray-400 transition-colors hover:text-white">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.849 0-3.204.013-3.583.072-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Book Mockups */}
          <div className="relative hidden h-[500px] lg:block">
            {/* Back Book */}
            <motion.div
              initial={{ x: 50, y: 20, opacity: 0, rotateY: -15 }}
              animate={{ x: 0, y: 0, opacity: 1, rotateY: -10 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute right-20 top-0 z-10"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="relative h-[280px] w-[200px] overflow-hidden rounded-lg shadow-2xl shadow-black/50"
                style={{ transform: "perspective(1000px) rotateY(-10deg)" }}
              >
                <Image src="/fantasy-book-cover-puzzle-masters-dark-magic-red-h.jpg" alt="Puzzle Masters Book" fill className="object-cover" />
              </motion.div>
            </motion.div>

            {/* Middle Book */}
            <motion.div
              initial={{ x: 30, y: 30, opacity: 0, rotateY: -10 }}
              animate={{ x: 0, y: 0, opacity: 1, rotateY: -5 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute right-40 top-16 z-20"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
                className="relative h-[300px] w-[210px] overflow-hidden rounded-lg shadow-2xl shadow-black/50"
                style={{ transform: "perspective(1000px) rotateY(-5deg)" }}
              >
                <Image src="/fantasy-book-cover-puzzle-masters-wizard-library-m.jpg" alt="Puzzle Masters Book" fill className="object-cover" />
              </motion.div>
            </motion.div>

            {/* Front Book - Main Focus */}
            <motion.div
              initial={{ x: -30, y: 40, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute bottom-0 right-0 z-30"
            >
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
                className="relative h-[380px] w-[270px] overflow-hidden rounded-lg shadow-2xl shadow-black/60"
                style={{ transform: "perspective(1000px) rotateY(5deg)" }}
              >
                <Image src="/fantasy-book-cover-puzzle-masters-three-characters.jpg" alt="Puzzle Masters Book Cover" fill className="object-cover" />
                {/* Book Spine Effect */}
                <div className="absolute left-0 top-0 h-full w-4 bg-gradient-to-r from-black/40 to-transparent" />
              </motion.div>
            </motion.div>

            {/* Glow Effects */}
            <div className="absolute bottom-20 right-20 h-64 w-64 rounded-full bg-[#f59e0b]/10 blur-3xl" />
            <div className="absolute right-40 top-20 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0c1222] to-transparent" />
    </section>
  )
}
