export function extractMovieFromPostTitle(
  raw: string,
): { title: string; year?: number } | null {
  if (!raw) return null;

  let cleaned = raw
    .replace(/\[.*?\]/g, " ")
    .replace(/\(.*?trailer.*?\)/gi, " ")
    .replace(/\b(leak(ed)?|rumou?r|rumor|set photos?|promo|teaser|footage|clip)\b/gi, " ")
    .replace(/[_*]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const yearMatch = cleaned.match(/\b(19|20)\d{2}\b/);
  const year = yearMatch ? Number(yearMatch[0]) : undefined;

  if (yearMatch) {
    cleaned = cleaned.replace(yearMatch[0], " ");
  }

  cleaned = cleaned
    .replace(/^[\-:|\s]+|[\-:|\s]+$/g, "")
    .replace(/[-:|]\s*(official|first look|images?|poster|trailer)$/i, "")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length < 2) return null;

  return { title: cleaned, year };
}
