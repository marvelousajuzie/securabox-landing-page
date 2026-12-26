import type { Metadata } from "next"
import Link from "next/link"
import LegalPage, { LegalContact, type LegalSection } from "@/components/legal-page"
import { legalDetailsComplete } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Privacy Policy | SecuraBOX",
  description: "How SecuraBOX handles account information, vault data, biometrics, and subscription information, and how to exercise your privacy rights.",
  robots: legalDetailsComplete ? { index: true, follow: true } : { index: false, follow: true },
}

const sections: LegalSection[] = [
  { id: "scope", title: "Who we are and what this covers", content: <>
    <p>This policy describes how SecuraBOX handles personal information when you use our website, mobile app, personal vault, subscription features, and support. It covers information you provide and information needed to operate the service.</p>
    <LegalContact />
  </> },
  { id: "information", title: "Information we handle", content: <ul>
    <li><strong>Account information:</strong> your email address, account identifier, password authentication records, verification and recovery requests, and account creation and sign-in information.</li>
    <li><strong>Vault information:</strong> the account details, passwords, notes, card and banking details, certificates, and files you choose to store. The current encrypted-vault system stores encrypted records and attachments, together with operational metadata such as collection type, record identifiers, revisions, file sizes, and timestamps. Older records may require migration to this system.</li>
    <li><strong>Subscription information:</strong> an app-specific customer identifier, product and transaction identifiers, purchase and expiry dates, store, subscription status, and trial eligibility. The app store handles payment for subscriptions; we do not receive the full payment-card details used for those purchases. Card information you voluntarily save in your vault is separate from subscription payment information.</li>
    <li><strong>Technical information:</strong> requests to our services can include IP addresses, device or browser information, timestamps, and error or security logs needed to deliver and protect the service.</li>
    <li><strong>Support information:</strong> messages and attachments you choose to send when requesting help. Please avoid including vault secrets or sensitive documents in support messages.</li>
  </ul> },
  { id: "purposes", title: "How and why we use information", content: <>
    <p>We use information to create and authenticate accounts, send verification and recovery emails, store and synchronize vault records, verify purchases, manage trial and paid access, respond to requests, investigate faults and abuse, and meet applicable legal obligations.</p>
    <p>Where data-protection law requires a legal basis, we rely on performing our agreement with you for requested services; legitimate interests in security, fraud prevention, and reliable operation, balanced against your rights; legal obligations where applicable; and consent where required for an optional use. Withdrawing consent does not undo processing that was lawful before withdrawal.</p>
  </> },
  { id: "security", title: "Vault protection and biometrics", content: <>
    <p>The current vault encrypts content on your device before synchronization. Account and subscription records, and the operational metadata described above, are processed separately from encrypted vault content. Encryption does not make every piece of service information anonymous.</p>
    <p>Optional face or fingerprint unlock uses your device’s biometric system. SecuraBOX receives an authentication result and uses protected device storage to access vault keys. We do not receive or store your face scan or fingerprint template. You can disable biometric access in the app’s settings on that device.</p>
    <p>Keep your device, account password, vault passphrase, and recovery key secure. Losing your vault passphrase and recovery key can make encrypted content unrecoverable. No storage or transmission method can guarantee absolute security.</p>
  </> },
  { id: "providers", title: "Service providers and disclosures", content: <>
    <p>Service providers process information needed for hosting, storage, email delivery, and subscription management. Our backend uses Render for hosting and Resend for account emails. RevenueCat helps verify and manage subscriptions using purchase information and an app-specific customer identifier. Apple processes App Store purchases; Google processes purchases where a Google Play version is offered. Website hosting providers also process web requests.</p>
    <p>Vault content is not needed for subscription verification. RevenueCat and the app stores receive purchase-related information for their roles. See <a href="https://www.revenuecat.com/privacy">RevenueCat’s privacy policy</a> and <a href="https://www.apple.com/legal/privacy/">Apple’s privacy information</a> for their own practices.</p>
    <p>We may disclose information when required by law, to respond to valid legal requests, or when necessary to protect users and the service. If the service changes ownership, relevant information may transfer with it, subject to applicable law and notice where required.</p>
  </> },
  { id: "storage", title: "Storage, retention, and deletion", content: <>
    <p>We retain account and vault information to provide the service while your account remains open. A trial ending, subscription expiring, or subscription being canceled does not itself delete saved vault information. Access to paid collections may be restricted.</p>
    <p>You can delete individual items using the available app controls. Request account deletion in Settings → Delete account. A confirmed request signs you out and starts a seven-day recovery period. Completing sign-in, including email verification, before the deadline cancels deletion. At the deadline, recovery is disabled and the account and its vault records and uploaded files are scheduled for permanent removal. See <Link href="/delete-account">account deletion and recovery</Link> for instructions, including how to request help without the app.</p>
    <p>Limited records may remain where needed for legal obligations, purchase disputes, fraud prevention, or security. The app stores and service providers may retain their own records under their policies. Removal from backups may take longer than removal from active systems. If a cleanup service is temporarily unavailable, access and recovery remain blocked after the deadline while removal is retried.</p>
    <p>Providers may process information in countries other than yours. Where required, international transfers must use safeguards recognized by applicable data-protection law.</p>
  </> },
  { id: "rights", title: "Your choices and privacy rights", content: <>
    <p>Depending on applicable law, you may request access to your personal information, correction, deletion, a portable copy, or restriction of processing; object to certain processing; and withdraw consent where we rely on it. Some requests are subject to legal exceptions and identity verification.</p>
    <p>You can manage device permissions in your device settings and subscriptions through the store where you purchased them. Deleting your SecuraBOX account or uninstalling the app does not automatically cancel a store subscription.</p>
    <p>You may raise a complaint with your local data-protection authority. In Nigeria, this is the <a href="https://ndpc.gov.ng/">Nigeria Data Protection Commission</a>.</p>
  </> },
  { id: "website", title: "Website and device storage", content: <>
    <p>The app uses local and protected device storage for session information, preferences, and vault-related data. Website requests are processed by the hosting service to deliver pages and maintain security. Links to third-party websites take you to services with their own privacy practices.</p>
  </> },
  { id: "children", title: "Children", content: <>
    <p>SecuraBOX is a general-purpose personal vault and is not designed for children below the age at which they can lawfully consent to the relevant processing. If you believe a child has provided personal information without required authorization, contact us so we can investigate and address it.</p>
  </> },
  { id: "changes", title: "Changes to this policy", content: <>
    <p>We may update this policy as the service or applicable requirements change. The date above identifies the latest revision. We will provide additional notice or seek consent for material changes where required. Our <Link href="/terms">Terms of Use</Link> explain the service and subscription conditions.</p>
  </> },
  { id: "contact", title: "Contact and requests", content: <LegalContact /> },
]

export default function PrivacyPolicy() {
  return <LegalPage kind="privacy" title="Privacy Policy" intro="A clear account of the information SecuraBOX handles, why it is needed, and the choices you have." sections={sections} />
}
