import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

export async function GET() {
  const alerts = await prisma.alert.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return NextResponse.json(alerts);
}

export async function POST(req: NextRequest) {
  const { disease, message, area, severity, createdBy } = await req.json();
  if (!disease || !message) return NextResponse.json({ error: "missing fields" }, { status: 400 });
  const alert = await prisma.alert.create({ data: { disease, message, area, severity, createdBy } });
  return NextResponse.json(alert);
}


