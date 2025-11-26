"use client";

import Card from "@/components/Card";
import CurrentlyPlayingCard from "@/components/CurrentlyPlayingCard";
import ErrorState from "@/components/ErrorState";
import HeroSection from "@/components/HeroSection";
import LoadingState from "@/components/LoadingState";
import Navbar from "@/components/Navbar";
import TopItemsCarousel from "@/components/TopItemsCarousel";
import {
  getTimeRangeFromValue,
  spotifyAPI,
  type SpotifyArtist,
  type SpotifyCurrentlyPlaying,
  type SpotifyTrack,
  type SpotifyUserProfile,
} from "@/lib/spotify-api";
import { ArrowRight, Heart, Share2, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function Dashboard() {
  const [userProfile, setUserProfile] = useState<SpotifyUserProfile | null>(
    null
  );
  const [topArtists, setTopArtists] = useState<SpotifyArtist[]>([]);
  const [topTracks, setTopTracks] = useState<SpotifyTrack[]>([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState<any[]>([]);
  const [currentlyPlaying, setCurrentlyPlaying] =
    useState<SpotifyCurrentlyPlaying | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [selectedOptionArtists, setSelectedOptionArtists] = useState("1");
  const [selectedOptionTracks, setSelectedOptionTracks] = useState("1");
  const [isLoadingArtists, setIsLoadingArtists] = useState(false);
  const [isLoadingTracks, setIsLoadingTracks] = useState(false);

  const router = useRouter();

  // Check authentication and fetch initial data
  useEffect(() => {
    const token = localStorage.getItem("spotify_access_token");
    if (!token) {
      router.push("/");
      return;
    }

    const fetchInitialData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await spotifyAPI.getAllData("short_term");

        setUserProfile(data.profile);
        setTopArtists(data.topArtists);
        setTopTracks(data.topTracks);
        setRecentlyPlayed(data.recentlyPlayed);
        setCurrentlyPlaying(data.currentlyPlaying);
      } catch (err) {
        console.error("Error fetching Spotify data:", err);
        setError("Unable to load your Spotify data right now.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, [router]);

  // Fetch top artists when time range changes
  useEffect(() => {
    const token = localStorage.getItem("spotify_access_token");
    if (!token || isLoading) return;

    const fetchArtists = async () => {
      try {
        setIsLoadingArtists(true);
        const timeRange = getTimeRangeFromValue(selectedOptionArtists);
        const artists = await spotifyAPI.getTopArtists(timeRange);
        setTopArtists(artists);
      } catch (err) {
        console.error("Error fetching top artists:", err);
        setError("Unable to load top artists.");
      } finally {
        setIsLoadingArtists(false);
      }
    };

    fetchArtists();
  }, [selectedOptionArtists, isLoading]);

  // Fetch top tracks when time range changes
  useEffect(() => {
    const token = localStorage.getItem("spotify_access_token");
    if (!token || isLoading) return; // Don't fetch on initial load

    const fetchTracks = async () => {
      try {
        setIsLoadingTracks(true);
        const timeRange = getTimeRangeFromValue(selectedOptionTracks);
        const tracks = await spotifyAPI.getTopTracks(timeRange);
        setTopTracks(tracks);
      } catch (err) {
        console.error("Error fetching top tracks:", err);
        setError("Unable to load top tracks.");
      } finally {
        setIsLoadingTracks(false);
      }
    };

    fetchTracks();
  }, [selectedOptionTracks, isLoading]);

  // Handle screen size changes
  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Calculate top genre from top artists
  const topGenre = useMemo(() => {
    const genre = topArtists?.[0]?.genres?.[0] ?? "Unknown";
    return genre.charAt(0).toUpperCase() + genre.slice(1);
  }, [topArtists]);

  if (isLoading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState error={error} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-green-500 selection:text-black pb-20">
      <Navbar
        displayName={userProfile?.display_name}
        profileImage={userProfile?.images?.[0]?.url}
      />

      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-10">
        {/* Hero Section */}
        <div className="grid grid-cols-12 mb-10">
          <HeroSection
            displayName={userProfile?.display_name}
            profileImage={userProfile?.images?.[0]?.url}
            topGenre={topGenre}
          />

          <CurrentlyPlayingCard currentlyPlaying={currentlyPlaying} />
        </div>

        <div className="flex flex-col gap-10">
          {/* Top Tracks Carousel */}
          <TopItemsCarousel
            title="Top Tracks"
            items={topTracks}
            selectedTimeRange={selectedOptionTracks}
            onTimeRangeChange={setSelectedOptionTracks}
            isLargeScreen={isLargeScreen}
            type="tracks"
          />

          {/* Top Artists Carousel */}
          <TopItemsCarousel
            title="Top Artists"
            items={topArtists}
            selectedTimeRange={selectedOptionArtists}
            onTimeRangeChange={setSelectedOptionArtists}
            isLargeScreen={isLargeScreen}
            type="artists"
          />

          {/* Artist Grid */}
          <Card className="lg:col-span-2 flex flex-col justify-between">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-[#1DB954]" /> Your Roster
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {/* Placeholder for followed artists */}
            </div>
          </Card>
        </div>

        {/* Footer / Share */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
          <Card className="flex items-center justify-between group cursor-pointer bg-linear-to-r from-zinc-900 to-zinc-900 hover:from-zinc-900 hover:to-green-900/20">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 rounded-full text-[#1DB954]">
                <Share2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-white">Share your Wrapped</div>
                <div className="text-xs text-zinc-500">
                  Make your friends jealous
                </div>
              </div>
            </div>
            <ArrowRight className="text-zinc-600 group-hover:text-white transition-colors" />
          </Card>

          <Card className="flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 rounded-full text-pink-500">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-white">Save Playlist</div>
                <div className="text-xs text-zinc-500">
                  Your Top 100 songs of 2024
                </div>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold">
              Add
            </div>
          </Card>
        </div>
      </main>

      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[10%] right-[10%] w-[600px] h-[600px] bg-green-900/10 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>
    </div>
  );
}
