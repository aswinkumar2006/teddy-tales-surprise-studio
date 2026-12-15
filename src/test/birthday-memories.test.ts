import { describe, expect, it } from "vitest";

import { getNextMemoryIndex, MEMORY_PHOTOS } from "@/lib/birthday-memories";

describe("birthday memories", () => {
  it("includes the ten selected photos", () => {
    expect(MEMORY_PHOTOS).toHaveLength(10);
    expect(new Set(MEMORY_PHOTOS.map((photo) => photo.src)).size).toBe(10);
  });

  it("lets previous and next navigation wrap around the ten photos", () => {
    expect(getNextMemoryIndex(9, 1)).toBe(0);
    expect(getNextMemoryIndex(0, -1)).toBe(9);
  });
});