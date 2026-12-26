// Use the current tab only. Never put applicant details in a destination URL.
const key = "application-prefill";

export function rememberApplicationEmail(email: string) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ email, expires: Date.now() + 120000 }));
  } catch { /* A private browser may require re-entry on the next screen. */ }
}

export function consumeApplicationEmail(): string {
  try {
    const raw = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    if (raw) {
      const entry = JSON.parse(raw);
      if (typeof entry.email === "string" && entry.expires > Date.now()) return entry.email;
    }
  } catch { /* Leave the form usable if storage is blocked. */ }
  return "";
}
