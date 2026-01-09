"use client"

import { motion } from "framer-motion"
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"

const quickLinks = [
  { name: "About Us", href: "#" },
  { name: "Services", href: "#" },
  { name: "Portfolio", href: "#" },
  { name: "Testimonials", href: "#" },
  { name: "Blog", href: "#" },
]

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants : any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export function Footer() {
  return (
<footer className="bg-[#0a0f1a] border-t border-[#1e293b]">
  <motion.div
    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
    variants={containerVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
  >
    {/* GRID FIXED */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
      {/* Logo and Description */}
      <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2 text-center md:text-left">
        <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
          <div className="flex items-center">
            <span className="text-primary font-semibold text-lg">FUSION</span>
            <span className="text-white font-semibold text-lg ml-1">BOOK LAB</span>
          </div>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs mx-auto md:mx-0">
          Transforming manuscripts into masterpieces. Your trusted partner in premium publishing and author success.
        </p>
        <div className="flex items-center gap-3 justify-center md:justify-start">
          {socialLinks.map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              className="w-9 h-9 rounded-full bg-[#1e293b] flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-[#2d3a4f] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <social.icon className="w-4 h-4" />
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div variants={itemVariants} className="text-center md:text-left">
        <h3 className="text-white font-serif font-semibold text-base mb-4">Quick Links</h3>
        <ul className="space-y-3">
          {quickLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Contact */}
      <motion.div variants={itemVariants} className="text-center md:text-left">
        <h3 className="text-white font-serif font-semibold text-base mb-4">Contact</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 justify-center md:justify-start">
            <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span className="text-muted-foreground text-sm">
              123 Publishing Lane,
              <br />
              New York, NY 10001
            </span>
          </li>
          <li className="flex items-center gap-3 justify-center md:justify-start">
            <Phone className="w-4 h-4 text-primary shrink-0" />
            <span className="text-muted-foreground text-sm">(555) 123-4567</span>
          </li>
          <li className="flex items-center gap-3 justify-center md:justify-start">
            <Mail className="w-4 h-4 text-primary shrink-0" />
            <span className="text-muted-foreground text-sm">hello@fusionbooklab.com</span>
          </li>
        </ul>
      </motion.div>
    </div>
  </motion.div>

  {/* Bottom Bar */}
  <div className="border-t border-[#1e293b]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-muted-foreground text-xs">© 2025 Fusionbooklab. All rights reserved.</p>
        <div className="flex items-center gap-4 sm:gap-6">
          <Link href="#" className="text-muted-foreground text-xs hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="text-muted-foreground text-xs hover:text-primary transition-colors">
            Terms of Service
          </Link>
          <Link href="#" className="text-muted-foreground text-xs hover:text-primary transition-colors">
            Cookie Policy
          </Link>
        </div>
      </div>
    </div>
  </div>
</footer>

  )
}