"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Retrofy() {
  const router = useRouter();
  const { url } = router.query;
  const [html, setHtml] = useState<string>("");

  useEffect(() => {
    if (!url || Array.isArray(url)) return;

    const fetchRetro = async () => {
      try {
        const base = process.env.NEXT_PUBLIC_BACKEND_URL!;
        const res = await fetch(`${base}/retrofy?url=${encodeURIComponent(url)}`);
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
        const text = await res.text();
        setHtml(text);
      } catch (err) {
        setHtml(`<pre style="color:red;">Error: ${String(err)}</pre>`);
      }
    };

    fetchRetro();
  }, [url]);

  return (
    <div
      className="min-h-screen bg-black text-white"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
