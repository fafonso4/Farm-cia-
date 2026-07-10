import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { seoSettings } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { isAdminOrManager } from "@/lib/permissions";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const settings = await db.select().from(seoSettings).orderBy(seoSettings.page);
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("SEO GET error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const allowed = await isAdminOrManager(session);
    if (!allowed) {
      return NextResponse.json({ error: "Sem permissão" }, { status: 403 });
    }

    const body = await req.json();
    const { page, title, description, keywords, ogTitle, ogDescription, ogImage, canonicalUrl, robots, structuredData } = body;

    if (!page || !title) {
      return NextResponse.json({ error: "Página e título são obrigatórios" }, { status: 400 });
    }

    const existing = await db.select({ id: seoSettings.id }).from(seoSettings).where(eq(seoSettings.page, page)).limit(1);

    if (existing.length > 0) {
      const [updated] = await db.update(seoSettings).set({
        title, description, keywords, ogTitle, ogDescription, ogImage, canonicalUrl, robots, structuredData,
        updatedAt: new Date(),
      }).where(eq(seoSettings.page, page)).returning();
      return NextResponse.json({ setting: updated });
    }

    const [created] = await db.insert(seoSettings).values({
      page, title, description, keywords, ogTitle, ogDescription, ogImage, canonicalUrl, robots, structuredData,
    }).returning();

    return NextResponse.json({ setting: created }, { status: 201 });
  } catch (error) {
    console.error("SEO POST error:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
