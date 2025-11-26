interface ErrorStateProps {
  error: string;
}

export default function ErrorState({ error }: ErrorStateProps) {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center gap-2 p-6 text-center">
      <p className="text-lg font-semibold text-green-500">{error}</p>
      <p className="text-sm text-zinc-300">
        Please refresh the page or reconnect your Spotify account.
      </p>
    </div>
  );
}

