import Card from "@/components/Card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import TimeRangeSelector from "@/components/TimeRangeSelector";
import { Music } from "lucide-react";

interface TopItemsCarouselProps {
  title: string;
  items: Array<{
    id?: string;
    name: string;
    images?: Array<{ url: string }>;
    album?: {
      images: Array<{ url: string }>;
    };
    artists?: Array<{ name: string }>;
  }>;
  selectedTimeRange: string;
  onTimeRangeChange: (value: string) => void;
  isLargeScreen: boolean;
  type: "tracks" | "artists";
}

export default function TopItemsCarousel({
  title,
  items,
  selectedTimeRange,
  onTimeRangeChange,
  isLargeScreen,
  type,
}: TopItemsCarouselProps) {
  const getImageUrl = (item: TopItemsCarouselProps["items"][0]) => {
    if (type === "tracks") {
      return item.album?.images[0]?.url ?? "https://placehold.co/200x200";
    }
    return item.images?.[0]?.url ?? "https://placehold.co/200x200";
  };

  const getArtistsText = (item: TopItemsCarouselProps["items"][0]) => {
    if (type === "tracks" && item.artists) {
      return item.artists.map((artist) => artist.name).join(", ");
    }
    return null;
  };

  return (
    <Card className="flex flex-col overflow-hidden relative pl-0 pr-2 hover:scale-0">
      <Carousel
        opts={{
          align: "start",
          slidesToScroll: isLargeScreen ? 5 : "auto",
        }}
        className="w-full"
      >
        <div className="flex justify-between items-center mb-4 pt-2">
          <h3 className="text-3xl font-bold flex items-center gap-2 ml-8">
            <Music className="w-7 h-7 mt-1 text-[#1DB954]" />
            {title}
          </h3>
          <div className="flex items-center gap-4 relative">
            <TimeRangeSelector
              value={selectedTimeRange}
              onValueChange={onTimeRangeChange}
            />
            <div className="flex items-center gap-2">
              <CarouselPrevious className="relative top-0 -left-6 translate-x-0 translate-y-0 cursor-pointer border-zinc-300 hover:border-zinc-400" />
              <CarouselNext className="relative top-0 right-6 translate-x-0 translate-y-0 cursor-pointer border-zinc-300 hover:border-zinc-400" />
            </div>
          </div>
        </div>
        <CarouselContent className="flex ml-2">
          {items.map((item, i) => (
            <CarouselItem
              key={item.id || i}
              className="sm:basis-1/3 md:basis-1/4 lg:basis-1/6 p-0"
            >
              <div className="group flex flex-col gap-2 p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer items-center justify-start">
                <img
                  src={getImageUrl(item)}
                  alt={item.name}
                  className="w-36 h-36 object-cover rounded-lg shadow-lg"
                />

                <div className="flex flex-col text-center">
                  <div className="font-bold text-white group-hover:text-[#1DB954] transition-colors">
                    {item.name}
                  </div>
                  {getArtistsText(item) && (
                    <div className="text-xs text-zinc-500 text-wrap p-1">
                      {getArtistsText(item)}
                    </div>
                  )}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Card>
  );
}

