import { RedditMovieCandidate } from "@/lib/types";
import { extractMovieFromPostTitle } from "@/lib/parser";

const REDDIT_URL = "https://www.reddit.com/r/movieleaks/new.json?limit=50";

export async function fetchMovieLeaks(): Promise<RedditMovieCandidate[]> {
  const res = await fetch(REDDIT_URL, {
    headers: {
      "user-agent": "movieleaks-stremio-addon/1.0 (+https://vercel.com)",
    },
    next: { revalidate: 1800 },
  });

  if (!res.ok) {
    throw new Error(`Reddit fetch failed: ${res.status}`);
  }

  const json = await res.json();
  const children = json?.data?.children ?? [];

  return children
    .map((child: any) => {
      const data = child?.data;
      const parsed = extractMovieFromPostTitle(data?.title ?? "");
      if (!parsed) return null;

      return {
        redditId: String(data.id),
        postTitle: String(data.title),
        permalink: `https://www.reddit.com${String(data.permalink ?? "")}`,
        createdUtc: Number(data.created_utc ?? 0),
        score: Number(data.score ?? 0),
        title: parsed.title,
        year: parsed.year,
      } satisfies RedditMovieCandidate;
    })
    .filter(Boolean) as RedditMovieCandidate[];
}
