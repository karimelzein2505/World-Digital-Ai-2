import { type NextRequest, NextResponse } from "next/server";

/**
 * POST /auth/apple/callback
 *
 * Apple uses response_mode=form_post, so it submits a browser form to this URL.
 * This route handler forwards the raw form body to the Express API handler at
 * /api/v1/auth/apple/callback, then returns the redirect that Express issues.
 *
 * Why this exists: Apple Developer Console is registered with the /auth/apple/callback
 * path (no /api/v1/ prefix). The Next.js app receives the POST and proxies it so the
 * Express handler (which does the token exchange and user creation) can run.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.text();

    // Call the Express backend through the shared proxy.
    // redirect: "manual" so we capture the 302 Location header instead of following it.
    const apiRes = await fetch("http://localhost:80/api/v1/auth/apple/callback", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      redirect: "manual",
    });

    const location = apiRes.headers.get("location");

    if (location) {
      // Express always responds with a redirect (success → /auth/callback, failure → /login?error=)
      return NextResponse.redirect(location, { status: 302 });
    }

    // Unexpected: Express returned a non-redirect response
    const text = await apiRes.text().catch(() => "");
    console.error("[apple/callback] Express returned non-redirect:", apiRes.status, text);
    return NextResponse.redirect(
      new URL("/login?error=" + encodeURIComponent("Apple sign-in failed. Please try again."), req.nextUrl.origin),
      { status: 302 }
    );
  } catch (err) {
    console.error("[apple/callback] Proxy error:", err);
    return NextResponse.redirect(
      new URL("/login?error=" + encodeURIComponent("Apple sign-in failed. Please try again."), req.nextUrl.origin),
      { status: 302 }
    );
  }
}
