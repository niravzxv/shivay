import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";

const faqs = [
  {
    q: "How quickly can I get access?",
    a: "Most trial and starter environments are provisioned in minutes after confirmation.",
  },
  {
    q: "Are GPUs shared?",
    a: "No. Plans are designed for dedicated GPU access.",
  },
  {
    q: "What AI tools are available?",
    a: "Common stacks like CUDA, PyTorch, and Stable Diffusion can be pre-configured.",
  },
  {
    q: "How does billing work?",
    a: "Pricing is monthly for standard plans, with custom billing options for enterprise.",
  },
];

export const metadata: Metadata = {
  title: "Q&A",
  description:
    "Common questions about dedicated AI and compute infrastructure, billing, provisioning speed, and platform capabilities.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">Support</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Q&A</h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Frequently asked questions from teams evaluating Shivay Infotech compute.
          </p>

          <div className="mt-8 space-y-4">
            {faqs.map((item) => (
              <article
                key={item.q}
                className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-700 dark:bg-zinc-800/60"
              >
                <h2 className="text-base font-semibold sm:text-lg">{item.q}</h2>
                <p className="mt-2 text-sm leading-7 text-zinc-700 dark:text-zinc-300 sm:text-base">
                  {item.a}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
