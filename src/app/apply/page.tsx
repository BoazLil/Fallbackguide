import Image from "next/image";

import { ApplicantQuizForm } from "@/components/applicant-quiz-form";

export const dynamic = "force-dynamic";

type ApplyPageProps = {
  searchParams?: {
    email?: string;
    platforms?: string;
  };
};

export default function ApplyPage({ searchParams }: ApplyPageProps) {
  const initialEmail = searchParams?.email || "";
  const initialPlatforms = searchParams?.platforms
    ? searchParams.platforms
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  return (
    <main className="apply-page">
      <div className="wrap apply-wrap">
        <a className="legal-back mono" href="/">
          ← Back to ttybot.com
        </a>
        <div className="apply-layout">
          <section className="apply-hero">
            <div className="eyebrow">Pilot intake</div>
            <h1>Tell us who you are before we send the build.</h1>
            <p>
              We review each request manually. Share how you plan to use ArkOne, what device you want
              it on, and a public social profile so we can qualify the right early users and send the
              correct offline iOS TestFlight or other install link.
            </p>
            <div className="apply-visual">
              <Image
                alt="ArkOne field continuity visual"
                height={920}
                priority={false}
                src="/generated/arkone-roadside-mutual-aid.jpg"
                width={1280}
              />
            </div>
          </section>

          <section className="apply-card">
            <ApplicantQuizForm initialEmail={initialEmail} initialPlatforms={initialPlatforms} />
          </section>
        </div>
      </div>
    </main>
  );
}
