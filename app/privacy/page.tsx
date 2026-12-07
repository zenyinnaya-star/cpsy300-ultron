// CPSY 300 Team Project, Phase 3 — privacy page completed by team ultron.
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p>
        This site is run by team ultron (Zabdiel Enyinnaya, Krisha and Vansh) as a student project at SAIT. Run as a business in Alberta, it would be subject to
        Alberta&apos;s Personal Information Protection Act (PIPA) and Canada&apos;s PIPEDA. PIPA applies because we would be a private organization in Alberta
        collecting personal information from visitors. PIPEDA applies because that information crosses provincial and national borders: it is stored and
        processed by Microsoft outside Canada, and sign-in is handled by GitHub in the United States.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>
          When you sign in and send a review we keep: your GitHub user name, the recipe you reviewed, your rating (1 to 5), your comment and the time you sent it.
          From your comment we also keep its mood (positive, neutral, negative or mixed), the scores for each mood, and its key phrases, all worked out by Azure AI Language.
          Your GitHub user name also appears in our app&apos;s logs (one log line per review, kept in Application Insights).
          Signing in places a sign-in cookie in your browser so you stay signed in. Nothing more: we do not keep your email, your password or your GitHub token.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>
          Your GitHub name shows who wrote each review. The recipe, rating and comment are the review itself. The time puts reviews in order.
          The mood, scores and key phrases show at a glance what people think of a recipe. The log line lets us check that each review was stored and fix problems.
          The sign-in cookie keeps you signed in so you can send a review.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>
          Anyone who visits the dashboard can see your GitHub name, rating, comment and its mood and key phrases. Reviews are stored in Azure Cosmos DB in Microsoft&apos;s
          Mexico Central region. Each comment is sent to Azure AI Language, a Microsoft service in the West US region, to work out its mood. The app&apos;s logs, including
          your GitHub name, are kept in Application Insights in the Mexico Central region. Sign-in is handled by GitHub, a company in the United States.
          This means your information leaves Canada: it is stored in Mexico and processed in the United States, and the laws of those countries may apply to it there.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>
          Reviews are kept until the project is taken down at the end of the term, when the whole site and its database are deleted.
          The log lines that contain your GitHub name are not deleted by the teardown: they are kept until the log workspace&apos;s retention period ends, 30 days after they were written.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>
          You can see the latest reviews on the dashboard. To have a review deleted, or to ask what we hold about you, email our privacy contact,
          Zabdiel Enyinnaya (zabdiel.Maduakolam@edu.sait.ca). We will answer within 30 days. You do not have to sign in to view the dashboard; only sending a review needs a sign-in.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>
          If review data leaked, we would take the site offline, find out what was exposed and fix the cause. We would tell everyone affected through their GitHub
          account as soon as possible, and report it to the Office of the Information and Privacy Commissioner of Alberta without delay if there were a real risk of significant harm.
          We would also tell our instructor the same day.
        </p>
      </section>
    </main>
  );
}
