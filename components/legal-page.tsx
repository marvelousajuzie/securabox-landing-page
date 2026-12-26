import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react"
import Logo from "@/components/logo"
import { legal, legalDetailsComplete } from "@/lib/legal"

export type LegalSection = { id: string; title: string; content: ReactNode }

export function LegalContact() {
  return legalDetailsComplete ? (
    <p>
      {legal.operator ? `SecuraBOX is operated by ${legal.operator}. ` : "Contact the SecuraBOX team. "}For privacy questions, support, or account-deletion
      requests, email <a href={`mailto:${legal.email}`}>{legal.email}</a>. Contact us from your
      registered email where possible. We may ask for information needed to verify account ownership.
      Do not send your password, vault passphrase, recovery key, or payment-card security code.
    </p>
  ) : (
    <p>The public contact email is awaiting confirmation. This document remains a draft until that detail is added.</p>
  )
}

export default function LegalPage({ title, intro, kind, sections }: {
  title: string
  intro: string
  kind: "privacy" | "terms" | "deletion"
  sections: LegalSection[]
}) {
  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#103A34]">
      <a href="#legal-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:p-4">Skip to content</a>
      <header className="border-b border-[#DCEAE6] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link href="/" aria-label="SecuraBOX home" className="flex items-center gap-3 font-bold text-xl">
            <Logo size={36} /><span>SecuraBOX</span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#0F766E] hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> Back to home
          </Link>
        </div>
      </header>
      <main id="legal-content" className="mx-auto max-w-6xl px-6 pb-16 pt-12 md:pt-20">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E6F4F1] px-4 py-2 text-sm font-medium text-[#0F766E]">
            <ShieldCheck size={17} aria-hidden="true" /> Your trust matters
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-[#536F6A]">{intro}</p>
          <p className="mt-5 text-sm text-[#536F6A]">Last updated: {legal.updated}</p>
        </div>
        {!legalDetailsComplete && (
          <aside className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
            <strong>Draft — contact details pending.</strong> A public contact email must be added before this document is used as the published policy.
          </aside>
        )}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
          <nav aria-label="On this page" className="rounded-2xl border border-[#DCEAE6] bg-white p-6 lg:sticky lg:top-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#536F6A]">On this page</p>
            <ol className="space-y-3 text-sm leading-6">
              {sections.map((section, index) => (
                <li key={section.id}><a href={`#${section.id}`} className="block hover:text-[#0F766E] hover:underline">{index + 1}. {section.title}</a></li>
              ))}
            </ol>
          </nav>
          <article className="min-w-0 rounded-3xl border border-[#DCEAE6] bg-white px-6 py-8 sm:px-10 sm:py-10">
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="scroll-mt-8 border-b border-[#DCEAE6] py-8 first:pt-0 last:border-0 last:pb-0">
                <h2 className="mb-4 text-xl font-semibold tracking-tight sm:text-2xl">{index + 1}. {section.title}</h2>
                <div className="space-y-4 break-words text-base leading-8 text-[#536F6A] [&_a]:text-[#0F766E] [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-[#103A34] [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-5">
                  {section.content}
                </div>
              </section>
            ))}
          </article>
        </div>
      </main>
      <footer className="border-t border-[#DCEAE6] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-[#536F6A]">
          <p>© {new Date().getFullYear()} SecuraBOX</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-6">
            <Link href="/privacy" aria-current={kind === "privacy" ? "page" : undefined} className="inline-flex items-center gap-1 hover:text-[#0F766E] hover:underline">Privacy Policy <ArrowUpRight size={14} aria-hidden="true" /></Link>
            <Link href="/terms" aria-current={kind === "terms" ? "page" : undefined} className="inline-flex items-center gap-1 hover:text-[#0F766E] hover:underline">Terms of Use <ArrowUpRight size={14} aria-hidden="true" /></Link>
            <Link href="/delete-account" aria-current={kind === "deletion" ? "page" : undefined} className="hover:text-[#0F766E] hover:underline">Delete account</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
