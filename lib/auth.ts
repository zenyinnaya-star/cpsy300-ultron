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
