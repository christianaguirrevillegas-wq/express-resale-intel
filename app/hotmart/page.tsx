"use client";
import { useState } from "react";
import Link from "next/link";

export default function HotmartPage() {
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [error, setError] = useState("");

  async function analyze() {
    if (!transcript.trim()) return;
    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      const res = await fetch("/api/hotmart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setAnalysis(data.analysis);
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
            <h1 className="text-3xl font-bold">Analizador de Mentoría</h1>
            <p className="text-gray-400">Pega la transcripción, Claude hace el análisis</p>
          </div>
        </div>

        <div className="bg-emerald-900/20 border border-emerald-800 rounded-xl p-4 mb-6 text-sm text-emerald-300">
          <strong>¿Cómo obtener la transcripción?</strong> Usa Otter.ai mientras ves el video, o activa los subtítulos en Hotmart y copia el texto. Luego pégalo aquí.
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Transcripción de la mentoría
          </label>
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Pega aquí la transcripción completa del video..."
            rows={12}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
          />
          <p className="text-gray-600 text-xs mt-2">
            {transcript.length > 0 ? `${transcript.length} caracteres` : "Mínimo recomendado: 500 caracteres"}
          </p>
        </div>

        <button
          onClick={analyze}
          disabled={loading || !transcript.trim()}
          className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold py-4 px-6 rounded-xl transition-colors text-lg mb-6"
        >
          {loading ? "Analizando con Claude..." : "Analizar mentoría"}
        </button>

        {error && (
          <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 mb-6 text-red-300">
            {error}
          </div>
        )}

        {analysis && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-emerald-400 mb-4">Análisis Estratégico</h2>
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
