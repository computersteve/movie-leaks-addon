import { fetchMovieLeaks } from "@/lib/reddit";
import { getCinemetaMeta, searchCinemetaMovie } from "@/lib/cinemeta";
import { rpdbPosterUrl } from "@/lib/rpdb";

export async function buildCatalog(rpdbKey?: string) {
  const posts = await fetchMovieLeaks();
  const unique = new Map<string, any>();

  for (const post of posts) {
    const hit = await searchCinemetaMovie(post.title, post.year);
    if (!hit?.id) continue;
    if (unique.has(hit.id)) continue;

    unique.set(hit.id, {
      id: hit.id,
      type: "movie",
      name: hit.name,
      poster: rpdbPosterUrl(hit.id, rpdbKey) || hit.poster,
      posterShape: "poster",
      releaseInfo: hit.releaseInfo,
    });
  }

  return {
    metas: Array.from(unique.values()).slice(0, 50),
  };
}

export async function buildMeta(id: string, rpdbKey?: string) {
  const meta = await getCinemetaMeta(id);
  if (!meta) {
    return { meta: null };
  }

  return {
    meta: {
      ...meta,
      poster: rpdbPosterUrl(id, rpdbKey) || meta.poster,
    },
  };
}
