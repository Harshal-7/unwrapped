import axios from "axios";

export type TimeRange = "short_term" | "medium_term" | "long_term";

export interface SpotifyUserProfile {
  display_name: string;
  images: Array<{ url: string }>;
  email?: string;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  images: Array<{ url: string }>;
  genres: string[];
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: Array<{ name: string }>;
  album: {
    name: string;
    images: Array<{ url: string }>;
  };
  duration_ms: number;
}

export interface SpotifyCurrentlyPlaying {
  item: {
    name: string;
    artists: Array<{ name: string }>;
    album: {
      name: string;
      images: Array<{ url: string }>;
    };
  };
  is_playing: boolean;
}

export interface SpotifyRecentlyPlayed {
  track: SpotifyTrack;
  played_at: string;
}

class SpotifyAPI {
  private getHeaders(): { Authorization: string } {
    const token = localStorage.getItem("spotify_access_token");
    if (!token) {
      throw new Error("No access token found");
    }
    return {
      Authorization: `Bearer ${token}`,
    };
  }

  async getUserProfile(): Promise<SpotifyUserProfile> {
    const response = await axios.get("https://api.spotify.com/v1/me", {
      headers: this.getHeaders(),
    });
    return response.data;
  }

  async getTopArtists(
    timeRange: TimeRange = "short_term",
    limit: number = 20
  ): Promise<SpotifyArtist[]> {
    const response = await axios.get(
      `https://api.spotify.com/v1/me/top/artists?limit=${limit}&time_range=${timeRange}`,
      { headers: this.getHeaders() }
    );
    return response.data.items || [];
  }

  async getTopTracks(
    timeRange: TimeRange = "short_term",
    limit: number = 20
  ): Promise<SpotifyTrack[]> {
    const response = await axios.get(
      `https://api.spotify.com/v1/me/top/tracks?limit=${limit}&time_range=${timeRange}`,
      { headers: this.getHeaders() }
    );
    return response.data.items || [];
  }

  async getRecentlyPlayed(limit: number = 20): Promise<SpotifyRecentlyPlayed[]> {
    const response = await axios.get(
      `https://api.spotify.com/v1/me/player/recently-played?limit=${limit}`,
      { headers: this.getHeaders() }
    );
    return response.data.items || [];
  }

  async getCurrentlyPlaying(): Promise<SpotifyCurrentlyPlaying | null> {
    try {
      const response = await axios.get(
        "https://api.spotify.com/v1/me/player/currently-playing",
        { headers: this.getHeaders() }
      );
      return response.data || null;
    } catch (error) {
      // User might not be playing anything, return null
      return null;
    }
  }

  async getAllData(timeRange: TimeRange = "short_term") {
    const headers = this.getHeaders();
    
    const [profile, topArtists, topTracks, recentlyPlayed, currentlyPlaying] =
      await Promise.all([
        this.getUserProfile(),
        this.getTopArtists(timeRange),
        this.getTopTracks(timeRange),
        this.getRecentlyPlayed(),
        this.getCurrentlyPlaying(),
      ]);

    return {
      profile,
      topArtists,
      topTracks,
      recentlyPlayed,
      currentlyPlaying,
    };
  }
}

export const spotifyAPI = new SpotifyAPI();

// Helper function to map select value to time range
export const getTimeRangeFromValue = (value: string): TimeRange => {
  const mapping: Record<string, TimeRange> = {
    "1": "short_term", // Last 30 Days
    "2": "medium_term", // Last 6 Months
    "3": "long_term", // Last 1 Year
  };
  return mapping[value] || "short_term";
};

