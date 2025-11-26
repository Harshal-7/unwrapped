import { useMemo } from "react";

interface HeroSectionProps {
  displayName?: string;
  profileImage?: string;
  topGenre: string;
}

export default function HeroSection({
  displayName,
  profileImage,
  topGenre,
}: HeroSectionProps) {
  const randomPhrase = useMemo(() => {
    const phrases = [
      `${topGenre} hits different to you`,
      `${topGenre} is your vibe`,
      `${topGenre} feels just right`,
      `${topGenre} is where you belong`,
    ];
    return phrases[Math.floor(Math.random() * phrases.length)];
  }, [topGenre]);

  return (
    <div className="flex col-span-12 sm:col-span-8 gap-8 justify-start items-start text-center px-2 py-6">
      <img
        src={
          profileImage ??
          "https://placehold.co/80x80/0f0f0f/ffffff?text=SP"
        }
        alt="Profile"
        className="hidden sm:flex sm:w-28 sm:h-28 md:w-40 md:h-40 rounded-full p-0.5 border-2 border-[#1DB954]"
      />
      <div className="flex items-center flex-1">
        <h3 className="text-4xl md:text-6xl font-black text-white leading-tight text-start">
          Hey
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#1DB954] to-green-400">
            {" "}
            {displayName?.split(" ")?.[0] ?? "Listener"}
          </span>
          <br />
          <span className="text-3xl md:text-5xl text-white text-wrap">
            {randomPhrase}
          </span>
        </h3>
      </div>
    </div>
  );
}

