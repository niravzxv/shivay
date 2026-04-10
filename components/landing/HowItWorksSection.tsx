import { workflowSteps } from "@/lib/content";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">How It Works</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {workflowSteps.map((step, index) => (
          <article
            key={step.title}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
              Step {index + 1}
            </p>
            <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
