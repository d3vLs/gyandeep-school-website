import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const type = body.type === "admission" ? "admission" : "contact";
    const studentClass =
      typeof body.studentClass === "string" ? body.studentClass.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Please provide your name and mobile number." },
        { status: 400 }
      );
    }

    // Future upgrade: forward via Resend / Nodemailer or persist to PostgreSQL/Supabase
    console.info("[SchoolWebsite Enquiry]", {
      type,
      name,
      phone,
      email,
      studentClass,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message:
        type === "admission"
          ? "Thank you! Your admission enquiry has been submitted. Our school office will contact you shortly."
          : "Thank you for contacting Gyan Deep Public School. We will get back to you soon.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
