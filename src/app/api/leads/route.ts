import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const ALLOWED_CITIES = ["La Paz", "Cochabamba"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: { email?: unknown; city?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Cuerpo de la petición inválido." },
      { status: 400 }
    );
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const city = typeof body.city === "string" ? body.city.trim() : "";

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Por favor ingresa un correo válido." },
      { status: 400 }
    );
  }
  if (!ALLOWED_CITIES.includes(city)) {
    return NextResponse.json(
      { error: "Ciudad no válida. Próximamente en La Paz y Cochabamba." },
      { status: 400 }
    );
  }

  try {
    // upsert so re-submitting the same email+city is idempotent
    const lead = await db.lead.upsert({
      where: {
        email_city: { email, city },
      },
      update: {},
      create: { email, city },
    });

    return NextResponse.json(
      {
        ok: true,
        message: `Gracias! Te avisaremos cuando lleguemos a ${city}.`,
        id: lead.id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/leads] error:", err);
    return NextResponse.json(
      { error: "No pudimos registrar tu correo. Intenta de nuevo." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const counts = await db.lead.groupBy({
      by: ["city"],
      _count: { _all: true },
    });
    return NextResponse.json({
      ok: true,
      counts: counts.map((c) => ({ city: c.city, count: c._count._all })),
    });
  } catch (err) {
    console.error("[api/leads GET] error:", err);
    return NextResponse.json(
      { error: "No se pudieron obtener los conteos." },
      { status: 500 }
    );
  }
}
