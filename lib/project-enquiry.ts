export const PROJECT_TYPES = [
  { value: "new-website", label: "New website build" },
  { value: "upgrade", label: "Upgrade existing site" },
  { value: "web-app", label: "Custom web app" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export type ProjectTypeValue = (typeof PROJECT_TYPES)[number]["value"];

export type ProjectEnquiryInput = {
  name: string;
  email: string;
  business: string;
  projectType: ProjectTypeValue | "";
  website: string;
  timeline: string;
  message: string;
  /** Honeypot — must stay empty. */
  company: string;
};

export type ProjectEnquiry = {
  id: string;
  name: string;
  email: string;
  business: string;
  projectType: ProjectTypeValue;
  projectTypeLabel: string;
  website: string;
  timeline: string;
  message: string;
  submittedAt: string;
};

export type ProjectEnquiryValidation =
  | { ok: true; data: Omit<ProjectEnquiry, "id" | "submittedAt">; honeypot: false }
  | { ok: true; honeypot: true }
  | { ok: false; message: string; field?: keyof ProjectEnquiryInput };

const LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  business: { max: 120 },
  website: { max: 200 },
  timeline: { max: 80 },
  message: { min: 20, max: 4000 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PROJECT_TYPE_VALUES = new Set<string>(PROJECT_TYPES.map((item) => item.value));

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function projectTypeLabel(value: ProjectTypeValue) {
  return PROJECT_TYPES.find((item) => item.value === value)?.label ?? value;
}

function looksLikeUrl(value: string) {
  if (!value) return true;
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    return Boolean(url.hostname.includes("."));
  } catch {
    return false;
  }
}

export function parseProjectEnquiryPayload(
  payload: unknown,
): ProjectEnquiryValidation {
  if (!payload || typeof payload !== "object") {
    return { ok: false, message: "Please send a valid project brief." };
  }

  const body = payload as Record<string, unknown>;
  const company = getString(body.company);

  // Silent honeypot success — bots get a fake OK, humans never see this field.
  if (company) {
    return { ok: true, honeypot: true };
  }

  const name = getString(body.name);
  const email = getString(body.email).toLowerCase();
  const business = getString(body.business);
  const projectTypeRaw = getString(body.projectType);
  const website = getString(body.website);
  const timeline = getString(body.timeline);
  const message = getString(body.message);

  if (name.length < LIMITS.name.min || name.length > LIMITS.name.max) {
    return {
      ok: false,
      message: "Please enter your name.",
      field: "name",
    };
  }

  if (!email || email.length > LIMITS.email.max || !EMAIL_RE.test(email)) {
    return {
      ok: false,
      message: "Please use a valid email address.",
      field: "email",
    };
  }

  if (business.length > LIMITS.business.max) {
    return {
      ok: false,
      message: "Business name is a bit too long.",
      field: "business",
    };
  }

  if (!PROJECT_TYPE_VALUES.has(projectTypeRaw)) {
    return {
      ok: false,
      message: "Please choose a project type.",
      field: "projectType",
    };
  }

  const projectType = projectTypeRaw as ProjectTypeValue;

  if (website.length > LIMITS.website.max || !looksLikeUrl(website)) {
    return {
      ok: false,
      message: "Please enter a valid website URL, or leave it blank.",
      field: "website",
    };
  }

  if (timeline.length > LIMITS.timeline.max) {
    return {
      ok: false,
      message: "Timeline is a bit too long.",
      field: "timeline",
    };
  }

  if (message.length < LIMITS.message.min) {
    return {
      ok: false,
      message: "Add a little more about what you need (at least a short paragraph).",
      field: "message",
    };
  }

  if (message.length > LIMITS.message.max) {
    return {
      ok: false,
      message: "That brief is a bit long. Trim it, or email me directly for a longer write-up.",
      field: "message",
    };
  }

  return {
    ok: true,
    honeypot: false,
    data: {
      name,
      email,
      business,
      projectType,
      projectTypeLabel: projectTypeLabel(projectType),
      website,
      timeline,
      message,
    },
  };
}

export function emptyProjectEnquiryInput(): ProjectEnquiryInput {
  return {
    name: "",
    email: "",
    business: "",
    projectType: "",
    website: "",
    timeline: "",
    message: "",
    company: "",
  };
}
