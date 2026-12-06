import type { Metadata } from "next";
import Link from "next/link";
import { getWritingRules } from "@/util/writingRules";

export const metadata: Metadata = {
  title: "Writing rules | Chris Wills Flannery",
  description:
    "Prose rules for agents writing or editing for Chris Wills Flannery: blader/humanizer plus personal rules.",
  alternates: {
    types: { "text/markdown": "/writing-rules.md" },
  },
};

export default function WritingRules() {
  return (
    <div className="min-h-screen bg-black text-white font-sans p-4">
      <header className="mb-8">
        <nav className="flex justify-end space-x-4">
          <Link href="/writing-rules.md">Raw markdown</Link>
          <Link href="/">Home Sweet Home 🇺🇸</Link>
        </nav>
      </header>
      <main className="max-w-3xl mx-auto">
        <pre className="whitespace-pre-wrap break-words font-mono text-sm leading-relaxed">
          {getWritingRules()}
        </pre>
      </main>
    </div>
  );
}
