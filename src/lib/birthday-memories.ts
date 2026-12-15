import memory01 from "../assets/birthday-memory-01.webp.asset.json";
import memory02 from "../assets/birthday-memory-02.webp.asset.json";
import memory03 from "../assets/birthday-memory-03.webp.asset.json";
import memory04 from "../assets/birthday-memory-04.webp.asset.json";
import memory05 from "../assets/birthday-memory-05.webp.asset.json";
import memory06 from "../assets/birthday-memory-06.webp.asset.json";
import memory07 from "../assets/birthday-memory-07.webp.asset.json";
import memory08 from "../assets/birthday-memory-08.webp.asset.json";
import memory09 from "../assets/birthday-memory-09.webp.asset.json";
import memory10 from "../assets/birthday-memory-10.webp.asset.json";

export const MEMORY_PHOTOS = [
  { src: memory01.url, alt: "Photo memory 1 of 10" },
  { src: memory02.url, alt: "Photo memory 2 of 10" },
  { src: memory03.url, alt: "Photo memory 3 of 10" },
  { src: memory04.url, alt: "Photo memory 4 of 10" },
  { src: memory05.url, alt: "Photo memory 5 of 10" },
  { src: memory06.url, alt: "Photo memory 6 of 10" },
  { src: memory07.url, alt: "Photo memory 7 of 10" },
  { src: memory08.url, alt: "Photo memory 8 of 10" },
  { src: memory09.url, alt: "Photo memory 9 of 10" },
  { src: memory10.url, alt: "Photo memory 10 of 10" },
] as const;

export function getNextMemoryIndex(index: number, direction: 1 | -1) {
  return (index + direction + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length;
}