"use client";
import { useState } from "react";
import Link from "next/link";

const DEFAULT_HASHTAGS = [
  "revendedor",
  "revendedorlatino",
  "perfumesalmayor",
  "mayoreousa",
  "ropaalmayoreo",
];

export default function InstagramPage() {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [postsCount, setPostsCount] = useState(0);
  const [error, setError] = useState("");
  const [customHashtags, setCustomHashtags] = useState("");

  async function analyze() {
    setLoading(true);
    setError("");
    setAnalysis("");

    const hashtags = customHashtags.trim()
      ? customHashtags.split(",").map((h) => h.trim().replace("#", ""))
      : DEFAULT_HASHTAGS;

    try {
      const res = await fetch("/api/instagram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hashtags }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setAnalysis(data.analysis);
      setPostsCount(data.postsAnalyzed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-gray-500 hover:text-white transition-colors">← Volver</Link>
          <div>
            <h1 className="text-3xl font-bold">Instagram Intel</h1>
            <p className="text-gray-400">Análisis de revendedores latinos</p>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Hashtags a analizar (separados por coma) — deja vacío para usar los predeterminados
          </label>
          <input
            type="text"
            value={customHashtags}
            onChange={(e) => setCustomHashtags(e.target.value)}
            placeholder="#revendedor, #perfumesalmayor, #mayoreousa..."
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {DEFAULT_HASHTAGS.map((h) => (
              <span key={h} className="bg-gray-800 text-gray-400 text-xs px-3 py-1 rounded-full">
                #{h}
              </span>
            ))}
            <span className="text-gray-600 text-xs py-1">← predeterminados</span>
          </div>
        </div>

        <button
          onClick={analyze}
          disabled={loading}
          className="w-full bg-violet-600 hover:bg-violet-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold py-4 px-6 rounded-xl transition-colors text-lg mb-6"
        >
          {loading ? "Analizando Instagram... esto toma 1-2 minutos" : "Analizar ahora"}
        </button>

        {error && (
          <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 mb-6 text-red-300">
            {error}
          </div>
        )}

        {loading && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
            <div className="animate-pulse">
              <div className="text-4xl mb-4">🔍</div>
              <p className="text-gray-400">Scrapeando Instagram y analizando con Claude...</p>
            </div>
          </div>
        )}

        {analysis && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-violet-400">Análisis Completado</h2>
              <span className="bg-gray-800 text-gray-400 text-sm px-3 py-1 rounded-full">
                {postsCount} posts analizados
              </span>
            </div>
            <div className="prose prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-gray-300 font-sans leading-relaxed text-sm">
                {analysis}
              </pre>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
