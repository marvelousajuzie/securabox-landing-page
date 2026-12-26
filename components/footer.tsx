"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Github, Instagram, Linkedin, Twitter } from "lucide-react"
import Link from "next/link"
import Logo from "./logo"

export default function Footer() {
  return (
    <footer className="py-16 border-t border-[#DCEAE6]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="col-span-1 md:col-span-2"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E6F4F1] text-[#0F766E]">
              <Logo size={30} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#103A34]">SecuraBOX</span>
          </div>
          <p className="text-[#718A84] mb-6 max-w-md">
            Secure your digital life with AI-powered protection. Store passwords, credentials, and sensitive information
            with military-grade encryption.
          </p>
          <div className="flex space-x-4">
            <SocialIcon icon={<Twitter className="w-5 h-5" />} />
            <SocialIcon icon={<Instagram className="w-5 h-5" />} />
            <SocialIcon icon={<Linkedin className="w-5 h-5" />} />
            <SocialIcon icon={<Github className="w-5 h-5" />} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold mb-4">Product</h3>
          <ul className="space-y-3">
            <FooterLink href="#security" label="Features" />
            <FooterLink href="#security" label="Security" />
            <FooterLink href="#pricing" label="Pricing" />
            <FooterLink href="/coming-soon" label="Roadmap" />
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-3">
            <FooterLink href="/coming-soon" label="About" />
            <FooterLink href="/coming-soon" label="Blog" />
            <FooterLink href="/coming-soon" label="Careers" />
            <FooterLink href="mailto:zellop58@gmail.com" label="Contact" />
            <FooterLink href="/privacy" label="Privacy Policy" />
            <FooterLink href="/terms" label="Terms of Use" />
            <FooterLink href="/delete-account" label="Delete account" />
          </ul>
        </motion.div>
      </div>

      <div className="mt-16 pt-8 border-t border-[#DCEAE6] text-center text-[#718A84] text-sm">
        <p>© {new Date().getFullYear()} SecuraBox. All rights reserved.</p>
      </div>
    </footer>
  )
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <motion.a
      href="#"
      className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#718A84] hover:bg-teal-700/10 hover:text-[#0F766E] transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {icon}
    </motion.a>
  )
}

function FooterLink({ href, label }: { href: string; label: string }) {
  // If the href starts with #, it's an anchor link on the home page
  // Otherwise, it's a page link
  const isAnchorLink = href.startsWith("#")

  if (isAnchorLink) {
    return (
      <li>
        <a href={href} className="text-[#718A84] hover:text-[#0F766E] transition-colors">
          {label}
        </a>
      </li>
    )
  }

  return (
    <li>
      <Link href={href} className="text-[#718A84] hover:text-[#0F766E] transition-colors">
        {label}
      </Link>
    </li>
  )
}

