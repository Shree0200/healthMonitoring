import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

export async function GET() {
  const items = await prisma.sensorReading.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  const { sourceId, ph, turbidity, chlorine } = await req.json();
  if (!sourceId) return NextResponse.json({ error: "sourceId required" }, { status: 400 });
  const item = await prisma.sensorReading.create({ data: { sourceId, ph, turbidity, chlorine } });
  return NextResponse.json(item);
}


