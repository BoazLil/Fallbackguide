import { createHmac, randomInt, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { isMailerConfigured, sendBackofficeOtpEmail } from "@/lib/mailer";

const backofficeCookieName = "fallbackguide_backoffice_session";
const backofficeAccessTable =
  process.env.FALLBACKGUIDE_BACKOFFICE_ACCESS_TABLE || "backoffice_access_list";
const backofficeOtpTable =
  process.env.FALLBACKGUIDE_BACKOFFICE_OTP_TABLE || "backoffice_login_otps";
const OTP_EXPIRY_MS = 10 * 60 * 1000;
const OTP_SEND_COOLDOWN_MS = 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

function getSupabaseUrl() {
  return process.env.FALLBACKGUIDE_SUPABASE_URL || "";
}

function getSupabaseServiceRoleKey() {
  return process.env.FALLBACKGUIDE_SUPABASE_SERVICE_ROLE_KEY || "";
}

function getSessionSecret() {
  return process.env.FALLBACKGUIDE_BACKOFFICE_SESSION_SECRET || "";
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function buildSessionSignature(email: string) {
  const secret = getSessionSecret();
  const normalizedEmail = normalizeEmail(email);

  if (!secret || !normalizedEmail) {
    return "";
  }

  return createHmac("sha256", secret).update(`backoffice-session:${normalizedEmail}`).digest("hex");
}

function buildOtpHash(email: string, code: string) {
  const secret = getSessionSecret();
  const normalizedEmail = normalizeEmail(email);
  const normalizedCode = code.trim();

  if (!secret || !normalizedEmail || !normalizedCode) {
    return "";
  }

  return createHmac("sha256", secret).update(`backoffice-otp:${normalizedEmail}:${normalizedCode}`).digest("hex");
}

function generateOtpCode() {
  return String(randomInt(100000, 1000000));
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

export function isBackofficeConfigured() {
  return Boolean(
    getSessionSecret() && getSupabaseUrl() && getSupabaseServiceRoleKey() && isMailerConfigured(),
  );
}

async function supabaseRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const supabaseUrl = getSupabaseUrl();
  const supabaseServiceRoleKey = getSupabaseServiceRoleKey();

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error("Backoffice auth is not configured yet.");
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: supabaseServiceRoleKey,
      Authorization: `Bearer ${supabaseServiceRoleKey}`,
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Backoffice auth request failed: ${details || response.statusText}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function getWhitelistedEmail(email: string) {
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail) {
    return null;
  }

  const params = new URLSearchParams();
  params.set("select", "email");
  params.set("email", `eq.${normalizedEmail}`);
  params.set("limit", "1");

  const rows = await supabaseRequest<Array<{ email?: string }>>(
    `${backofficeAccessTable}?${params.toString()}`,
    { cache: "no-store" },
  );

  return normalizeEmail(rows[0]?.email || "");
}

type BackofficeOtpRow = {
  attempts?: number;
  code_hash?: string;
  created_at?: string;
  email?: string;
  expires_at?: string;
  last_sent_at?: string;
  used_at?: string | null;
};

async function getOtpRow(email: string) {
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail) {
    return null;
  }

  const params = new URLSearchParams();
  params.set("select", "email,code_hash,expires_at,used_at");
  params.set("email", `eq.${normalizedEmail}`);
  params.set("limit", "1");

  const rows = await supabaseRequest<BackofficeOtpRow[]>(
    `${backofficeOtpTable}?${params.toString()}`,
    { cache: "no-store" },
  );

  return rows[0] || null;
}

export async function isBackofficeAuthenticated() {
  const cookieStore = await cookies();
  const current = cookieStore.get(backofficeCookieName)?.value || "";
  const separatorIndex = current.lastIndexOf(".");
  const email = separatorIndex >= 0 ? current.slice(0, separatorIndex) : "";
  const signature = separatorIndex >= 0 ? current.slice(separatorIndex + 1) : "";
  const normalizedEmail = normalizeEmail(email);
  const expectedSignature = buildSessionSignature(normalizedEmail);

  if (!normalizedEmail || !signature || !expectedSignature || !safeEqual(signature, expectedSignature)) {
    return false;
  }

  const whitelistedEmail = await getWhitelistedEmail(normalizedEmail);
  return Boolean(whitelistedEmail && safeEqual(whitelistedEmail, normalizedEmail));
}

export async function requireBackofficeAuth() {
  if (!(await isBackofficeAuthenticated())) {
    redirect("/backoffice/login");
  }
}

export async function requestBackofficeOtp(email: string) {
  if (!isBackofficeConfigured()) {
    throw new Error("Backoffice auth is not configured yet.");
  }

  const normalizedEmail = normalizeEmail(email);
  const whitelistedEmail = await getWhitelistedEmail(normalizedEmail);

  if (!whitelistedEmail || !safeEqual(whitelistedEmail, normalizedEmail)) {
    return false;
  }

  const existingOtp = await getOtpRow(normalizedEmail);
  const lastSentAt = existingOtp?.last_sent_at ? new Date(existingOtp.last_sent_at).getTime() : 0;
  if (lastSentAt && !Number.isNaN(lastSentAt) && Date.now() - lastSentAt < OTP_SEND_COOLDOWN_MS) {
    throw new Error("Please wait before requesting another code.");
  }

  const code = generateOtpCode();
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MS).toISOString();

  await supabaseRequest(
    `${backofficeOtpTable}?on_conflict=email`,
    {
      method: "POST",
      headers: {
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify([
        {
          email: normalizedEmail,
          attempts: 0,
          code_hash: buildOtpHash(normalizedEmail, code),
          created_at: now,
          expires_at: expiresAt,
          last_sent_at: now,
          used_at: null,
        },
      ]),
    },
  );

  await sendBackofficeOtpEmail({
    code,
    email: normalizedEmail,
  });

  return true;
}

export async function createBackofficeSession(email: string, otp: string) {
  if (!isBackofficeConfigured()) {
    throw new Error("Backoffice auth is not configured yet.");
  }

  const normalizedEmail = normalizeEmail(email);
  const normalizedOtp = otp.trim();
  const whitelistedEmail = await getWhitelistedEmail(normalizedEmail);

  if (!whitelistedEmail || !safeEqual(whitelistedEmail, normalizedEmail)) {
    throw new Error("Invalid or expired code.");
  }

  const otpRow = await getOtpRow(normalizedEmail);
  const expectedHash = buildOtpHash(normalizedEmail, normalizedOtp);
  const expiresAt = otpRow?.expires_at ? new Date(otpRow.expires_at).getTime() : 0;
  const isExpired = !expiresAt || Number.isNaN(expiresAt) || expiresAt < Date.now();
  const attempts = Number(otpRow?.attempts || 0);

  if (!otpRow?.code_hash || !expectedHash || otpRow.used_at || isExpired) {
    throw new Error("Invalid or expired code.");
  }

  if (attempts >= MAX_OTP_ATTEMPTS) {
    throw new Error("Too many attempts. Please request a new code.");
  }

  if (!safeEqual(otpRow.code_hash, expectedHash)) {
    const params = new URLSearchParams();
    params.set("email", `eq.${normalizedEmail}`);

    await supabaseRequest(
      `${backofficeOtpTable}?${params.toString()}`,
      {
        method: "PATCH",
        headers: {
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          attempts: attempts + 1,
        }),
      },
    );

    throw new Error("Invalid or expired code.");
  }

  const params = new URLSearchParams();
  params.set("email", `eq.${normalizedEmail}`);

  await supabaseRequest(
    `${backofficeOtpTable}?${params.toString()}`,
    {
      method: "PATCH",
      headers: {
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        attempts: attempts + 1,
        used_at: new Date().toISOString(),
      }),
    },
  );

  const cookieStore = await cookies();
  cookieStore.set(backofficeCookieName, `${normalizedEmail}.${buildSessionSignature(normalizedEmail)}`, {
    httpOnly: true,
    maxAge: 60 * 60 * 12,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearBackofficeSession() {
  const cookieStore = await cookies();
  cookieStore.set(backofficeCookieName, "", {
    expires: new Date(0),
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}
