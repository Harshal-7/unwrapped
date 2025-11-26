import { ListMusic } from "lucide-react";

interface NavbarProps {
  displayName?: string;
  profileImage?: string;
}

export default function Navbar({ displayName, profileImage }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/50 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
      <div className="flex gap-1.5 items-center">
        <ListMusic className="w-6 h-6 stroke-green-500 stroke-3" />
        <div className="text-2xl font-black text-transparent bg-clip-text bg-linear-to-br from-green-400 to-green-800 tracking-tighter">
          UNWRAPPED
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex text-right flex-col">
          <span className="text-sm font-bold text-white">
            {displayName ?? "Spotify User"}
          </span>
          <span className="text-xs text-zinc-500 uppercase tracking-wider">
            Premium
          </span>
        </div>
        <img
          src={
            profileImage ??
            "https://placehold.co/80x80/0f0f0f/ffffff?text=SP"
          }
          alt="Profile"
          className="w-10 h-10 rounded-full p-0.5"
        />
      </div>
    </nav>
  );
}

