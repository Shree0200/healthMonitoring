import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  const { phone, otp } = await req.json();
  if (!phone || !otp) return NextResponse.json({ error: "phone and otp required" }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { phone } });
  if (!user || !user.otpHash || !user.otpExpiry) return NextResponse.json({ error: "invalid" }, { status: 401 });
  if (user.otpExpiry < new Date()) return NextResponse.json({ error: "expired" }, { status: 401 });
  const ok = await bcrypt.compare(otp, user.otpHash);
  if (!ok) return NextResponse.json({ error: "invalid" }, { status: 401 });

  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET || "dev_secret", { expiresIn: "7d" });

  await prisma.session.create({ data: { userId: user.id, token, expiresAt: new Date(Date.now() + 7*24*60*60*1000) } });
  return NextResponse.json({ token, user: { id: user.id, role: user.role, phone: user.phone, name: user.name } });
}


