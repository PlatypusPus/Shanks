import type { Video } from "@/lib/types";

// Placeholder YouTube IDs — swap with real ones. Posters use the static i.ytimg.com URL
// so we don't need bundled artwork. lite-youtube-embed will hydrate the iframe on click.
export const featuredVideos: Video[] = [
  {
    id: "dQw4w9WgXcQ",
    title: "A day in the life — between scrubs and a streaming chair",
    views: "1.2M views",
    posterUrl: "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
  },
  {
    id: "9bZkp7q19f0",
    title: "I tried to break my own speedrun record",
    views: "812K views",
    posterUrl: "https://i.ytimg.com/vi/9bZkp7q19f0/maxresdefault.jpg",
  },
  {
    id: "3JZ_D3ELwOQ",
    title: "Medical school study routine that actually works",
    views: "640K views",
    posterUrl: "https://i.ytimg.com/vi/3JZ_D3ELwOQ/maxresdefault.jpg",
  },
  {
    id: "kJQP7kiw5Fk",
    title: "Match-day vlog — locker-room to last whistle",
    views: "445K views",
    posterUrl: "https://i.ytimg.com/vi/kJQP7kiw5Fk/maxresdefault.jpg",
  },
];
