import { promises as fs } from "fs";
import path from "path";

export const applicantStatuses = ["new", "reviewing", "approved", "invited", "waitlisted", "rejected"] as const;

export type ApplicantStatus = (typeof applicantStatuses)[number];

export type ApplicantRecord = {
  about: string;
  createdAt: string;
  deviceDetails: string;
  email: string;
  fullName: string;
  id: number;
  inviteLink: string;
  inviteSentAt: string | null;
  location: string;
  platforms: string[];
  preparednessLevel: string;
  primaryUseCase: string;
  reviewNotes: string;
  socialProfileUrl: string;
  status: ApplicantStatus;
  updatedAt: string;
};

export type ApplicantInput = Omit<
  ApplicantRecord,
  "createdAt" | "id" | "inviteLink" | "inviteSentAt" | "reviewNotes" | "status" | "updatedAt"
>;

export type ApplicantReviewUpdate = {
  id: number;
  inviteLink?: string;
  markInviteSent?: boolean;
  reviewNotes?: string;
  status?: ApplicantStatus;
};

const stateDir = path.join(process.cwd(), "state");
const storagePath = path.join(stateDir, "applicants.json");
const supabaseUrl = process.env.FALLBACKGUIDE_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.FALLBACKGUIDE_SUPABASE_SERVICE_ROLE_KEY;
const supabaseTable = process.env.FALLBACKGUIDE_SUPABASE_TABLE || "pilot_requests";

function isConfiguredForSupabase() {
  return Boolean(supabaseUrl && supabaseServiceRoleKey);
}

function mapRowToApplicant(row: Record<string, unknown>): ApplicantRecord {
  return {
    about: String(row.about || ""),
    createdAt: String(row.created_at || new Date().toISOString()),
    deviceDetails: String(row.device_details || ""),
    email: String(row.email || "").toLowerCase(),
    fullName: String(row.full_name || row.name || ""),
    id: Number(row.id || 0),
    inviteLink: String(row.invite_link || ""),
    inviteSentAt: row.invite_sent_at ? String(row.invite_sent_at) : null,
    location: String(row.location || ""),
    platforms: Array.isArray(row.platforms) ? row.platforms.map((item) => String(item)) : [],
    preparednessLevel: String(row.preparedness_level || ""),
    primaryUseCase: String(row.primary_use_case || row.use_case || ""),
    reviewNotes: String(row.review_notes || ""),
    socialProfileUrl: String(row.social_profile_url || ""),
    status: normalizeStatus(row.status),
    updatedAt: String(row.updated_at || row.created_at || new Date().toISOString()),
  };
}

function mapApplicantToRow(entry: ApplicantRecord) {
  return {
    about: entry.about,
    created_at: entry.createdAt,
    device_details: entry.deviceDetails,
    email: entry.email,
    full_name: entry.fullName,
    id: entry.id,
    invite_link: entry.inviteLink,
    invite_sent_at: entry.inviteSentAt,
    location: entry.location,
    platforms: entry.platforms,
    preparedness_level: entry.preparednessLevel,
    primary_use_case: entry.primaryUseCase,
    review_notes: entry.reviewNotes,
    social_profile_url: entry.socialProfileUrl,
    status: entry.status,
    updated_at: entry.updatedAt,
  };
}

function normalizeStatus(value: unknown): ApplicantStatus {
  const normalized = String(value || "new").toLowerCase();
  return applicantStatuses.includes(normalized as ApplicantStatus) ? (normalized as ApplicantStatus) : "new";
}

function buildApplicantRecord(input: ApplicantInput, currentId: number): ApplicantRecord {
  const now = new Date().toISOString();

  return {
    about: input.about.trim(),
    createdAt: now,
    deviceDetails: input.deviceDetails.trim(),
    email: input.email.trim().toLowerCase(),
    fullName: input.fullName.trim(),
    id: currentId,
    inviteLink: "",
    inviteSentAt: null,
    location: input.location.trim(),
    platforms: input.platforms.map((item) => item.trim()).filter(Boolean),
    preparednessLevel: input.preparednessLevel.trim(),
    primaryUseCase: input.primaryUseCase.trim(),
    reviewNotes: "",
    socialProfileUrl: input.socialProfileUrl.trim(),
    status: "new",
    updatedAt: now,
  };
}

async function ensureStateDir() {
  await fs.mkdir(stateDir, { recursive: true });
}

