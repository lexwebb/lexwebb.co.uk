export interface Video {
  id: string;
  title: string;
  description: string;
}

const FEED =
  "https://www.youtube.com/feeds/videos.xml?channel_id=UCgC_LeRCS-nnpZm8c6g53Qw";

const decode = (s: string) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

/** The channel's newest video with a description (Shorts have none), read at build time. */
export async function getLatestVideo(): Promise<Video | null> {
  try {
    const res = await fetch(FEED);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const entries = (await res.text()).split("<entry>").slice(1);
    for (const entry of entries) {
      const tag = (name: string) =>
        decode(
          entry.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? ""
        );
      const video = {
        id: tag("yt:videoId"),
        title: tag("title"),
        description: tag("media:description"),
      };
      if (video.id && video.description) return video;
    }
  } catch (e) {
    console.warn("No latest video:", e);
  }
  return null;
}
