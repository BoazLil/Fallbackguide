"use server";

import { redirect } from "next/navigation";

import { applicantStatuses, updateApplicantReview } from "@/lib/access-store";
import { clearBackofficeSession, createBackofficeSession, requestBackofficeOtp } from "@/lib/backoffice-auth";
import { isMailerConfigured, sendApplicantInviteEmail, sendApplicantUpdateEmail } from "@/lib/mailer";

export async function requestOtpAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();

  try {
    await requestBackofficeOtp(email);
  } catch {
    redirect(`/backoffice/login?mail_error=1&email=${encodeURIComponent(email)}`);
  }

  redirect(`/backoffice/login?sent=1&email=${encodeURIComponent(email)}`);
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const otp = String(formData.get("otp") || "").trim();

  try {
    await createBackofficeSession(email, otp);
  } catch {
    redirect(`/backoffice/login?error=1&sent=1&email=${encodeURIComponent(email)}`);
  }

  redirect("/backoffice");
}

export async function logoutAction() {
  await clearBackofficeSession();
  redirect("/backoffice/login");
}

export async function updateApplicantAction(formData: FormData) {
  const id = Number(formData.get("id") || 0);
  const status = String(formData.get("status") || "");
  const reviewNotes = String(formData.get("reviewNotes") || "");
  const inviteLink = String(formData.get("inviteLink") || "");
  const markInviteSent = formData.get("markInviteSent") === "yes";
  const email = String(formData.get("email") || "").trim();
  const fullName = String(formData.get("fullName") || "").trim();

  if (!id) {
    throw new Error("Missing applicant id.");
  }

  await updateApplicantReview({
    id,
    inviteLink,
    markInviteSent,
    reviewNotes,
    status: applicantStatuses.includes(status as (typeof applicantStatuses)[number])
      ? (status as (typeof applicantStatuses)[number])
      : undefined,
  });

  if (markInviteSent && inviteLink && email && fullName && isMailerConfigured()) {
    await sendApplicantInviteEmail({
      email,
      fullName,
      inviteLink,
    });
    redirect("/backoffice?mail=invite-sent");
  }

  redirect("/backoffice");
}

export async function sendApplicantUpdateAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const fullName = String(formData.get("fullName") || "").trim();
  const subject = String(formData.get("subject") || "").trim();
  const body = String(formData.get("body") || "").trim();

  if (!email || !subject || !body) {
    redirect("/backoffice?mail=missing");
  }

  if (!isMailerConfigured()) {
    redirect("/backoffice?mail=not-configured");
  }

  await sendApplicantUpdateEmail({
    body,
    email,
    fullName,
    subject,
  });

  redirect("/backoffice?mail=update-sent");
}
