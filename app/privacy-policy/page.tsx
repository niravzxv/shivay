import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Understand how Shivay Infotech collects, uses, secures, and manages information for dedicated AI and compute infrastructure services.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            This Privacy Policy explains what information we collect, how we use it, and how we
            protect data when you use Shivay Infotech services.
          </p>

          <div className="mt-8 space-y-7 text-base leading-8 text-zinc-700 dark:text-zinc-300">
            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">1. Information We Collect</h2>
              <p className="mt-2">
                We collect business contact details (name, email, phone), account identifiers, and
                operational metadata required for server provisioning, support, and billing.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">2. How We Use Information</h2>
              <p className="mt-2">
                Data is used to onboard customers, maintain infrastructure reliability, provide
                support, process billing, and improve service quality. We only process information
                for legitimate service-related purposes.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">3. Data Sharing</h2>
              <p className="mt-2">
                We do not sell personal information. Data may be shared with essential service
                providers (such as billing or infrastructure partners) only when necessary to
                deliver the service.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">4. Security and Retention</h2>
              <p className="mt-2">
                We apply access controls and operational safeguards to protect service data. We
                retain business records only as long as required for service delivery, compliance,
                and dispute resolution.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">5. Your Rights and Contact</h2>
              <p className="mt-2">
                You may request correction or deletion of personal information subject to legal or
                contractual limitations. For privacy requests, contact{" "}
                <a
                  className="font-medium text-indigo-600 underline dark:text-indigo-300"
                  href="mailto:nirav@shivayinfotech.org"
                >
                  nirav@shivayinfotech.org
                </a>
                .
              </p>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
