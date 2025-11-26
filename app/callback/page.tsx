"use client";

import { useEffect } from "react";

export default function CallbackPage() {
  useEffect(() => {
    async function exchangeCodeForToken() {
      // Grab ?code=... from URL
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get("code");

      if (!code) {
        console.error("No code found in the callback URL.");
        return;
      }

      // Retrieve the PKCE code_verifier you stored earlier
      const codeVerifier = localStorage.getItem("code_verifier");
      if (!codeVerifier) {
        console.error("No code_verifier found in localStorage.");
        return;
      }

      const clientId = process.env.NEXT_PUBLIC_CLIENT_ID!;
      const redirectUri = process.env.NEXT_PUBLIC_REDIRECT_URL || "http://127.0.0.1:3000/callback";

      // Build request body for token exchange
      const body = new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
        client_id: clientId,
        code_verifier: codeVerifier,
      });

      // Send POST request to Spotify token endpoint
      const response = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });

      const data = await response.json();

      if (data.error) {
        console.error("Token exchange error:", data.error);
        return;
      }

      console.log('----data:',data)

      // Store the access token
      localStorage.setItem("spotify_access_token", data.access_token);
      localStorage.setItem("spotify_refresh_token", data.refresh_token ?? "");
      localStorage.setItem("spotify_expires_in", String(24* 60 * 60));

      // Optional: clean up the code_verifier now that we used it
      localStorage.removeItem("code_verifier");

      // Redirect to your dashboard/home page
      window.location.href = "/dashboard";
    }

    exchangeCodeForToken();
  }, []);

  return (
    <div className="h-screen flex items-center justify-center text-white">
      Logging you in with Spotify…
    </div>
  );
}
