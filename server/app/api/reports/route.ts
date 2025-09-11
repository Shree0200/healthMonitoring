import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { type, range } = await req.json();
  // Stubbed generation; integrate PDF/Excel later
  const url = `/api/reports/download?type=${encodeURIComponent(type || "custom")}`;
  return NextResponse.json({ status: "queued", url });
}

export async function GET() {
  // List recent generated reports (stub)
  return NextResponse.json([{ id: 1, title: "Weekly Outbreak Analysis", createdAt: new Date().toISOString() }]);
}


