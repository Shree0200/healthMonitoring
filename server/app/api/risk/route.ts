import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

export async function GET() {
  // Simple aggregation: count cases by area if location was stored; using placeholder as schema lacks precise geo.
  const sources = await prisma.waterSource.findMany();
  return NextResponse.json({ sources });
}

export async function POST(req: NextRequest) {
  const { name, lat, lng, status, notes } = await req.json();
  if (!name || lat === undefined || lng === undefined) return NextResponse.json({ error: "missing" }, { status: 400 });
  const src = await prisma.waterSource.create({ data: { name, lat, lng, status, notes } });
  return NextResponse.json(src);
}


