export default function HomePage() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        padding: 24,
        maxWidth: 760,
        margin: "0 auto",
        lineHeight: 1.6,
      }}
    >
      <h1>Movie Leaks Catalog</h1>
      <p>
        A Stremio add-on that builds a movie catalog from <code>r/movieleaks</code>,
        enriches entries with Cinemeta, and optionally swaps posters with RPDB.
      </p>
      <p>
        Manifest: <a href="/manifest.json">/manifest.json</a>
      </p>
      <p>
        Configure: <a href="/configure">/configure</a>
      </p>
      <p>
        Example catalog route: <a href="/catalog/movie/movieleaks.json">/catalog/movie/movieleaks.json</a>
      </p>
    </main>
  );
}
