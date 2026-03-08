# Movie Leaks Catalog for Stremio

A Vercel-ready Stremio add-on that builds a catalog of leaked and upcoming movies from `r/movieleaks`, enriches the results with Cinemeta, and optionally swaps posters with RPDB.

## What it does

- Scrapes recent posts from `r/movieleaks`
- Extracts likely movie titles and release years from Reddit post titles
- Matches them against Cinemeta to get IMDb IDs and metadata
- Exposes a Stremio catalog and meta endpoint
- Supports optional RPDB posters through a manifest query parameter

## Routes

- `/manifest.json`
- `/catalog/movie/movieleaks.json`
- `/meta/movie/{imdbId}.json`
- `/configure`

## Local setup

```bash
npm install
npm run dev
```

Then open:

- `http://localhost:3000/manifest.json`
- `http://localhost:3000/catalog/movie/movieleaks.json`
- `http://localhost:3000/configure`

## Deploy to Vercel

1. Create a GitHub repository.
2. Upload these files.
3. Import the repository into Vercel.
4. Deploy.
5. Use the deployed manifest URL in Stremio.

Example:

```text
https://your-project.vercel.app/manifest.json
```

With RPDB:

```text
https://your-project.vercel.app/manifest.json?rpdbKey=YOUR_KEY
```

## Notes

- Reddit title parsing is heuristic, so some posts may not match perfectly.
- Cinemeta matching is also best-effort.
- This is a catalog/meta addon, not a streaming addon.
