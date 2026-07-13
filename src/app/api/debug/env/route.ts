import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    cwd: process.cwd(),
    jwtSecret: process.env.JWT_SECRET || null,
    nodeEnv: process.env.NODE_ENV || null,
    databaseUrl: process.env.DATABASE_URL || null,
    nextPublicApiUrl: process.env.NEXT_PUBLIC_API_URL || null,
  });
}
