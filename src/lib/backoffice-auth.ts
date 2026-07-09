import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const backofficeCookieName = "arkone_backoffice_session";

function getBackofficePassword() {
  return process.env.ARKONE_BACKOFFICE_PASSWORD || "";
}

function getSessionSecret() {
  return process.env.ARKONE_BACKOFFICE_SESSION_SECRET || "";
}

function buildSessionToken() {
  const password = getBackofficePassword();
  const secret = getSessionSecret();

  if (!password || !secret) {
    return "";
  }

  return createHmac("sha256", secret).update(password).digest("hex");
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
  return Boolean(getBackofficePassword() && getSessionSecret());
}

export async function isBackofficeAuthenticated() {
  const token = buildSessionToken();

  if (!token) {
    return false;
  }

  const cookieStore = await cookies();
  const current = cookieStore.get(backofficeCookieName)?.value || "";
  return safeEqual(current, token);
}

export async function requireBackofficeAuth() {
  if (!(await isBackofficeAuthenticated())) {
    redirect("/backoffice/login");
  }
}

export async function createBackofficeSession(password: string) {
  if (!isBackofficeConfigured()) {
    throw new Error("Backoffice auth is not configured yet.");
  }

  if (password !== getBackofficePassword()) {
    throw new Error("Incorrect password.");
  }

  const cookieStore = await cookies();
  cookieStore.set(backofficeCookieName, buildSessionToken(), {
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
