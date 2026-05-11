import type { Stream } from "@/lib/types";

export const streams: Stream[] = [
  {
    platform: "twitch",
    handle: "@shanks",
    followers: "84K",
    topClips: [
      { title: "1v5 clutch — overtime", views: "212K", posterUrl: "/images/clips/twitch-01.svg" },
      { title: "Sub-goal hit — full chat melt", views: "98K", posterUrl: "/images/clips/twitch-02.svg" },
      { title: "Just-chatting → impromptu med Q&A", views: "61K", posterUrl: "/images/clips/twitch-03.svg" },
    ],
    scheduleNote: "Tue · Thu · Sat — 8pm IST",
    followHref: "https://twitch.tv/shanks",
  },
  {
    platform: "kick",
    handle: "@shanks",
    followers: "21K",
    topClips: [
      { title: "First Kick stream — speedrun PR", views: "44K", posterUrl: "/images/clips/kick-01.svg" },
      { title: "Reading anatomy textbook (cursed)", views: "30K", posterUrl: "/images/clips/kick-02.svg" },
      { title: "Late-night chill stream", views: "18K", posterUrl: "/images/clips/kick-03.svg" },
    ],
    scheduleNote: "Sun — 10pm IST",
    followHref: "https://kick.com/shanks",
  },
];
