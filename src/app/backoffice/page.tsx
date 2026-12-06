import { applicantStatuses, listApplicants } from "@/lib/access-store";
import { hasSupabaseAccess } from "@/lib/access-store";
import { requireBackofficeAuth } from "@/lib/backoffice-auth";
import { isMailerConfigured } from "@/lib/mailer";

import { logoutAction, sendApplicantUpdateAction, updateApplicantAction } from "./actions";

export const dynamic = "force-dynamic";

const statusOptions = ["all", ...applicantStatuses] as const;

type BackofficePageProps = {
  searchParams?: Promise<{
    mail?: string;
    status?: string;
  }>;
};

export default async function BackofficePage({ searchParams: pendingSearchParams }: BackofficePageProps) {
  const searchParams = await pendingSearchParams;
  await requireBackofficeAuth();

  const selectedStatus = statusOptions.includes((searchParams?.status || "all") as (typeof statusOptions)[number])
    ? (searchParams?.status || "all")
    : "all";
  const allApplicants = await listApplicants();
  const mailState = searchParams?.mail || "";
  const applicants =
    selectedStatus === "all"
      ? allApplicants
      : allApplicants.filter((item) => item.status === selectedStatus);

  const counts = applicantStatuses.reduce<Record<string, number>>((accumulator, status) => {
    accumulator[status] = allApplicants.filter((item) => item.status === status).length;
    return accumulator;
  }, {});

  return (
    <main className="backoffice-page">
      <div className="wrap backoffice-wrap">
        <section className="backoffice-top">
          <div>
            <div className="eyebrow">Internal review</div>
            <h1>FallbackGuide applicant backoffice</h1>
            <p>
              Review early applicants, capture notes, and store the install path you send to each person.
            </p>
            <p className="mono backoffice-meta">
              Storage: {hasSupabaseAccess() ? "Supabase live" : "Local development fallback"}
            </p>
            <p className="mono backoffice-meta">
              Email: {isMailerConfigured() ? "MailerSend configured" : "MailerSend not configured"}
            </p>
          </div>
          <form action={logoutAction}>
            <button className="btn" type="submit">
              Sign out
            </button>
          </form>
        </section>

        {mailState ? (
          <p className={`quiz-message ${mailState.includes("missing") || mailState.includes("not-configured") ? "error" : ""}`}>
            {mailState === "invite-sent" ? "Invite email sent." : null}
            {mailState === "update-sent" ? "Update email sent." : null}
            {mailState === "missing" ? "Email subject/body were missing." : null}
            {mailState === "not-configured" ? "MailerSend is not configured yet." : null}
          </p>
        ) : null}

        <section className="backoffice-stats">
          <article>
            <strong>{applicants.length}</strong>
            <span>visible applicants</span>
          </article>
          {applicantStatuses.map((status) => (
            <article key={status}>
              <strong>{counts[status] || 0}</strong>
              <span>{status}</span>
            </article>
          ))}
        </section>

        <nav className="backoffice-filters">
          {statusOptions.map((status) => {
            const href = status === "all" ? "/backoffice" : `/backoffice?status=${status}`;
            const active = selectedStatus === status;

            return (
              <a className={`quiz-chip ${active ? "selected" : ""}`} href={href} key={status}>
                {status}
              </a>
            );
          })}
        </nav>

        <section className="backoffice-list">
          {applicants.map((applicant) => (
            <article className="backoffice-card" key={applicant.id}>
              <div className="backoffice-card-head">
                <div>
                  <h2>{applicant.fullName}</h2>
                  <p className="mono">
                    {applicant.email} · {applicant.location}
                  </p>
                </div>
                <span className={`backoffice-status status-${applicant.status}`}>{applicant.status}</span>
              </div>

              <div className="backoffice-details">
                <p>
                  <strong>Platforms:</strong> {applicant.platforms.join(", ") || "None selected"}
                </p>
                <p>
                  <strong>Preparedness:</strong> {applicant.preparednessLevel}
                </p>
                <p>
                  <strong>Social:</strong>{" "}
                  <a href={applicant.socialProfileUrl} rel="noreferrer" target="_blank">
                    {applicant.socialProfileUrl}
                  </a>
                </p>
                <p>
                  <strong>About:</strong> {applicant.about}
                </p>
                <p>
                  <strong>Use case:</strong> {applicant.primaryUseCase}
                </p>
                <p>
                  <strong>Devices:</strong> {applicant.deviceDetails}
                </p>
                <p className="mono">
                  Applied {new Date(applicant.createdAt).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>

              <form action={updateApplicantAction} className="backoffice-review-form">
                <input name="id" type="hidden" value={String(applicant.id)} />
                <input name="email" type="hidden" value={applicant.email} />
                <input name="fullName" type="hidden" value={applicant.fullName} />

                <div className="quiz-grid">
                  <label>
                    Status
                    <select defaultValue={applicant.status} name="status">
                      {applicantStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Invite link
                    <input
                      defaultValue={applicant.inviteLink}
                      name="inviteLink"
                      placeholder="https://testflight.apple.com/join/..."
                      type="url"
                    />
                  </label>
                </div>

                <label>
                  Internal notes
                  <textarea defaultValue={applicant.reviewNotes} name="reviewNotes" rows={4} />
                </label>

                <label className="backoffice-checkbox">
                  <input name="markInviteSent" type="checkbox" value="yes" />
                  Mark invite sent now
                  {applicant.inviteSentAt ? (
                    <span className="mono">Previously sent {new Date(applicant.inviteSentAt).toLocaleString()}</span>
                  ) : null}
                </label>

                <button className="btn primary" type="submit">
                  Save review
                </button>
              </form>

              <form action={sendApplicantUpdateAction} className="backoffice-review-form backoffice-email-form">
                <input name="email" type="hidden" value={applicant.email} />
                <input name="fullName" type="hidden" value={applicant.fullName} />
                <label>
                  Update email subject
                  <input defaultValue={`FallbackGuide update for ${applicant.fullName}`} name="subject" type="text" />
                </label>
                <label>
                  Update email body
                  <textarea
                    defaultValue={`We’re reviewing your FallbackGuide application and will share more soon.`}
                    name="body"
                    rows={4}
                  />
                </label>
                <button className="btn" type="submit">
                  Send update email
                </button>
              </form>
            </article>
          ))}

          {!applicants.length ? (
            <article className="backoffice-card empty">
              <h2>No applicants yet</h2>
              <p>Once people submit the qualification form, they’ll appear here.</p>
            </article>
          ) : null}
        </section>
      </div>
    </main>
  );
}
