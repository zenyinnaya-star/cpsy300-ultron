// CPSY 300 Team Project, Phase 3 — GIVEN CODE. Copy this file into your repository exactly where the starter
// zip puts it. You may change it, but explain any change in your report.

import Link from "next/link";
import Charts from "@/app/components/Charts";
import { getInsights, latestReviews } from "@/lib/api";

export const dynamic = "force-dynamic";   // build the page on every visit

const title = process.env.DASHBOARD_TITLE ?? "Recipe insights";

// Phase 3: one colour per sentiment.
const MOOD: Record<string, string> = {
  positive: "bg-green-100 text-green-800",
  neutral: "bg-zinc-200 text-zinc-800",
  negative: "bg-red-100 text-red-800",
  mixed: "bg-amber-100 text-amber-800",
};

export default async function Home() {
  // Phase 2: the numbers are worked out once per upload by the back end; this is just a read.
  const [insights, reviews] = await Promise.all([getInsights(), latestReviews()]);

  if (!insights) {
    return (
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-4 p-6">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="rounded border border-amber-300 bg-amber-50 p-4">
          No data yet. Upload a CSV to the <code>uploads</code> container in the storage account, wait a minute, and refresh.
        </p>
      </main>
    );
  }

  const q = insights.quality;
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 bg-zinc-50 p-6 text-zinc-900">
      <header>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-zinc-600">
          {q.rowsUsed.toLocaleString()} recipes across {insights.averages.length} diets · from{" "}
          <strong>{insights.sourceBlob}</strong>, processed {new Date(insights.processedAt).toLocaleString("en-CA", { timeZone: "America/Edmonton" })} ·{" "}
          <Link className="underline" href="/recipes">search recipes</Link> ·{" "}
          <Link className="underline" href="/privacy">privacy</Link>
        </p>
      </header>

      <Charts insights={insights} />

      <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Data quality</h2>
        <table className="w-full max-w-xl text-left text-sm">
          <tbody>
            <tr><th className="py-1 pr-4 font-medium">Rows read</th><td>{q.rowsRead.toLocaleString()}</td></tr>
            <tr><th className="py-1 pr-4 font-medium">Names tidied (spaces, capitals)</th><td>{q.namesTidied}</td></tr>
            <tr><th className="py-1 pr-4 font-medium">Removed: blank or not a number</th><td>{q.removedBlankOrNotANumber}</td></tr>
            <tr><th className="py-1 pr-4 font-medium">Removed: duplicates</th><td>{q.removedDuplicates}</td></tr>
            <tr><th className="py-1 pr-4 font-medium">Removed: extreme values</th><td>{q.removedExtreme}</td></tr>
            <tr><th className="py-1 pr-4 font-medium">Kept but flagged: 0 g protein or fat</th><td>{q.keptZeroProteinOrFat}</td></tr>
            <tr className="border-t"><th className="py-1 pr-4 font-semibold">Rows used</th><td className="font-semibold">{q.rowsUsed.toLocaleString()}</td></tr>
          </tbody>
        </table>
      </section>

      <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Five highest-protein recipes per diet</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {insights.topProtein.map((d) => (
            <div key={d.diet}>
              <h3 className="font-medium capitalize">{d.diet}</h3>
              <ol className="list-decimal pl-5 text-sm">
                {d.recipes.map((r) => <li key={r.id}>{r.name} — {r.protein} g</li>)}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <h2 className="mb-1 text-lg font-semibold">Latest reviews</h2>
        <p className="mb-3 text-xs text-zinc-600">The mood of each comment is worked out by Azure AI Language when the review arrives.</p>
        {reviews && reviews.length > 0 ? (
          <ul className="space-y-3 text-sm">
            {reviews.map((r) => (
              <li key={r.id}>
                <span className="font-medium">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>{" "}
                {r.recipeName} <span className="text-zinc-500">({r.diet})</span>
                {r.reviewer && <span className="text-zinc-500"> · by {r.reviewer}</span>}
                {r.sentiment && (
                  <span className={`ml-2 rounded px-1.5 py-0.5 text-xs font-medium ${MOOD[r.sentiment]}`}>{r.sentiment}</span>
                )}
                {r.comment && <> — “{r.comment}”</>}
                {r.keyPhrases && r.keyPhrases.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {r.keyPhrases.map((k) => <span key={k} className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700">{k}</span>)}
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-600">No reviews yet. <Link className="underline" href="/recipes">Find a recipe</Link> and review it.</p>
        )}
      </section>
    </main>
  );
}
