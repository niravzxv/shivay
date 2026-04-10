import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing use of Shivay Infotech dedicated AI and compute infrastructure, including billing, responsibilities, and service conditions.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">Legal</p>
            <Link
              href="/"
              className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Home
            </Link>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Terms & Conditions</h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            These Terms and Conditions define the rules, responsibilities, and usage boundaries for
            Shivay Infotech GPU infrastructure services.
          </p>

          <div className="mt-8 space-y-7 text-base leading-8 text-zinc-700 dark:text-zinc-300">
            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">1. Service Scope</h2>
              <p className="mt-2">
                Shivay Infotech provides GPU server hosting, setup support, and infrastructure
                operations for AI and compute workloads. Plan-specific configurations, availability,
                and support windows may vary by subscription tier.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">2. Account Responsibilities</h2>
              <p className="mt-2">
                Customers are responsible for account security, workload behavior, credentials, and
                access permissions. You must ensure that your usage complies with applicable laws,
                third-party license terms, and platform acceptable-use standards.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">3. Billing and Payments</h2>
              <p className="mt-2">
                Standard plans are billed monthly unless explicitly stated otherwise in writing.
                Enterprise contracts may include custom billing terms, onboarding fees, or usage
                commitments. Non-payment may result in service suspension.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">4. Fair Use and Restrictions</h2>
              <p className="mt-2">
                You may not use the service for unlawful activities, unauthorized penetration
                testing, abusive traffic generation, or prohibited content hosting. Shivay Infotech
                reserves the right to restrict or terminate abusive workloads.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">5. Support and Uptime</h2>
              <p className="mt-2">
                Support is provided on a best-effort basis unless covered by enterprise SLAs.
                Maintenance windows, upstream network conditions, or dependency outages may
                temporarily affect service availability.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">6. Data and Liability</h2>
              <p className="mt-2">
                Customers are responsible for backup strategy and retention of critical data.
                Shivay Infotech is not liable for indirect losses, including business interruption,
                unless required by applicable law or contract.
              </p>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
