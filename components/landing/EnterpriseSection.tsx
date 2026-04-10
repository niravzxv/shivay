import { Check } from "lucide-react";

const enterprisePoints = [
  "Multi-GPU setups for high-throughput training",
  "Custom configurations by workload profile",
  "Role-based team access and controls",
  "Priority support and guided onboarding",
];

export function EnterpriseSection() {
  return (
    <section id="enterprise" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-8 shadow-sm dark:border-indigo-900/60 dark:bg-indigo-950/20 sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Enterprise Infrastructure</h2>
        <p className="mt-3 max-w-3xl text-zinc-700 dark:text-zinc-300">
          Built for teams running production AI and compute platforms at scale.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {enterprisePoints.map((point) => (
            <li key={point} className="flex items-start gap-2 rounded-xl bg-white p-4 text-sm dark:bg-zinc-900">
              <Check size={16} className="mt-0.5 shrink-0 text-indigo-500" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
