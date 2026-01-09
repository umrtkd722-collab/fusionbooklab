"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import { Menu as MenuIcon, X as XIcon } from "lucide-react"

export function Header() {
  const [open, setOpen] = useState(false)
  const navItems = ["Services", "Portfolio", "Process", "Authors"]

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 mx-auto max-w-7xl px-6 py-4 lg:px-12"
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 5L5 15V25L20 35L35 25V15L20 5Z" stroke="#f59e0b" strokeWidth="2" fill="none" />
              <path d="M10 18L20 25L30 18" stroke="#f59e0b" strokeWidth="2" fill="none" />
              <path d="M20 25V35" stroke="#f59e0b" strokeWidth="2" />
            </svg>
          </div>
          <span className="font-serif text-xl font-bold tracking-wide text-[#f59e0b]">FUSION BOOK LAB</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.div
              key={item}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
            >
              <Link
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Actions: CTA (desktop) + Hamburger (mobile) */}
        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Link
              href="#publish"
              className="rounded-full bg-[#f59e0b] px-6 py-2.5 text-sm font-semibold text-[#0c1222] transition-all hover:bg-[#d97706] hover:shadow-lg hover:shadow-[#f59e0b]/20"
            >
              Start Publishing
            </Link>
          </div>

          <button
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="md:hidden rounded-md p-2 text-gray-200 hover:bg-white/5"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
          className="md:hidden mt-3"
        >
          <div className="rounded-lg bg-[#0c1222]/95 p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div />
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-md p-2 text-gray-200 hover:bg-white/5">
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-gray-300 hover:text-white"
                >
                  {item}
                </Link>
              ))}

              <Link
                href="#publish"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#f59e0b] px-6 py-2.5 text-sm font-semibold text-[#0c1222]"
              >
                Start Publishing
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
