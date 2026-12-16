"use client"

import { motion } from "framer-motion"
import { Menu, ShieldCheck } from "lucide-react"
import { useEffect, useState } from "react"
import NavDrawer from "./navbar-drawer"

const downloadUrl = "https://drive.google.com/file/d/10YwZ4Q7oJPExSFB1MFLBcEWEPHfTMgXl/view?usp=sharing"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <motion.nav
        className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "border-[#DCEAE6] bg-white/90 py-3 shadow-sm shadow-[#103A34]/5 backdrop-blur-xl"
            : "border-transparent bg-white/65 py-4 backdrop-blur-md md:py-5"
        }`}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#security" className="flex items-center gap-2.5" aria-label="SecuraBOX home">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E6F4F1] text-[#0F766E]">
              <ShieldCheck className="h-6 w-6" strokeWidth={2.2} />
            </span>
            <span className="text-[1.2rem] font-bold tracking-[-0.04em] text-[#103A34]">SecuraBOX</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-7">
                <NavItem label="Security" sectionId="security" onClick={scrollToSection} />
                <NavItem label="Features" sectionId="features" onClick={scrollToSection} />
                <NavItem label="Demo" sectionId="demo" onClick={scrollToSection} />
                <NavItem label="Pricing" sectionId="pricing" onClick={scrollToSection} />
                <NavItem label="FAQs" sectionId="faqs" onClick={scrollToSection} />
              </ul>
            </nav>
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#103A34] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
            >
              Get the app
            </a>
          </div>

          <button
            type="button"
            aria-label="Open navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCEAE6] bg-white text-[#0F766E] shadow-sm md:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </motion.nav>

      <NavDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={scrollToSection}
      />
    </>
  )
}

function NavItem({
  label,
  sectionId,
  onClick,
}: {
  label: string
  sectionId: string
  onClick: (id: string) => void
}) {
  return (
    <li>
      <motion.button
        type="button"
        onClick={() => onClick(sectionId)}
        className="text-sm font-medium text-[#536F6A] transition hover:text-[#0F766E]"
        whileHover={{ y: -1 }}
      >
        {label}
      </motion.button>
    </li>
  )
}
