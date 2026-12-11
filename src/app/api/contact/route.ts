import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const service = typeof body.service === "string" ? body.service.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
        !service || service.length > 100 || message.length < 10 || message.length > 5000) {
      return NextResponse.json({ error: "Please provide valid enquiry details." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !recipient || !sender) {
      return NextResponse.json({ error: "Contact service is not configured." }, { status: 503 });
    }

    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: email,
      subject: `New Ojas Tech Studio enquiry — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`,
    });
    if (result.error) return NextResponse.json({ error: "Unable to send enquiry." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
