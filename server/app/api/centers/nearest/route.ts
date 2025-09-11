import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

function toRad(value: number) {
  return (value * Math.PI) / 180;
}

function haversine(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const latParam = searchParams.get("lat");
  const lngParam = searchParams.get("lng");
  if (!latParam || !lngParam) {
    return NextResponse.json({ error: "lat and lng required" }, { status: 400 });
  }
  const lat = parseFloat(latParam);
  const lng = parseFloat(lngParam);

  const centers = await prisma.healthCenter.findMany({});
  const withCoords = centers.filter((c) => typeof c.lat === "number" && typeof c.lng === "number");
  if (withCoords.length === 0) return NextResponse.json({ error: "no centers with coordinates" }, { status: 404 });

  let best = withCoords[0];
  let bestDist = haversine(lat, lng, best.lat as number, best.lng as number);
  for (let i = 1; i < withCoords.length; i++) {
    const c = withCoords[i];
    const d = haversine(lat, lng, c.lat as number, c.lng as number);
    if (d < bestDist) {
      best = c;
      bestDist = d;
    }
  }

  return NextResponse.json({ center: best, distanceKm: bestDist });
}


