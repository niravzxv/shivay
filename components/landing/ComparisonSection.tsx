export function ComparisonSection() {
  const rows = [
    { label: "Billing model", shivay: "Fixed monthly pricing", aws: "Hourly usage billing" },
    { label: "Infrastructure type", shivay: "Dedicated resources", aws: "Shared cloud pools" },
    { label: "Setup complexity", shivay: "Simple onboarding", aws: "Complex setup flow" },
    { label: "Cost visibility", shivay: "No hidden charges", aws: "Unpredictable billing" },
  ];

  return (
    <section id="comparison" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Why Not AWS?</h2>
      <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-100 dark:bg-zinc-800/70">
            <tr>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Shivay Infotech</th>
              <th className="px-4 py-3 font-semibold">AWS</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-zinc-200 dark:border-zinc-800">
                <td className="px-4 py-3 font-medium">{row.label}</td>
                <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">{row.shivay}</td>
                <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400">{row.aws}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
