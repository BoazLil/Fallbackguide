import { isBackofficeAuthenticated, isBackofficeConfigured } from "@/lib/backoffice-auth";

import { loginAction } from "../actions";

export const dynamic = "force-dynamic";

type BackofficeLoginPageProps = {
  searchParams?: {
    error?: string;
  };
};

export default async function BackofficeLoginPage({ searchParams }: BackofficeLoginPageProps) {
  const configured = isBackofficeConfigured();
  const authenticated = await isBackofficeAuthenticated();
  const hasError = searchParams?.error === "1";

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
          <p>Use the shared backoffice password from the environment settings for this project.</p>
          {!configured ? (
            <p className="quiz-message error">
              Backoffice auth is not configured yet. Set `ARKONE_BACKOFFICE_PASSWORD` and
              `ARKONE_BACKOFFICE_SESSION_SECRET` first.
            </p>
          ) : null}
          {hasError ? <p className="quiz-message error">Incorrect password.</p> : null}
          <form action={loginAction} className="backoffice-login-form">
            <label>
              Password
              <input name="password" required type="password" />
            </label>
            <button className="btn primary" disabled={!configured} type="submit">
              Sign in
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
