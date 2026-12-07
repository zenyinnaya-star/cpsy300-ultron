// CPSY 300 Team Project, Phase 3 — GIVEN TEMPLATE. YOUR TEAM COMPLETES IT.
// Replace EVERY [square-bracket] part with your own words, then delete the yellow box at the top.
// The brief (step 10) says what each part must say, and the report explains which law applies.
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p className="rounded border border-amber-300 bg-amber-50 p-3 text-sm">
        [DELETE THIS BOX when every square-bracket part below is replaced.]
      </p>

      <p>
        This site is run by [team name] ([member names]) as a student project at SAIT. Run as a business in Alberta, it would be subject to
        Alberta&apos;s Personal Information Protection Act (PIPA) and Canada&apos;s PIPEDA [— say in one sentence why each one applies].
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>[List every piece of personal information the site keeps when someone signs in and sends a review — in the database, in the logs, and in the visitor&apos;s browser (the sign-in cookie): be exact.]</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>[One purpose for each item above. Collect nothing you do not need.]</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>[What visitors can see on the dashboard · the Azure region of your Cosmos DB account · that each comment is sent to Azure AI Language (Microsoft) to work out its mood · whether any of it leaves Canada · where the logs are kept (Application Insights → Overview → Workspace).]</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>[Until when — the reviews: for example until the project is torn down; the log lines with the GitHub name: until the log workspace&apos;s retention period ends.]</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>[How someone can see or delete their reviews, and the contact person for privacy questions (a name and a SAIT email).]</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>[What your team would do if review data leaked: who you would tell, and when.]</p>
      </section>
    </main>
  );
}
