import type { Metadata } from "next"
import Link from "next/link"
import LegalPage, { LegalContact, type LegalSection } from "@/components/legal-page"
import { legal } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Delete your account | SecuraBOX",
  description: "Request SecuraBOX account deletion, understand the seven-day recovery window, and contact support if you cannot access the app.",
}

const sections: LegalSection[] = [
  { id: "request", title: "Request deletion in the app", content: <>
    <p>Open SecuraBOX and go to <strong>Settings → Delete account</strong>. Read the explanation, enter your account sign-in password, select the confirmation, and tap <strong>Request account deletion</strong>. Use your account password, not your vault passphrase or recovery key.</p>
    <p>Once the request is accepted, SecuraBOX signs you out and displays your recovery deadline. Save any information you need before submitting a request.</p>
  </> },
  { id: "without-app", title: "Request help without the app", content: <>
    <p>If you cannot access the app, email us from the address registered to your SecuraBOX account with the subject “SecuraBOX account deletion”. Ask us to delete your account and associated data. We will verify ownership before scheduling deletion and confirm the recovery deadline. Sending an email alone does not immediately start the seven-day countdown.</p>
    <p><a href={`mailto:${legal.email}?subject=SecuraBOX%20account%20deletion`}>Email {legal.email} to request account deletion</a></p>
    <p>Do not include passwords, verification codes, vault passphrases, recovery keys, or sensitive documents in the email.</p>
  </> },
  { id: "recover", title: "Recover within seven days", content: <>
    <p>You have <strong>seven days (168 hours)</strong> from the accepted request to change your mind. Complete sign-in with your account credentials and email verification <strong>before the displayed deadline</strong>. Successful sign-in cancels pending deletion and restores the existing account.</p>
    <p>Opening the app, entering an incorrect password, or requesting a verification code without completing sign-in does not cancel deletion. Recovery preserves your existing trial dates and subscription status; it does not start another trial.</p>
  </> },
  { id: "permanent", title: "What happens after the deadline", content: <>
    <p>If you have not completed sign-in before the deadline, recovery is no longer available. The account and its associated vault records, uploaded files, authentication records, and local subscription-access record are permanently removed by our cleanup service.</p>
    <p>If storage or the cleanup service is temporarily unavailable, removal is retried and the account remains inaccessible. Backup copies and limited provider or legally required records may remain longer as described in the <Link href="/privacy#storage">Privacy Policy</Link>. Deleted vault information cannot be restored by creating a new account.</p>
  </> },
  { id: "billing", title: "Cancel your subscription separately", content: <>
    <p><strong>Account deletion does not cancel an App Store or Google Play subscription.</strong> To stop future charges, cancel through the store where you subscribed. Apple purchases can be managed at <a href="https://apps.apple.com/account/subscriptions">Apple subscription settings</a>.</p>
    <p>Refund requests are handled through the relevant store’s process and applicable consumer law. See the <Link href="/terms#cancel">subscription terms</Link>.</p>
  </> },
  { id: "contact", title: "Questions or problems", content: <LegalContact /> },
]

export default function DeleteAccount() {
  return <LegalPage kind="deletion" title="Delete your account" intro="You’re in control of your account. Request deletion, recover within seven days, or let the account be permanently removed after the deadline." sections={sections} />
}
