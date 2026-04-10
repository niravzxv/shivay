import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Check } from "lucide-react";
import Link from "next/link";

const points = [
  "This is not GPU rental only; each deployment is a full dedicated system.",
  "Includes GPU + CPU + RAM + storage with root/admin-level control.",
  "Run multiple apps, APIs, and long-running workers on one server.",
  "Predictable monthly pricing with no hourly billing or hidden charges.",
];

export const metadata: Metadata = {
  title: "Dedicated Compute Servers",
  description:
    "Dedicated full-system hosting with GPU, CPU, RAM, and storage for AI workloads, APIs, and long-running production services.",
  alternates: {
    canonical: "/dedicated-servers",
  },
};

export default function DedicatedServersPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">Platform</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Dedicated Servers for AI and Compute
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Shivay Infotech provides dedicated compute infrastructure - not just GPU access. Every
            deployment includes full system resources so teams can host production services with
            stability and control.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2 rounded-xl bg-zinc-50 p-4 text-sm dark:bg-zinc-800/70">
                <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-indigo-400"
            >
              Get Dedicated Server
            </Link>
            <Link
              href="/#pricing"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-700 transition duration-300 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              View Pricing
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
