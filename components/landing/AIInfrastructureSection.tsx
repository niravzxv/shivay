import { Check } from "lucide-react";

const points = [
  "Run inference APIs (LLMs, Stable Diffusion)",
  "Fine-tune models on private data",
  "Deploy end-to-end AI pipelines",
  "Pre-configured AI stack (CUDA, PyTorch)",
];

export function AIInfrastructureSection() {
  return (
    <section id="ai-infrastructure" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">AI Infrastructure for Production</h2>
        <p className="mt-3 max-w-3xl text-zinc-600 dark:text-zinc-300">
          Move beyond experiments with stable compute for shipping inference APIs, training jobs,
          and automation workloads.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-2 rounded-xl bg-zinc-50 p-4 text-sm dark:bg-zinc-800/70">
              <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
