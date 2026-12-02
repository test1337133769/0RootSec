import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[#080B0A] px-4 py-20">
      <div className="max-w-lg w-full border border-[#29332C] bg-[#101613] p-8 sm:p-10 rounded-sm text-center space-y-5">
        <div className="mx-auto w-12 h-12 flex items-center justify-center border border-[#29332C] bg-[#141C17] rounded-sm">
          <ShieldAlert className="w-6 h-6 text-[#B5FF45]" aria-hidden="true" />
        </div>
        <p className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
          HTTP 404 // Route Not Found
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F1F5F2]">
          Endpoint Does Not Exist
        </h1>
        <p className="text-sm text-[#929C95]">
          The requested resource could not be located on 0RootSec. Verify the URL or
          return to the main navigation.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
