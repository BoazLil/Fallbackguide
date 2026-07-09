import { NextResponse } from "next/server";

import { saveApplicant } from "@/lib/access-store";
import { sendApplicantReceiptEmail } from "@/lib/mailer";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidUrl(value: string) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      about?: string;
      deviceDetails?: string;
      email?: string;
      fullName?: string;
      location?: string;
      platforms?: string[];
      preparednessLevel?: string;
      primaryUseCase?: string;
      socialProfileUrl?: string;
    };

    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const socialProfileUrl = String(body.socialProfileUrl || "").trim();
    const location = String(body.location || "").trim();
    const preparednessLevel = String(body.preparednessLevel || "").trim();
    const about = String(body.about || "").trim();
    const primaryUseCase = String(body.primaryUseCase || "").trim();
    const deviceDetails = String(body.deviceDetails || "").trim();
    const platforms = Array.isArray(body.platforms)
      ? body.platforms.map((value) => String(value || "").trim()).filter(Boolean)
      : [];

    if (!fullName) {
      return NextResponse.json({ message: "Tell us your full name." }, { status: 400 });
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
    }

    if (!socialProfileUrl || !isValidUrl(socialProfileUrl)) {
      return NextResponse.json({ message: "Share a valid public social profile URL." }, { status: 400 });
    }

    if (!location || !preparednessLevel || !about || !primaryUseCase || !deviceDetails) {
      return NextResponse.json(
        { message: "Please complete the full intake form before submitting." },
        { status: 400 },
      );
    }

    if (!platforms.length) {
      return NextResponse.json({ message: "Choose at least one target platform." }, { status: 400 });
    }

    await saveApplicant({
      about,
      deviceDetails,
      email,
      fullName,
      location,
      platforms,
      preparednessLevel,
      primaryUseCase,
      socialProfileUrl,
    });

    try {
      await sendApplicantReceiptEmail({
        email,
        fullName,
        platforms,
      });
    } catch (error) {
      console.error("Applicant receipt email failed", error);
    }

    return NextResponse.json({
      message: "Application received. We’ll review it and send the right TestFlight or install link.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Applicant intake is not configured yet. Please try again after setup.",
      },
      { status: 503 },
    );
  }
}
