import type { Metadata } from "next"
import Link from "next/link"
import LegalPage, { LegalContact, type LegalSection } from "@/components/legal-page"
import { legalDetailsComplete } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Terms of Use | SecuraBOX",
  description: "SecuraBOX service terms, including the seven-day app trial, monthly subscriptions, cancellation, account responsibilities, and support.",
  robots: legalDetailsComplete ? { index: true, follow: true } : { index: false, follow: true },
}

const sections: LegalSection[] = [
  { id: "agreement", title: "Using SecuraBOX", content: <>
    <p>These terms govern your use of the SecuraBOX website, app, and related services. By using the service, you agree to these terms. If you do not agree, do not use the service. You must have the legal capacity or authorization needed to enter this agreement.</p>
    <LegalContact />
  </> },
  { id: "service", title: "Your personal vault", content: <>
    <p>SecuraBOX helps you organize and store personal account details, documents, certificates, notes, and other supported records. Features vary by platform and release. Features labeled “Coming soon” are not included as currently available benefits.</p>
    <p>You retain ownership of your content. You give us permission to store, transmit, and process it as needed to provide the service, subject to our <Link href="/privacy">Privacy Policy</Link>. Only store information you are authorized to hold. SecuraBOX is not a bank or payment service and does not operate the third-party accounts whose details you save.</p>
  </> },
  { id: "account", title: "Account and security responsibilities", content: <>
    <p>Provide an email address you control and keep your account information accurate. Protect your password, device, vault passphrase, and recovery key. Tell us if you believe your account has been accessed without authorization.</p>
    <p>Biometric unlock is optional, depends on your device, and does not replace the need to protect your recovery information. We may be unable to recover encrypted vault content if you lose the necessary passphrase and recovery key. Keep independent copies of important original documents.</p>
  </> },
  { id: "trial", title: "Free access and the seven-day trial", content: <>
    <p>The app is free to download. The Social Media collection does not require a subscription. An eligible account receives one seven-day trial of available premium collections, beginning when the account is first verified.</p>
    <p><strong>The app trial does not automatically become a paid subscription.</strong> You must explicitly confirm a purchase through the app store to subscribe. If you purchase before the app trial ends, paid billing begins when the store confirms the purchase; unused app-trial time does not postpone that charge.</p>
    <p>When trial or paid access ends, premium collections may be locked. This does not by itself delete saved information. Social Media remains available without a subscription.</p>
  </> },
  { id: "subscription", title: "Monthly subscription and price", content: <>
    <p>Premium Security Monthly provides access to the available premium collections for a monthly subscription. The current US App Store price is US$4.99 per month. Your store shows the applicable local currency, price, and any taxes before you confirm. The store’s purchase screen determines the amount you authorize.</p>
    <p>A paid subscription renews automatically each month unless canceled through the store. Payment is charged to your store account. For Apple subscriptions, cancel at least 24 hours before the current period ends to avoid the next renewal; the store may charge for renewal within the final 24 hours of that period.</p>
    <p>Prices may change. Any required notice or consent for a change is handled in accordance with the store’s rules and applicable law. Access depends on a valid purchase and verification; pending or failed payments do not establish paid access.</p>
  </> },
  { id: "cancel", title: "Cancellation, restoration, and refunds", content: <>
    <p>Manage or cancel an Apple subscription in your Apple account’s subscription settings, or at <a href="https://apps.apple.com/account/subscriptions">Manage Apple subscriptions</a>. For purchases through Google Play, use that store’s subscription settings. Cancellation normally stops future renewals while access continues until the end of the paid period, unless a refund or revocation changes that entitlement.</p>
    <p>Uninstalling the app, deleting vault items, or requesting account deletion does not cancel a store subscription. Use Restore purchases in the app when needed, while signed in to the appropriate store account and the SecuraBOX account associated with the purchase.</p>
    <p>Refunds for store purchases are handled under the relevant store’s process and applicable consumer law. Apple purchasers can use <a href="https://reportaproblem.apple.com/">Apple’s refund request service</a>. Nothing here limits refund rights that cannot legally be excluded.</p>
  </> },
  { id: "acceptable-use", title: "Acceptable use", content: <>
    <p>Use SecuraBOX lawfully and respect other people’s privacy and rights. Do not store stolen credentials or unlawful content, access another person’s account without authorization, introduce malicious software, interfere with the service, or use it to facilitate fraud or abuse.</p>
    <p>We may restrict access where reasonably necessary to address misuse, protect the service or users, or comply with law. Where appropriate and legally permitted, we will explain the restriction and how to contact us about it.</p>
  </> },
  { id: "availability", title: "Availability and changes", content: <>
    <p>We work to maintain the service, but access may be interrupted by maintenance, network issues, provider outages, or security incidents. Store purchases, synchronization, and account verification require working connections to the relevant services.</p>
    <p>We may improve or change features. Where a change materially affects a paid service, we will provide notice and any remedies required by applicable law. Do not rely on a future feature announcement as a promise of current functionality.</p>
  </> },
  { id: "ownership", title: "App ownership and third-party services", content: <>
    <p>SecuraBOX’s software, branding, and website content remain the property of their respective owners. You may use the app for its intended purpose in accordance with these terms and applicable store rules. Open-source components remain subject to their respective licenses.</p>
    <p>The App Store, Google Play where available, and linked third-party services have their own terms. For an Apple-distributed app, Apple’s applicable license terms also govern the app license. These service terms do not replace mandatory store conditions.</p>
  </> },
  { id: "closure", title: "Ending use and deleting your account", content: <>
    <p>You can stop using SecuraBOX at any time. To request deletion, open Settings → Delete account, confirm with your account password, and submit the request. You will be signed out. Complete sign-in, including email verification, before the seven-day deadline to cancel deletion and restore your account. Signing in does not restart a free trial or change your store subscription.</p>
    <p>After the deadline, the account cannot be recovered and its account data, vault records, and uploaded files are scheduled for permanent removal. Save information you need before requesting deletion. See <Link href="/delete-account">account deletion instructions</Link> for help without the app and the <Link href="/privacy#storage">Privacy Policy</Link> for retention exceptions.</p>
    <p>If you have an active paid subscription, cancel it separately through the store to stop future charges.</p>
  </> },
  { id: "responsibility", title: "Responsibility and your legal rights", content: <>
    <p>No service can guarantee uninterrupted access or absolute security. To the extent permitted by law, we do not make guarantees beyond those expressly stated in these terms. This does not exclude obligations or liability that the law does not allow us to exclude.</p>
    <p>Your mandatory consumer and privacy rights remain in force. If there is a dispute, contact us first so we can try to resolve it. Nothing in these terms prevents you from contacting a regulator or pursuing remedies available under applicable law.</p>
  </> },
  { id: "updates", title: "Updates and contact", content: <>
    <p>We may revise these terms as the service changes. The date at the top identifies the latest revision. We will give notice of material changes and obtain agreement where required by law.</p>
    <LegalContact />
  </> },
]

export default function TermsOfUse() {
  return <LegalPage kind="terms" title="Terms of Use" intro="What to expect when you use SecuraBOX, from protecting your vault to managing a Premium subscription." sections={sections} />
}
