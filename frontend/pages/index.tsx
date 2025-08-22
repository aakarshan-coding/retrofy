"use client";

import { useState } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const [url, setUrl] = useState<string>("https://example.com");
  const router = useRouter();

  const handleOpen = () => {
    if (!url) return;
    // Navigate to /retrofy with the url as query param
    router.push(`/retrofy?url=${encodeURIComponent(url)}`);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center p-6 gap-4">
      <h1 className="text-2xl font-bold">Retrofy Preview</h1>

      <div className="w-full max-w-2xl flex gap-2">
        <input
          className="flex-1 px-3 py-2 rounded bg-zinc-900 border border-zinc-700 outline-none"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          onClick={handleOpen}
          className="px-3 py-2 rounded bg-fuchsia-600 hover:bg-fuchsia-500"
        >
          Open
        </button>
      </div>
    </main>
  );
}
