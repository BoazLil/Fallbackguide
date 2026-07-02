import { promises as fs } from "fs";
import path from "path";

export type AccessRequest = {
  name: string;
  email: string;
  useCase: string;
  createdAt: string;
};

const stateDir = path.join(process.cwd(), "state");
const storagePath = path.join(stateDir, "access-requests.json");
const supabaseUrl = process.env.ARKONE_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.ARKONE_SUPABASE_SERVICE_ROLE_KEY;
const supabaseTable = process.env.ARKONE_SUPABASE_TABLE || "pilot_requests";

async function ensureStateDir() {
  await fs.mkdir(stateDir, { recursive: true });
}

async function saveAccessRequestToSupabase(entry: AccessRequest) {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    return false;
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/${supabaseTable}`, {
    method: "POST",
    headers: {
      apikey: supabaseServiceRoleKey,
      Authorization: `Bearer ${supabaseServiceRoleKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify([
      {
        name: entry.name,
        email: entry.email,
        use_case: entry.useCase,
        created_at: entry.createdAt,
      },
    ]),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Supabase insert failed: ${details || response.statusText}`);
  }

  return true;
}

export async function saveAccessRequest(entry: AccessRequest) {
  const savedToSupabase = await saveAccessRequestToSupabase(entry);

  if (savedToSupabase) {
    return;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Lead capture is not configured for production yet.");
  }

  await ensureStateDir();

  let existing: AccessRequest[] = [];

  try {
    const raw = await fs.readFile(storagePath, "utf8");
    existing = JSON.parse(raw) as AccessRequest[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }
  }

  const deduped = existing.filter((item) => item.email.toLowerCase() !== entry.email.toLowerCase());
  deduped.unshift(entry);

  await fs.writeFile(storagePath, JSON.stringify(deduped, null, 2));
}
