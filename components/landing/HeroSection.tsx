import { Gauge, IndianRupee, ReceiptText, Server } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  const quickHighlights = [
    { icon: IndianRupee, text: "No hourly billing" },
    { icon: ReceiptText, text: "No hidden charges" },
    { icon: Server, text: "Dedicated resources" },
    { icon: Gauge, text: "India-based low latency" },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:px-8">
      <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-100 via-white to-zinc-50 p-8 text-center shadow-lg dark:border-zinc-800 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950 sm:p-10 lg:p-12">
        <p className="mb-5 inline-flex rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300">
          AI Compute Infrastructure
        </p>
        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-zinc-100 md:text-5xl">
          Dedicated AI & Compute Infrastructure — Full Control, Predictable Cost
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-zinc-500 dark:text-zinc-400 sm:text-lg">
          Run AI workloads, host applications, and scale your infrastructure without cloud
          complexity.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:scale-[1.02] hover:bg-indigo-400"
          >
            Start Free Trial
          </Link>
          <Link
            href="/#pricing"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800 transition duration-300 hover:scale-[1.02] hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            Get Dedicated Server
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-xl border border-indigo-300 bg-indigo-50 px-5 py-3 text-sm font-semibold text-indigo-700 transition duration-300 hover:scale-[1.02] hover:bg-indigo-100 dark:border-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300 dark:hover:bg-indigo-900/40"
          >
            Book Demo
          </Link>
        </div>
        <ul className="mt-9 grid gap-3 text-sm text-zinc-600 dark:text-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
          {quickHighlights.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition duration-300 hover:scale-[1.01] hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <Icon size={16} className="text-indigo-400" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
