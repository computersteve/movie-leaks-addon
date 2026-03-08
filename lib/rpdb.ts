export function rpdbPosterUrl(imdbId: string, apiKey?: string) {
  if (!apiKey) return undefined;
  return `https://api.ratingposterdb.com/${apiKey}/imdb/poster-default/${imdbId}.jpg`;
}
