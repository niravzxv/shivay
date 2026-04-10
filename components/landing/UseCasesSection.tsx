import { Bot, Cpu, ImageIcon, ServerCog, Sparkles, Video } from "lucide-react";

const useCases = [
  {
    title: "Image Generation Studio",
    description: "Run Stable Diffusion pipelines for creative agencies and marketplaces.",
    icon: ImageIcon,
  },
  {
    title: "SaaS AI Features",
    description: "Power chat, summarization, and recommendation workloads in production apps.",
    icon: Sparkles,
  },
  {
    title: "Backend APIs",
    description: "Host high-throughput APIs with dedicated CPU, RAM, and predictable latency.",
    icon: ServerCog,
  },
  {
    title: "Automation Tools",
    description: "Run schedulers, workers, and long-running job pipelines on persistent servers.",
    icon: Bot,
  },
  {
    title: "Model Training & Fine-Tuning",
    description: "Fine-tune open-source models on private data with predictable costs.",
    icon: Cpu,
  },
  {
    title: "Video & Content Inference",
    description: "Accelerate rendering, transcription, and media enrichment workflows.",
    icon: Video,
  },
];

export function UseCasesSection() {
  return (
    <section id="use-cases" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Real-World Use Cases</h2>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-300">
          Built for teams shipping AI products, creator tools, and enterprise workloads.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {useCases.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <item.icon size={18} className="text-indigo-500" />
            <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