async function readLocalApplicants() {
  try {
    const raw = await fs.readFile(storagePath, "utf8");
    const parsed = JSON.parse(raw) as ApplicantRecord[];
    return parsed.map((entry) => ({
      ...entry,
      status: normalizeStatus(entry.status),
    }));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeLocalApplicants(entries: ApplicantRecord[]) {
  await ensureStateDir();
  await fs.writeFile(storagePath, JSON.stringify(entries, null, 2));
}

async function supabaseRequest<T>(input: string, init?: RequestInit): Promise<T> {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error("Supabase is not configured.");
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/${input}`, {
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
    throw new Error(`Supabase request failed: ${details || response.statusText}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function hasSupabaseAccess() {
  return isConfiguredForSupabase();
}

export async function saveApplicant(input: ApplicantInput) {
  if (isConfiguredForSupabase()) {
    const rows = await supabaseRequest<Record<string, unknown>[]>(
      `${supabaseTable}?on_conflict=email&select=*`,
      {
        method: "POST",
        headers: {
          Prefer: "resolution=merge-duplicates,return=representation",
        },
        body: JSON.stringify([
          {
            about: input.about.trim(),
            device_details: input.deviceDetails.trim(),
            email: input.email.trim().toLowerCase(),
            full_name: input.fullName.trim(),
            location: input.location.trim(),
            platforms: input.platforms.map((item) => item.trim()).filter(Boolean),
            preparedness_level: input.preparednessLevel.trim(),
            primary_use_case: input.primaryUseCase.trim(),
            social_profile_url: input.socialProfileUrl.trim(),
          },
        ]),
      },
    );

    return mapRowToApplicant(rows[0] || {});
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Applicant intake is not configured for production yet.");
  }

  const existing = await readLocalApplicants();
  const nextId = existing[0]?.id ? Number(existing[0].id) + 1 : 1;
  const nextEntry = buildApplicantRecord(input, nextId);
  const deduped = existing.filter((item) => item.email !== nextEntry.email);

  deduped.unshift(nextEntry);
  await writeLocalApplicants(deduped);
  return nextEntry;
}

export async function saveApplicantEmailLead(email: string) {
  const normalizedEmail = email.trim().toLowerCase();

  if (isConfiguredForSupabase()) {
    const rows = await supabaseRequest<Record<string, unknown>[]>(
      `${supabaseTable}?on_conflict=email&select=*`,
      {
        method: "POST",
        headers: {
          Prefer: "resolution=merge-duplicates,return=representation",
        },
        body: JSON.stringify([
          {
            email: normalizedEmail,
          },
        ]),
      },
    );

    return mapRowToApplicant(rows[0] || {});
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Applicant intake is not configured for production yet.");
  }

  const existing = await readLocalApplicants();
  const existingEntry = existing.find((item) => item.email === normalizedEmail);

  if (existingEntry) {
    return existingEntry;
  }

  const nextId = existing[0]?.id ? Number(existing[0].id) + 1 : 1;
  const now = new Date().toISOString();
  const nextEntry: ApplicantRecord = {
    about: "",
    createdAt: now,
    deviceDetails: "",
    email: normalizedEmail,
    fullName: "",
    id: nextId,
    inviteLink: "",
    inviteSentAt: null,
    location: "",
    platforms: [],
    preparednessLevel: "",
    primaryUseCase: "",
    reviewNotes: "",
    socialProfileUrl: "",
    status: "new",
    updatedAt: now,
  };

  existing.unshift(nextEntry);
  await writeLocalApplicants(existing);
  return nextEntry;
}

export async function listApplicants(status?: ApplicantStatus) {
  if (isConfiguredForSupabase()) {
    const params = new URLSearchParams();
    params.set(
      "select",
      "id,full_name,email,social_profile_url,platforms,location,about,primary_use_case,device_details,preparedness_level,status,review_notes,invite_link,invite_sent_at,created_at,updated_at",
    );
    params.set("order", "created_at.desc");

    if (status) {
      params.set("status", `eq.${status}`);
    }

    const rows = await supabaseRequest<Record<string, unknown>[]>(`${supabaseTable}?${params.toString()}`);
    return rows.map(mapRowToApplicant);
  }

  const localApplicants = await readLocalApplicants();

  if (!status) {
    return localApplicants;
  }

  return localApplicants.filter((item) => item.status === status);
}

export async function updateApplicantReview(update: ApplicantReviewUpdate) {
  const nextStatus = update.status ? normalizeStatus(update.status) : undefined;
  const nextInviteSentAt = update.markInviteSent ? new Date().toISOString() : undefined;

  if (isConfiguredForSupabase()) {
    const rows = await supabaseRequest<Record<string, unknown>[]>(
      `${supabaseTable}?id=eq.${update.id}&select=*`,
      {
        method: "PATCH",
        headers: {
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          ...(update.inviteLink !== undefined ? { invite_link: update.inviteLink.trim() } : {}),
          ...(nextInviteSentAt ? { invite_sent_at: nextInviteSentAt } : {}),
          ...(update.reviewNotes !== undefined ? { review_notes: update.reviewNotes.trim() } : {}),
          ...(nextStatus ? { status: nextStatus } : {}),
          updated_at: new Date().toISOString(),
        }),
      },
    );

    return mapRowToApplicant(rows[0] || {});
  }

  const existing = await readLocalApplicants();
  const nextEntries = existing.map((entry) => {
    if (entry.id !== update.id) {
      return entry;
    }

    return {
      ...entry,
      inviteLink: update.inviteLink !== undefined ? update.inviteLink.trim() : entry.inviteLink,
      inviteSentAt: nextInviteSentAt || entry.inviteSentAt,
      reviewNotes: update.reviewNotes !== undefined ? update.reviewNotes.trim() : entry.reviewNotes,
      status: nextStatus || entry.status,
      updatedAt: new Date().toISOString(),
    };
  });

  await writeLocalApplicants(nextEntries);
  return nextEntries.find((item) => item.id === update.id) || null;
}
