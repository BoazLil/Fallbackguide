import { isBackofficeAuthenticated, isBackofficeConfigured } from "@/lib/backoffice-auth";

import { loginAction, requestOtpAction } from "../actions";

export const dynamic = "force-dynamic";

type BackofficeLoginPageProps = {
  searchParams?: Promise<{
    email?: string;
    error?: string;
    mail_error?: string;
    sent?: string;
  }>;
};

export default async function BackofficeLoginPage({ searchParams: pendingSearchParams }: BackofficeLoginPageProps) {
  const searchParams = await pendingSearchParams;
  const configured = isBackofficeConfigured();
  const authenticated = await isBackofficeAuthenticated();
  const email = String(searchParams?.email || "").trim().toLowerCase();
  const hasError = searchParams?.error === "1";
  const hasMailError = searchParams?.mail_error === "1";
  const sent = searchParams?.sent === "1";

  if (authenticated) {
    return (
      <main className="apply-page">
        <div className="wrap apply-wrap">
          <section className="apply-card backoffice-login-card">
            <div className="eyebrow">Backoffice</div>
            <h1>Already signed in.</h1>
            <p>Your review console is ready.</p>
            <a className="btn primary" href="/backoffice">
              Open backoffice
            </a>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="apply-page">
      <div className="wrap apply-wrap">
        <section className="apply-card backoffice-login-card">
          <div className="eyebrow">Backoffice</div>
          <h1>Internal review login</h1>
          <p>Use your approved email to request a one-time login code.</p>
          {!configured ? (
            <p className="quiz-message error">
              Backoffice auth is not configured yet. Set the Supabase URL, service-role key,
              session secret, and MailerSend first.
            </p>
          ) : null}
          {sent ? (
            <p className="quiz-message">
              If <strong>{email || "that email"}</strong> is approved, a one-time code has been sent.
            </p>
          ) : null}
          {hasMailError ? <p className="quiz-message error">Could not send login code right now.</p> : null}
          {hasError ? <p className="quiz-message error">Invalid or expired code.</p> : null}
          <form action={requestOtpAction} className="backoffice-login-form">
            <label>
              Email
              <input
                autoCapitalize="none"
                autoComplete="email"
                defaultValue={email}
                name="email"
                required
                type="email"
              />
            </label>
            <button className="btn primary" disabled={!configured} type="submit">
              Email me a code
            </button>
          </form>

          {sent ? (
            <form action={loginAction} className="backoffice-login-form">
              <input name="email" type="hidden" value={email} />
              <label>
                One-time code
                <input
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  maxLength={6}
                  name="otp"
                  pattern="[0-9]{6}"
                  required
                  type="text"
                />
              </label>
              <button className="btn primary" disabled={!configured} type="submit">
                Verify code
              </button>
            </form>
          ) : null}
        </section>
      </div>
    </main>
  );
}
