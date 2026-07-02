import { NextResponse } from "next/server";
import { saveAccessRequest } from "@/lib/access-store";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      useCase?: string;
      platforms?: string[];
    };

    const platforms = Array.isArray(body.platforms)
      ? body.platforms
          .map((value) => String(value || "").trim())
          .filter(Boolean)
      : [];
    const name = body.name?.trim() || "TTYBOT website request";
    const email = body.email?.trim().toLowerCase() || "";
    const useCase = body.useCase?.trim() || (platforms.length ? `Platforms: ${platforms.join(", ")}` : "Website signup");

    if (!email) {
      return NextResponse.json({ message: "Please enter your email before requesting access." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
    }

    await saveAccessRequest({
      name,
      email,
      useCase,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      message: "Request logged. We'll send your platform link as soon as it opens.",
    });
  } catch {
    return NextResponse.json(
      { message: "Pilot access intake is not configured yet. Please try again after setup." },
      { status: 503 },
    );
  }
}
