import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import bcrypt from "bcryptjs";
import twilio from "twilio";

export async function POST(req: NextRequest) {
  const { phone } = await req.json();
  if (!phone) return NextResponse.json({ error: "phone required" }, { status: 400 });

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const otpHash = await bcrypt.hash(otp, 10);
  const expiry = new Date(Date.now() + 5 * 60 * 1000);

  await prisma.user.upsert({
    where: { phone },
    update: { otpHash, otpExpiry: expiry },
    create: { phone, otpHash, otpExpiry: expiry },
  });

  try {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_FROM_NUMBER;
    if (!sid || !token || !from) throw new Error("Twilio not configured");
    const client = twilio(sid, token);
    await client.messages.create({
      from,
      to: phone.startsWith("+") ? phone : `+91${phone}`,
      body: `Your verification code is ${otp}. It expires in 5 minutes.`,
    });
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      return NextResponse.json({ success: true, dev_otp: otp, note: "Twilio not configured; returning OTP in dev." });
    }
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}


