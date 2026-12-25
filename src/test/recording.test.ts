import { describe, expect, it } from "vitest";

import { coverUrl, playbackUrl } from "@/lib/cloudinary";
import { filterCss, withFilter } from "@/lib/filters";
import { DURATION_OPTIONS, formatClock, isVideoLengthAllowed, recordLimit, shouldStopRecording } from "@/lib/recording";

describe("video length rules", () => {
  it("offers 15 s, 60 s and 5 min", () => {
    expect(DURATION_OPTIONS.map((option) => option.seconds)).toEqual([15, 60, 300]);
  });

  it("stops a recording by itself at exactly 300 seconds, never later", () => {
    expect(shouldStopRecording(299.9, 300)).toBe(false);
    expect(shouldStopRecording(300, 300)).toBe(true);
    expect(recordLimit(900)).toBe(300);
    expect(shouldStopRecording(15, 15)).toBe(true);
  });

  it("refuses gallery videos longer than 5 minutes", () => {
    expect(isVideoLengthAllowed(300)).toBe(true);
    expect(isVideoLengthAllowed(300.5)).toBe(false);
    expect(isVideoLengthAllowed(Number.NaN)).toBe(false);
  });

  it("shows the remaining time as minutes and seconds", () => {
    expect(formatClock(300)).toBe("5:00");
    expect(formatClock(8.2)).toBe("0:09");
  });
});

describe("video filters", () => {
  const cloud = "https://res.cloudinary.com/jqcbfmx0/video/upload/v1/clip.mp4";

  it("keeps the chosen filter in the link and still plays the compressed version", () => {
    const saved = withFilter(cloud, "bw");
    expect(filterCss(saved)).toBe("grayscale(1) contrast(1.1)");
    expect(playbackUrl(saved)).toBe("https://res.cloudinary.com/jqcbfmx0/video/upload/q_auto:good,f_auto,w_540/v1/clip.mp4?fx=bw");
    expect(coverUrl(saved)).toBe("https://res.cloudinary.com/jqcbfmx0/video/upload/so_0,w_400,q_auto,f_jpg/v1/clip.jpg?fx=bw");
  });

  it("leaves an unfiltered video link untouched", () => {
    expect(withFilter(cloud, "original")).toBe(cloud);
    expect(filterCss(cloud)).toBeUndefined();
  });
});
