import { NextResponse } from "next/server";

import { saveApplicantEmailLead } from "@/lib/access-store";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = String(body.email || "").trim().toLowerCase();

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
    }

    await saveApplicantEmailLead(email);

    return NextResponse.json({ message: "Email saved." });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Unable to save your email right now. Please try again.",
      },
      { status: 503 },
    );
  }
}
