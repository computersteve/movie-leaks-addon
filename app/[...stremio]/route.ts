import { NextRequest, NextResponse } from "next/server";
import { buildCatalog, buildMeta } from "@/lib/catalog";

function manifest(origin: string) {
  return {
    id: "com.stephen.movieleaks",
    version: "1.0.0",
    name: "Movie Leaks Catalog",
    description:
      "Catalog of leaked and upcoming movies from r/movieleaks with Cinemeta enrichment and optional RPDB poster support.",
    logo: `${origin}/icon.png`,
    background: `${origin}/bg.png`,
    types: ["movie"],
    resources: ["catalog", "meta"],
    idPrefixes: ["tt"],
    catalogs: [
      {
        type: "movie",
        id: "movieleaks",
        name: "Movie Leaks",
        extra: [],
      },
    ],
    behaviorHints: {
      configurable: true,
      configurationRequired: false,
    },
  };
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ stremio?: string[] }> },
) {
  const { origin, searchParams } = new URL(req.url);
  const rpdbKey = searchParams.get("rpdbKey") || undefined;
  const { stremio = [] } = await context.params;

  try {
    if (stremio.length === 1 && stremio[0] === "manifest.json") {
      return NextResponse.json(manifest(origin), {
        headers: {
          "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      });
    }

    if (stremio.length === 3 && stremio[0] === "catalog" && stremio[1] === "movie" && stremio[2] === "movieleaks.json") {
      const data = await buildCatalog(rpdbKey);
      return NextResponse.json(data, {
        headers: {
          "cache-control": "public, s-maxage=1800, stale-while-revalidate=86400",
        },
      });
    }

    if (stremio.length === 3 && stremio[0] === "meta" && stremio[1] === "movie" && stremio[2].endsWith(".json")) {
      const id = stremio[2].slice(0, -5);
      const data = await buildMeta(id, rpdbKey);
      return NextResponse.json(data, {
        headers: {
          "cache-control": "public, s-maxage=86400, stale-while-revalidate=604800",
        },
      });
    }

    return new NextResponse("Not found", { status: 404 });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error?.message || "Unexpected error",
      },
      { status: 500 },
    );
  }
}
