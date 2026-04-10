export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Contact Us</h2>
        <p className="mt-3 text-zinc-600 dark:text-zinc-300">
          Reach us directly for trial activation and infrastructure guidance.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href="mailto:nirav@shivayinfotech.org?subject=Free%20Trial%20Request"
            className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Get Free Trial
          </a>
          <a
            href="tel:+916354010189"
            className="rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            +91 6354010189
          </a>
          <a
            href="mailto:nirav@shivayinfotech.org"
            className="rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            nirav@shivayinfotech.org
          </a>
        </div>
      </div>
    </section>
  );
}
