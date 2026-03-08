import { CinemetaMeta, CinemetaMetaPreview } from "@/lib/types";

const CINEMETA_BASE = "https://v3-cinemeta.strem.io";

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export async function searchCinemetaMovie(
  title: string,
  year?: number,
): Promise<CinemetaMetaPreview | null> {
  const res = await fetch(
    `${CINEMETA_BASE}/catalog/movie/top/search=${encodeURIComponent(title)}.json`,
    { next: { revalidate: 86400 } },
  );

  if (!res.ok) return null;

  const json = await res.json();
  const metas = Array.isArray(json?.metas) ? json.metas : [];
  if (!metas.length) return null;

  const wantedTitle = normalize(title);

  const scored = metas.map((item: any) => {
    let score = 0;
    const name = normalize(String(item?.name ?? ""));
    const releaseInfo = String(item?.releaseInfo ?? "");

    if (name === wantedTitle) score += 5;
    if (name.includes(wantedTitle) || wantedTitle.includes(name)) score += 2;
    if (year && releaseInfo.includes(String(year))) score += 3;

    return {
      id: String(item.id),
      type: "movie" as const,
      name: String(item.name),
      poster: item.poster ? String(item.poster) : undefined,
      posterShape: item.posterShape === "square" || item.posterShape === "landscape" ? item.posterShape : "poster",
      releaseInfo,
      _score: score,
    };
  });

  scored.sort((a, b) => b._score - a._score);
  const best = scored[0];
  if (!best) return null;

  const { _score, ...result } = best;
  return result;
}

export async function getCinemetaMeta(id: string): Promise<CinemetaMeta | null> {
  const res = await fetch(`${CINEMETA_BASE}/meta/movie/${id}.json`, {
    next: { revalidate: 86400 },
  });

  if (!res.ok) return null;

  const json = await res.json();
  return (json?.meta ?? null) as CinemetaMeta | null;
}
