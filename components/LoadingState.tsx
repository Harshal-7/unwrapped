export default function LoadingState() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center gap-4">
      <div className="w-16 h-16 border-4 border-[#1DB954]/30 border-t-[#1DB954] rounded-full animate-spin" />
      <div className="text-sm uppercase tracking-[0.3em] text-zinc-500">
        Fetching your Spotify story...
      </div>
    </div>
  );
}

