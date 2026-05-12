import { NextRequest, NextResponse } from "next/server";
import { apify } from "@/lib/apify";
import { anthropic } from "@/lib/anthropic";

const HASHTAGS = [
  "revendedor",
  "revendedorlatino",
  "perfumesalmayor",
  "mayoreousa",
  "ropaalmayoreo",
  "revendedores",
  "ventasmayoreo",
];

export async function POST(req: NextRequest) {
  try {
    const { hashtags } = await req.json();
    const targets = hashtags?.length ? hashtags : HASHTAGS;

    const run = await apify.actor("apify/instagram-hashtag-scraper").call({
      hashtags: targets,
      resultsLimit: 30,
    });

    const { items } = await apify.dataset(run.defaultDatasetId).listItems();

    if (!items.length) {
      return NextResponse.json({ error: "No se encontraron resultados" }, { status: 404 });
    }

    const postsText = items
      .map((p: Record<string, unknown>) => {
        const caption = typeof p.caption === "string" ? p.caption : "";
        const likes = typeof p.likesCount === "number" ? p.likesCount : 0;
        const hashtags = Array.isArray(p.hashtags) ? (p.hashtags as string[]).join(", ") : "";
        return `Caption: ${caption}\nLikes: ${likes}\nHashtags: ${hashtags}`;
      })
      .join("\n---\n");

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2048,
      system: `Eres un analista de mercado especializado en revendedores latinos en Estados Unidos.
      Analyza posts de Instagram y extrae insights de negocio para Express Resale,
      una empresa que vende perfumes de diseñador, ropa Alo/Lululemon, Van Cleef, maquillaje y gorras al mayoreo.`,
      messages: [
        {
          role: "user",
          content: `Analiza estos posts de Instagram de revendedores latinos y dime:

1. **Productos más mencionados/vendidos** — lista con frecuencia
2. **Precios que están manejando** — rangos que mencionan
3. **Qué está generando más engagement** — posts con más likes
4. **Oportunidades para Express Resale** — qué están pidiendo que nosotros podemos ofrecer
5. **Palabras clave que usan** — para ads y contenido

Posts analizados:
${postsText}`,
        },
      ],
    });

    const analysis = message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({
      analysis,
      postsAnalyzed: items.length,
      hashtags: targets,
    });
  } catch (error) {
    console.error("Instagram analysis error:", error);
    return NextResponse.json({ error: "Error al analizar Instagram" }, { status: 500 });
  }
}
