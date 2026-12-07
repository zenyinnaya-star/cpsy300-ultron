# Recipe Insights (team ultron, CPSY 300 Phase 3)

A recipe dashboard on Azure. Visitors search recipes, sign in with GitHub and send a review.
Each review goes on a Service Bus queue. A function asks Azure AI Language for the comment's
mood and key phrases, then saves the result in Cosmos DB. The dashboard shows it.

- `app/`, `lib/`: the Next.js website (Azure Container Apps, GitHub sign-in built in)
- `api/`: the Azure Functions back end (`storeReview`, recipe and review API) with its tests
- `app/privacy/page.tsx`: what we keep, where it is stored and for how long
- `docs/TEARDOWN.md`: how we delete everything after the presentation
- `.github/workflows/`: deploys the website and the API when `main` changes

Run the API tests: `cd api && npm ci && npm test`. Run the website: `npm ci && npm run dev`.
