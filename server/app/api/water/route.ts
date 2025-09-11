import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

export async function GET() {
  const latest = await prisma.waterQuality.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return NextResponse.json(latest);
}

export async function POST(req: NextRequest) {
  const { ph, turbidity, bacteria, location, sourceId } = await req.json();
  if (ph === undefined || turbidity === undefined || !bacteria || !location) return NextResponse.json({ error: "missing" }, { status: 400 });
  const rec = await prisma.waterQuality.create({ data: { ph, turbidity, bacteria, location, sourceId } });
  return NextResponse.json(rec);
}


