import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic";

export async function POST(req: NextRequest) {
  try {
    const { transcript } = await req.json();

    if (!transcript) {
      return NextResponse.json({ error: "No hay transcripción" }, { status: 400 });
    }

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      system: `Eres MENTE MAESTRA, el analista estratégico de Christiana Aguirre, dueña de Express Resale.
      Express Resale vende al mayoreo: perfumes de diseñador, ropa Alo/Lululemon, Van Cleef, maquillaje y gorras a revendedores latinos en EEUU.
      Analiza mentoría de negocio y extrae lo que es directamente aplicable a Express Resale.`,
      messages: [
        {
          role: "user",
          content: `Analiza esta transcripción de mentoría y dame:

1. **Los 5 puntos más importantes** — lo que Christiana DEBE implementar ya
2. **Estrategias de ventas aplicables** — cómo aplican específicamente a Express Resale
3. **Errores comunes mencionados** — que debemos evitar
4. **Plan de acción** — 3 pasos concretos para esta semana
5. **Citas clave** — frases del mentor que valen la pena recordar

Transcripción:
${transcript}`,
        },
      ],
    });

    const analysis = message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Hotmart analysis error:", error);
    return NextResponse.json({ error: "Error al analizar la transcripción" }, { status: 500 });
  }
}
