export type Profile = {
  name: string;
  shortTagline: string;
  taglineWords: string[];
  metaDescription: string;
  email: string;
  socials: SocialLink[];
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Video = {
  id: string;
  title: string;
  views: string;
  posterUrl: string;
};

export type Short = {
  id: string;
  title: string;
  platform: "tiktok" | "instagram" | "shorts";
  posterUrl: string;
  videoSrc?: string;
};

export type StreamPlatform = "twitch" | "kick";

export type Stream = {
  platform: StreamPlatform;
  handle: string;
  followers: string;
  topClips: { title: string; views: string; posterUrl: string }[];
  scheduleNote: string;
  followHref: string;
};

export type OffCameraColumn = {
  key: "scrubs" | "field";
  heading: string;
  caption: string;
  photos: { src: string; alt: string }[];
};

export type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

export type NavItem = {
  label: string;
  href: string;
};
