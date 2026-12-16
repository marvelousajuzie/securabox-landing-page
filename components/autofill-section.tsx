import { ArrowUpRight, KeyRound, ShieldCheck } from "lucide-react"

export default function AutofillSection() {
  return (
    <section aria-labelledby="autofill-heading" className="py-16 sm:py-24">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#103A34] px-7 py-10 text-white shadow-[0_24px_70px_-36px_rgba(16,58,52,0.55)] sm:px-12 sm:py-14 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#18B6A4]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-[#18B6A4]/10 blur-3xl"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-2 text-sm font-medium text-[#9DDED5]">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              Private by design
            </div>

            <h2
              id="autofill-heading"
              className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Your logins, ready when you need them.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D0E1DE] sm:text-lg lg:text-xl">
              Keep account details organized in your private vault, so the right login is easy to find when it’s time to sign in.
            </p>
          </div>

          <div className="mx-auto w-full max-w-md rounded-3xl border border-white/15 bg-white/[0.08] p-4 shadow-2xl backdrop-blur-sm sm:p-5">
            <div className="flex items-center justify-between border-b border-white/10 px-1 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#18B6A4]/15 text-[#65D4C6]">
                  <KeyRound aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Saved login</p>
                  <p className="mt-0.5 text-xs text-[#B9D0CC]">Private vault</p>
                </div>
              </div>
              <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-[#9DDED5]" />
            </div>

            <div className="space-y-3 px-1 pt-4">
              <div className="rounded-xl border border-white/10 bg-[#0A2925]/50 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9DDED5]">Account</p>
                <p className="mt-1 text-sm text-white">Your saved account</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0A2925]/50 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9DDED5]">Password</p>
                <p className="mt-1 text-sm tracking-[0.22em] text-white" aria-label="Password hidden">••••••••••••</p>
              </div>
            </div>
            <p className="mt-4 px-1 text-xs leading-relaxed text-[#B9D0CC]">
              Encrypted and kept with your other sensitive details.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
