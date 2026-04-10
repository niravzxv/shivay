import { pricingPlans } from "@/lib/content";
import { Check } from "lucide-react";

export function PricingSection() {
  const basic = pricingPlans.find((plan) => plan.name === "Basic");
  const starter = pricingPlans.find((plan) => plan.name === "Starter");
  const pro = pricingPlans.find((plan) => plan.name === "Pro");
  const advanced = pricingPlans.find((plan) => plan.name === "Advanced");
  const enterprise = pricingPlans.find((plan) => plan.name === "Enterprise");

  if (!basic || !starter || !pro || !advanced || !enterprise) {
    return null;
  }

  const trustSignals = [
    "50% cheaper than AWS",
    "Dedicated GPU (no sharing)",
    "Ready in minutes",
    "India-based low latency",
  ];

  const sideCardClass =
    "rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 shadow-lg transition duration-300 hover:scale-[1.01] hover:shadow-xl";

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Pricing Built for AI Teams</h2>
        <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-300">
          Premium GPU infrastructure pricing with dedicated performance and predictable billing.
        </p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">All prices are billed per month.</p>
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-3">
        <article className={`order-2 text-left text-zinc-100 lg:order-1 ${sideCardClass}`}>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Starter</p>
          <div className="mt-5 space-y-5">
            {[basic, starter].map((plan) => (
              <div key={plan.name} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-base font-semibold">{plan.name}</h3>
                <p className="mt-2 text-2xl font-bold">{plan.price.replace("/month", "")}</p>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-zinc-400">
                  {plan.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <Check size={16} className="mt-1 shrink-0 text-emerald-400" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-zinc-500 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition duration-300 hover:scale-[1.01] hover:border-zinc-300 hover:bg-white/10"
          >
            Get Access
          </a>
        </article>

        <article className="order-1 scale-100 text-left lg:order-2 lg:scale-105">
          <div className="rounded-2xl border border-indigo-400/50 bg-gradient-to-b from-zinc-900 via-zinc-900 to-zinc-950 p-7 text-zinc-100 shadow-lg shadow-indigo-500/20 transition duration-300 hover:scale-[1.01] hover:shadow-indigo-500/30">
            <span className="inline-flex rounded-full border border-indigo-300/40 bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-200">
              Most Popular
            </span>
            <h3 className="mt-4 text-xl font-semibold">{pro.name}</h3>
            <p className="mt-3 text-4xl font-bold tracking-tight">{pro.price.replace("/month", "")}</p>
            <p className="mt-1 text-sm text-zinc-400">per month</p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-zinc-300">
              {pro.specs.map((spec) => (
                <li key={spec} className="flex items-start gap-2">
                  <Check size={16} className="mt-1 shrink-0 text-emerald-400" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:scale-[1.01] hover:bg-indigo-400"
            >
              Start Trial
            </a>
          </div>
        </article>

        <article className={`order-3 text-left text-zinc-100 ${sideCardClass}`}>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Enterprise</p>
          <div className="mt-5 space-y-5">
            {[advanced, enterprise].map((plan) => (
              <div key={plan.name} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-base font-semibold">{plan.name}</h3>
                <p className="mt-2 text-2xl font-bold">{plan.price.replace("/month", "")}</p>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-zinc-400">
                  {plan.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <Check size={16} className="mt-1 shrink-0 text-emerald-400" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-zinc-500 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition duration-300 hover:scale-[1.01] hover:border-zinc-300 hover:bg-white/10"
          >
            Get Access
          </a>
        </article>
      </div>

      <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
        <div className="grid gap-3 text-sm text-zinc-600 dark:text-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
          {trustSignals.map((signal) => (
            <p key={signal} className="rounded-lg bg-zinc-50 px-3 py-2 font-medium dark:bg-zinc-800/70">
              {signal}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
