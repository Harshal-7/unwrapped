import Card from "@/components/Card";
import { SpotifyCurrentlyPlaying } from "@/lib/spotify-api";

interface CurrentlyPlayingCardProps {
  currentlyPlaying: SpotifyCurrentlyPlaying | null;
}

// AudioBars component
const AudioBars = () => {
  return (
    <div className="flex items-end gap-1 h-8 mb-2">
      <span className="w-1.5 h-full bg-green-500 rounded-sm animate-[music-bar_1s_ease-in-out_infinite]" />
      <span className="w-1.5 h-3/4 bg-green-500 rounded-sm animate-[music-bar_1.2s_ease-in-out_infinite_0.1s]" />
      <span className="w-1.5 h-full bg-green-500 rounded-sm animate-[music-bar_0.8s_ease-in-out_infinite_0.2s]" />
      <span className="w-1.5 h-2/3 bg-green-500 rounded-sm animate-[music-bar_1.1s_ease-in-out_infinite_0.3s]" />

      <style jsx>{`
        @keyframes music-bar {
          0%,
          100% {
            height: 20%;
          }
          50% {
            height: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default function CurrentlyPlayingCard({
  currentlyPlaying,
}: CurrentlyPlayingCardProps) {
  if (!currentlyPlaying?.item) {
    return null;
  }

  return (
    <Card className="flex col-span-4 items-center gap-4 px-4 py-4 h-40 my-auto">
      {/* Left: Album Art */}
      <div className="relative shrink-0">
        <img
          src={
            currentlyPlaying.item.album.images[0]?.url ??
            "https://placehold.co/200x200"
          }
          alt={currentlyPlaying.item.album.name}
          className="w-20 h-20 md:w-32 md:h-32 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Middle: Text Info */}
      <div className="flex flex-col justify-center flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <p className="text-xs font-bold tracking-wider text-green-500 uppercase">
            Now Playing
          </p>
        </div>

        <h3
          className="text-2xl font-bold text-white truncate w-full"
          title={currentlyPlaying.item.name}
        >
          {currentlyPlaying.item.name}
        </h3>

        <p className="text-lg text-zinc-400 truncate w-full">
          {currentlyPlaying.item.artists
            .map((artist) => artist.name)
            .join(", ")}
        </p>
      </div>

      {/* Right: Audio Visualizer */}
      <div className="hidden sm:flex flex-col justify-end items-end pl-4 h-full">
        <AudioBars />
      </div>
    </Card>
  );
}

