"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

export default function FaqSection() {
  const faqs = [
    {
      question: "How secure is SecuraBox?",
      answer:
        "We use end-to-end encryption and advanced security algorithms to ensure that your data is stored securely. All information is encrypted both in transit and at rest, ensuring the highest level of protection.",
    },
    {
      question: "Can I use SecuraBox across multiple devices?",
      answer:
        "Yes, SecuraBox is designed to work seamlessly across all your devices. Your encrypted data is synchronized in real-time, allowing you to access your passwords and secure information from your phone, tablet, or computer.",
    },
    {
      question: "How does the AI-powered security work?",
      answer:
        "Our AI security system continuously monitors for unusual activities and potential threats. It analyzes patterns to detect unauthorized access attempts, suggests stronger passwords, and provides personalized security recommendations based on your usage patterns.",
    },
    {
      question: "Is there a free version available?",
      answer:
        "Yes. Social Media stays free forever. Other collections include a seven-day trial starting at your first account verification, with no card required and no automatic charge. Premium Security is USD 5/month, with local store pricing. Subscribing starts monthly billing immediately, even during the trial. If access expires, your paid collections lock but your saved data is not deleted.",
    },
    {
      question: "Can I unlock SecuraBOX with my face or fingerprint?",
      answer:
        "Yes, on supported devices. Set up your phone’s eligible face or fingerprint method, then enable access in SecuraBOX under Settings → Biometrics. Your phone performs verification; SecuraBOX does not capture or store biometric data. You can disable this optional feature at any time on that device.",
    },
    {
      question: "What if I cannot use biometrics or forget my vault passphrase?",
      answer:
        "You can unlock with your vault passphrase or recovery key when biometrics is unavailable. If you forget your vault passphrase, your recovery key lets you set a new one. Keep that key somewhere safe: resetting your account password alone cannot unlock your vault, and losing all unlock methods means its contents cannot be recovered.",
    },
  ]

  return (
    <section id="faqs" className="py-20">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
        <p className="text-[#718A84] max-w-2xl mx-auto">
          Everything you need to know about SecuraBox and how it can protect your digital life.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <FaqItem key={index} question={faq.question} answer={faq.answer} index={index} />
        ))}
      </div>
    </section>
  )
}

function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      className="border-b border-[#DCEAE6] py-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <button className="flex justify-between items-center w-full text-left" onClick={() => setIsOpen(!isOpen)}>
        <h3 className="text-xl font-medium">{question}</h3>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="w-5 h-5 text-[#0F766E]" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-[#718A84]">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

