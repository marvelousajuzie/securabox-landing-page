"use client"

import { motion } from "framer-motion"
import Logo from "./logo"
import { ArrowRight, Check, CreditCard, FileText, Fingerprint, KeyRound, LockKeyhole, ShieldCheck } from "lucide-react"
import MarqueeSection from "./marquee-section"

const downloadUrl = "https://drive.google.com/file/d/10YwZ4Q7oJPExSFB1MFLBcEWEPHfTMgXl/view?usp=sharing"

export default function HeroSection() {
  return (
    <>
      <section
        id="security"
        className="relative isolate mx-auto grid min-h-[720px] max-w-7xl items-center gap-14 overflow-hidden px-4 pb-16 pt-32 sm:px-6 md:min-h-[760px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-8 lg:pt-28"
      >
        <div className="pointer-events-none absolute -left-40 top-28 -z-10 h-[420px] w-[420px] rounded-full bg-[#D8F0E9]/70 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-[520px] w-[520px] rounded-full bg-[#E6F4F1] blur-3xl" />

        <motion.div
          className="relative z-10 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#B6DCD5] bg-white/80 px-4 py-2 text-sm font-semibold text-[#0F766E] shadow-sm shadow-[#103A34]/5">
            <ShieldCheck className="h-4 w-4" />
            <span>Your personal security vault</span>
          </div>

          <h1 className="max-w-[720px] text-[3.25rem] font-semibold leading-[1.04] tracking-[-0.055em] text-[#103A34] sm:text-6xl lg:text-[4.5rem]">
            Your digital life,
            <span className="mt-2 block text-[#0F766E]">kept private.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#536F6A] sm:text-xl">
            One calm, secure place for the accounts, files, cards, and notes you want to protect.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <motion.a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#103A34] px-7 text-base font-semibold text-white shadow-lg shadow-[#103A34]/15 transition hover:bg-[#0F766E]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Get SecuraBOX
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
            <a
              href="#features"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-[#B6DCD5] bg-white/75 px-7 text-base font-semibold text-[#103A34] transition hover:border-[#0F766E] hover:bg-white"
            >
              Explore the vault
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#536F6A]">
            {[
              "Private by design",
              "Organized in one place",
              "Ready when you are",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DCEEEA] text-[#0F766E]">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[550px] lg:ml-auto"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-[#D8F0E9] via-white to-[#E8F1ED] blur-xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-[#DCEAE6] bg-white p-5 shadow-[0_28px_90px_-38px_rgba(16,58,52,0.30)] sm:p-7">
            <div className="flex items-center justify-between border-b border-[#E7EFEC] pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6F4F1] text-[#0F766E]">
                  <Logo size={32} />
                </div>
                <div>
                  <p className="font-bold tracking-tight text-[#103A34]">SecuraBOX</p>
                  <p className="mt-0.5 text-xs font-medium tracking-[0.14em] text-[#718A84]">PERSONAL VAULT</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F4F1] px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                <LockKeyhole className="h-3.5 w-3.5" />
                Private
              </div>
            </div>

            <div className="mt-6 rounded-[1.5rem] bg-[#103A34] p-5 text-white sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9ADBD2]">Your private vault</p>
                  <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Everything, in its place.</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#9ADBD2]">
                  <Fingerprint className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-white/75">Vault protection</span>
                  <span className="font-semibold text-[#9ADBD2]">Active</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[92%] rounded-full bg-[#18B6A2]" />
                </div>
                <div className="mt-2 flex justify-between text-xs text-white/55">
                  <span>Security status</span>
                  <span>92 / 100</span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { icon: KeyRound, label: "Logins" },
                { icon: FileText, label: "Documents" },
                { icon: CreditCard, label: "Cards" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-2xl border border-[#E1ECE9] bg-[#F8FBFA] p-3 sm:p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#0F766E]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-[#355B55] sm:text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-[#DCEAE6] bg-white px-4 py-3 shadow-xl shadow-[#103A34]/10 sm:flex lg:-left-10"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#0F766E]">
              <LockKeyhole className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-xs font-semibold text-[#103A34]">Private vault</span>
              <span className="mt-0.5 block text-[11px] text-[#718A84]">Your details stay yours</span>
            </span>
          </motion.div>
        </motion.div>
      </section>
      <MarqueeSection />
    </>
  )
}
