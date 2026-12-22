import { Fingerprint, ScanFace, ShieldCheck } from "lucide-react"

export default function BiometricsSection() {
  return (
    <section id="biometrics" aria-labelledby="biometrics-heading" className="scroll-mt-24 py-16 sm:py-24">
      <div className="overflow-hidden rounded-[2rem] border border-[#DCEAE6] bg-white lg:grid lg:grid-cols-2">
        <div className="p-7 sm:p-10 lg:p-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#E6F4F1] px-4 py-2 text-sm font-medium text-[#0F766E]">
            <Fingerprint aria-hidden="true" className="h-4 w-4" />
            Biometric access
          </div>
          <h2 id="biometrics-heading" className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Your vault.<br />A familiar way in.
          </h2>
          <p className="mt-6 text-base leading-8 text-[#536F6A] sm:text-lg">
            Unlock with a glance or a touch. Enable your phone’s supported face recognition or fingerprint method for convenient access to SecuraBOX.
          </p>
          <ol className="mt-8 space-y-5">
            {[
              "Set up face or fingerprint recognition in your phone’s settings.",
              "Unlock SecuraBOX and open Settings → Biometrics.",
              "Enable biometric access and confirm with your phone’s secure prompt.",
            ].map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-sm leading-6 text-[#536F6A]">
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E6F4F1] text-xs font-bold text-[#0F766E]">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm leading-6 text-[#536F6A]">
            Biometric access is optional and enabled per device. Available methods depend on your phone’s hardware and security support. Your vault passphrase or recovery key remains available to unlock your vault.
          </p>
        </div>

        <div className="relative flex flex-col justify-center gap-5 overflow-hidden bg-[#103A34] p-7 text-white sm:p-10 lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#18B6A4]/15 blur-3xl" />
          <div className="relative rounded-3xl border border-white/15 bg-white/[0.07] p-6 sm:p-8">
            <ScanFace aria-hidden="true" strokeWidth={1.4} className="mb-6 h-16 w-16 text-[#9DDED5]" />
            <h3 className="text-xl font-semibold">Face recognition</h3>
            <p className="mt-3 text-sm leading-7 text-[#D0E1DE]">Use Face ID or an eligible face authenticator on a supported phone. Your device handles verification through its secure system prompt.</p>
          </div>
          <div className="relative rounded-3xl border border-white/15 bg-white/[0.07] p-6 sm:p-8">
            <Fingerprint aria-hidden="true" strokeWidth={1.4} className="mb-6 h-16 w-16 text-[#9DDED5]" />
            <h3 className="text-xl font-semibold">Fingerprint access</h3>
            <p className="mt-3 text-sm leading-7 text-[#D0E1DE]">Use Touch ID or a supported fingerprint sensor to unlock with a touch, using the fingerprint you enrolled on your phone.</p>
          </div>
          <div className="relative flex items-start gap-3 px-1 text-sm leading-6 text-[#D0E1DE]">
            <ShieldCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#9DDED5]" />
            <p>Your phone verifies it’s you. SecuraBOX never captures or stores your face or fingerprint data.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
