import Image from "next/image";

import { ApplicantQuizForm } from "@/components/applicant-quiz-form";

export const dynamic = "force-dynamic";

type ApplyPageProps = {
  searchParams?: Promise<{
    email?: string;
    platforms?: string;
  }>;
};

export default async function ApplyPage({ searchParams: pendingSearchParams }: ApplyPageProps) {
  const searchParams = await pendingSearchParams;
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
          ← Back to fallbackguide.com
        </a>
        <div className="apply-layout">
          <section className="apply-hero">
            <div className="eyebrow">Early access intake</div>
            <h1>Tell us who you are before we send the build.</h1>
            <p>
              We review each request manually. Share how you plan to use FallbackGuide, what device
              you want it on, and a public social profile so we can qualify the right early users and
              send the correct offline install path.
            </p>
            <div className="apply-visual">
              <Image
                alt="FallbackGuide field continuity visual"
                height={920}
                priority={false}
                src="/generated/fallbackguide-roadside-mutual-aid.jpg"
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
