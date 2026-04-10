import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 text-sm text-zinc-600 sm:px-6 lg:px-8 dark:text-zinc-300">
        <p className="font-semibold text-zinc-900 dark:text-zinc-100">Shivay Infotech</p>
        <p className="mt-1">AI Infrastructure Provider</p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link href="/terms-and-conditions" className="hover:underline">
            Terms & Conditions
          </Link>
          <Link href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/faq" className="hover:underline">
            Q&A
          </Link>
        </div>
      </div>
    </footer>
  );
}
