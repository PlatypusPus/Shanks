import type { OffCameraColumn } from "@/lib/types";

export const offCameraColumns: OffCameraColumn[] = [
  {
    key: "scrubs",
    heading: "In scrubs",
    caption:
      "MBBS final-year — clinicals by day, edits by night. The white coat is heavier than it looks.",
    photos: [
      { src: "/images/scrubs/01.svg", alt: "Hospital corridor, early morning" },
      { src: "/images/scrubs/02.svg", alt: "Textbooks and coffee" },
      { src: "/images/scrubs/03.svg", alt: "Ward rounds" },
    ],
  },
  {
    key: "field",
    heading: "On the field",
    caption:
      "Rugby and a stubborn refusal to skip leg day. Sport is the thing that resets my brain.",
    photos: [
      { src: "/images/field/01.svg", alt: "Pre-match warm-up" },
      { src: "/images/field/02.svg", alt: "Mid-tackle action" },
      { src: "/images/field/03.svg", alt: "Locker-room moment" },
    ],
  },
];
