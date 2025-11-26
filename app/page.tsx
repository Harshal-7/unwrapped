"use client";
import { ArrowRight } from "lucide-react";
import { useState } from "react";


export default function Home() {

  const generateRandomString = (length: number) => {
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const values = crypto.getRandomValues(new Uint8Array(length));
    return values.reduce((acc, x) => acc + possible[x % possible.length], "");
  }

  const sha256 = async (plain: any) => {
    const encoder = new TextEncoder()
    const data = encoder.encode(plain)
    return window.crypto.subtle.digest('SHA-256', data)
  }

  const base64encode = (input: any) => {
    return btoa(String.fromCharCode(...new Uint8Array(input)))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }

  const handleLogin = async () => {
    const codeVerifier = generateRandomString(64);
    const hashed = await sha256(codeVerifier);
    const codeChallenge = base64encode(hashed);

    const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;
    const redirectUri = process.env.NEXT_PUBLIC_REDIRECT_URL || "http://127.0.0.1:3000/callback";

    const scope = "user-read-playback-state user-modify-playback-state user-read-currently-playing playlist-read-private playlist-read-collaborative playlist-modify-private playlist-modify-public user-follow-modify user-follow-read user-read-playback-position user-top-read user-read-recently-played user-library-modify user-library-read user-read-email user-read-private";

    const authUrl = new URL("https://accounts.spotify.com/authorize");

    window.localStorage.setItem("code_verifier", codeVerifier);

    const params = {
      response_type: "code",
      client_id: clientId!,
      scope,
      code_challenge_method: "S256",
      code_challenge: codeChallenge,
      redirect_uri: redirectUri,
    };

    authUrl.search = new URLSearchParams(params as any).toString();
    window.location.href = authUrl.toString();
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] bg-green-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[500px] h-[500px] bg-green-900/20 rounded-full blur-[120px]" />

      <div className="z-10 text-center space-y-8 p-6">
        <div className="space-y-2">
          <h1 className="text-7xl font-black text-transparent bg-clip-text bg-linear-to-br from-green-400 to-green-800 tracking-tighter">
            UNWRAPPED
          </h1>
          <p className="text-zinc-400 text-xl tracking-widest uppercase">Your 2025 Audio Print</p>
        </div>

        <button
          onClick={handleLogin}
          className="group relative px-8 py-4 bg-[#1DB954] text-black font-bold rounded-full text-lg transition-all hover:bg-[#1ed760] hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(29,185,84,0.5)]"
        >
          <div className="flex items-center gap-3">
            <span>Connect with Spotify</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        <div className="text-zinc-600 text-xs mt-8 max-w-xs mx-auto">
          By connecting, you agree to let us judge your music taste strictly for entertainment purposes.
        </div>
      </div>
    </div>
  );
}
