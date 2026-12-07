// CPSY 300 Team Project, Phase 3 — GIVEN CODE.
// Asks Azure AI Language what a review's comment means: its sentiment and its key phrases.
// The same REST call as Week 8 Day 1 (analyze.ts): fetch + a token from the app's managed identity.
// There is no key: the Function App's identity needs the role "Cognitive Services User" on the
// Language resource, and the setting LANGUAGE_ENDPOINT holds the resource's address.
import { DefaultAzureCredential } from "@azure/identity";

export type Sentiment = "positive" | "neutral" | "negative" | "mixed";
export type Analysis = {
  sentiment: Sentiment;
  scores: { positive: number; neutral: number; negative: number };
  keyPhrases: string[];
};
export type Analyser = (text: string) => Promise<Analysis>;

// An error that keeps the HTTP status, so storeReview can say what went wrong.
export class LanguageError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

const API_VERSION = "2024-11-01";
const SCOPE = "https://cognitiveservices.azure.com/.default";
let credential: DefaultAzureCredential | null = null;

async function call(kind: "SentimentAnalysis" | "KeyPhraseExtraction", text: string) {
  const endpoint = (process.env.LANGUAGE_ENDPOINT ?? "").replace(/\/+$/, "");
  if (!endpoint) throw new LanguageError(0, "LANGUAGE_ENDPOINT is missing");
  credential ??= new DefaultAzureCredential();
  const token = await credential.getToken(SCOPE);
  const res = await fetch(`${endpoint}/language/:analyze-text?api-version=${API_VERSION}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token.token}` },
    body: JSON.stringify({ kind, analysisInput: { documents: [{ id: "1", language: "en", text }] } }),
  });
  if (res.status === 401 || res.status === 403) {
    throw new LanguageError(res.status, "AI Language refused: no role yet, or the free month is used up");
  }
  if (res.status === 429) throw new LanguageError(429, "Too many requests: wait a minute and try again");
  if (!res.ok) throw new LanguageError(res.status, `AI Language answered ${res.status}`);
  return res.json() as Promise<{ results: { documents: Record<string, unknown>[]; errors: { error?: { message?: string } }[] } }>;
}

// Two calls: one for the sentiment, one for the key phrases (two text records on the bill).
export const analyseWithLanguage: Analyser = async (text) => {
  const [s, k] = await Promise.all([call("SentimentAnalysis", text), call("KeyPhraseExtraction", text)]);
  const sDoc = s.results.documents[0], kDoc = k.results.documents[0];
  if (!sDoc || !kDoc) {
    const why = s.results.errors[0]?.error?.message ?? k.results.errors[0]?.error?.message ?? "no result";
    throw new LanguageError(400, `AI Language could not read the comment: ${why}`);
  }
  const scores = sDoc.confidenceScores as Analysis["scores"];
  return {
    sentiment: sDoc.sentiment as Sentiment,
    scores: { positive: scores.positive, neutral: scores.neutral, negative: scores.negative },
    keyPhrases: (kDoc.keyPhrases as string[]).slice(0, 5),
  };
};

// The tests swap in a fake analyser, the same way they swap in a fake store.
let analyser: Analyser = analyseWithLanguage;
export const getAnalyser = () => analyser;
export const setAnalyser = (a: Analyser | null) => { analyser = a ?? analyseWithLanguage; };
