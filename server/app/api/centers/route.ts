import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

export async function GET() {
  const centers = await prisma.healthCenter.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(centers);
}

export async function POST(req: NextRequest) {
  const { name, phone, type, lat, lng } = await req.json();
  if (!name || !type) return NextResponse.json({ error: "missing" }, { status: 400 });
  const center = await prisma.healthCenter.create({ data: { name, phone, type, lat, lng } });
  return NextResponse.json(center);
}


