// CPSY 300 Team Project, Phase 3 — GIVEN CODE, with one change (explained in our report).
// Change: the sign-in name is read from the GitHub "urn:github:login" claim first, because the
// "x-ms-client-principal-name" header can be empty for GitHub and the old fallback picked an ID-style value.

// Who is signed in? The container app's built-in sign-in (Authentication → GitHub) answers that.
// It handles the whole GitHub sign-in BEFORE a request reaches this app, then adds headers that say who
// the visitor is. The app never sees a password or the GitHub client secret.
// These headers can be trusted only while Authentication is ON: the platform removes any copy a visitor
// tries to send. With Authentication off, anyone could send them — never switch it off in production.
import { headers } from "next/headers";

export type User = { name: string; provider: string };

export async function currentUser(): Promise<User | null> {
  const h = await headers();
  const provider = h.get("x-ms-client-principal-idp") ?? "";
  let name = h.get("x-ms-client-principal-name") ?? "";

  // Fallback: the full claims list, Base64-encoded JSON.
  if (!name) {
    const encoded = h.get("x-ms-client-principal");
    if (encoded) {
      try {
        const p = JSON.parse(Buffer.from(encoded, "base64").toString("utf8")) as {
          claims?: { typ: string; val: string }[];
        };
        const claims = p.claims ?? [];
        const claim =
          claims.find((c) => c.typ === "urn:github:login") ??
          claims.find((c) => c.typ === "urn:github:name") ??
          claims.find((c) => /login|name$/i.test(c.typ));
        name = claim?.val ?? "";
      } catch {
        /* not valid JSON: treat as signed out */
      }
    }
  }
  return name ? { name: name.slice(0, 100), provider: provider || "github" } : null;
}

// The built-in sign-in and sign-out addresses.
export const signInUrl = (back: string) =>
  `/.auth/login/github?post_login_redirect_uri=${encodeURIComponent(back)}`;
export const signOutUrl = (back = "/") =>
  `/.auth/logout?post_logout_redirect_uri=${encodeURIComponent(back)}`;
