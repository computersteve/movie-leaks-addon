"use client";

import { useMemo, useState } from "react";

export default function ConfigurePage() {
  const [rpdbKey, setRpdbKey] = useState("");

  const installUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    const url = new URL(`${window.location.origin}/manifest.json`);
    if (rpdbKey.trim()) {
      url.searchParams.set("rpdbKey", rpdbKey.trim());
    }
    return url.toString();
  }, [rpdbKey]);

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
      <h1>Configure Movie Leaks Catalog</h1>
      <p>Paste an RPDB API key if you want rating posters. Leave it blank to use Cinemeta posters.</p>

      <input
        value={rpdbKey}
        onChange={(e) => setRpdbKey(e.target.value)}
        placeholder="Optional RPDB API key"
        style={{ width: "100%", padding: 12, margin: "12px 0", fontSize: 16 }}
      />

      <p>
        <strong>Install URL</strong>
      </p>
      <code style={{ display: "block", wordBreak: "break-all" }}>{installUrl}</code>

      <p style={{ marginTop: 20 }}>
        <a href={installUrl || "/manifest.json"}>Install in Stremio</a>
      </p>
    </main>
  );
}
