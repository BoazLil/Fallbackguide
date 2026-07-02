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
    };

    const name = body.name?.trim() || "";
    const email = body.email?.trim().toLowerCase() || "";
    const useCase = body.useCase?.trim() || "";

    if (!name || !email || !useCase) {
      return NextResponse.json(
        { message: "Please complete every field before requesting access." },
        { status: 400 },
      );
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
      message: "Request received. We'll contact you with pilot access and hardware options.",
    });
  } catch {
    return NextResponse.json(
      { message: "Pilot access intake is not configured yet. Please try again after setup." },
      { status: 503 },
    );
  }
}
