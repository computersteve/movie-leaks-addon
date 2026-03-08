export type RedditMovieCandidate = {
  redditId: string;
  postTitle: string;
  permalink: string;
  createdUtc: number;
  score: number;
  title: string;
  year?: number;
};

export type CinemetaMetaPreview = {
  id: string;
  type: "movie";
  name: string;
  poster?: string;
  posterShape?: "poster" | "square" | "landscape";
  releaseInfo?: string;
};

export type CinemetaMeta = CinemetaMetaPreview & {
  description?: string;
  background?: string;
  imdbRating?: string;
  runtime?: string;
  genres?: string[];
  director?: string[];
  cast?: string[];
  releaseInfo?: string;
  videos?: Array<{
    id: string;
    title: string;
    released?: string;
    overview?: string;
    thumbnail?: string;
  }>;
};
