import { Check, ShieldCheck, Sparkles } from "lucide-react"

const freeFeatures = [
  "Save and organize social media credentials",
  "Keep Social Media access after your trial",
  "No subscription needed for Social Media",
]

const premiumFeatures = [
  "Everything in Social Media",
  "Private documents and certificates",
  "Email account credentials and private notes",
  "Credit card details and online banking credentials",
  "Restore purchases from your SecuraBOX account",
]

export default function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#E6F4F1] px-4 py-2 text-sm font-medium text-[#0F766E]">
          <Sparkles aria-hidden="true" className="h-4 w-4" />
          Simple pricing
        </div>
        <h2 id="pricing-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          A little more peace of mind.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-[#536F6A] sm:text-lg">
          Social Media is always free. Explore the other collections with a seven-day trial, then keep access with Premium Security.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        <article className="flex flex-col rounded-[2rem] border border-[#DCEAE6] bg-white p-7 sm:p-10">
          <span className="mb-6 w-fit rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Free forever
          </span>
          <h3 className="text-2xl font-semibold">Social Media</h3>
          <p className="mt-3 leading-relaxed text-[#536F6A]">A home for the accounts that keep you connected.</p>
          <p className="my-8"><span className="text-5xl font-semibold tracking-tight">$0</span><span className="ml-2 text-[#536F6A]">/ forever</span></p>
          <ul className="space-y-4 border-t border-[#E7EFEC] pt-7">
            {freeFeatures.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-6">
                <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#0F766E]" />
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-8 text-sm leading-6 text-[#536F6A]">Your free collection stays available whether or not you subscribe.</p>
        </article>

        <article className="relative flex flex-col overflow-hidden rounded-[2rem] bg-[#103A34] p-7 text-white shadow-xl shadow-[#103A34]/10 sm:p-10">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#9DDED5]">
            <ShieldCheck aria-hidden="true" className="h-4 w-4" />
            One monthly plan
          </span>
          <h3 className="text-2xl font-semibold">Premium Security</h3>
          <p className="mt-3 leading-relaxed text-[#D0E1DE]">Keep your important files and everyday details together.</p>
          <p className="my-8"><span className="text-5xl font-semibold tracking-tight">$5</span><span className="ml-2 text-[#D0E1DE]">USD / month</span></p>
          <ul className="space-y-4 border-t border-white/15 pt-7">
            {premiumFeatures.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-6">
                <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#9DDED5]" />
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-8 text-sm leading-6 text-[#D0E1DE]">Subscribe in the app. Your store shows the final price in your local currency.</p>
        </article>
      </div>

      <div className="mx-auto mt-6 max-w-5xl rounded-2xl border border-[#DCEAE6] bg-[#E6F4F1]/60 p-6 sm:p-8">
        <h3 className="font-semibold">Seven days to explore. No card required.</h3>
        <p className="mt-2 text-sm leading-7 text-[#536F6A]">
          Your trial starts when you first verify your account and never charges you automatically.
          Subscribing starts monthly billing immediately, including during the trial.
          If your trial ends without a subscription, paid collections lock and your data stays saved.
          Subscribe or restore an active subscription to regain access.
        </p>
      </div>
    </section>
  )
}
