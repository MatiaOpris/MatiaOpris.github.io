/** Input hygiene for the idea box. Pure functions, no React. */

// Control, zero-width and bidi-override characters can spoof text or break mail clients.
const UNSAFE_CHARS =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
const ACCESS_KEY_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const LIMITS = { title: 100, details: 1200, from: 120 } as const;

export const isEmail = (value: string) => EMAIL_RE.test(value);
export const isAccessKey = (value: string) => ACCESS_KEY_RE.test(value);

/** Normalise line endings, strip unsafe characters, collapse blank runs and cap the length. */
export function clean(value: string, max: number) {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(UNSAFE_CHARS, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

export type IdeaDraft = { kind: string; title: string; details: string; from: string };

export const EMPTY_DRAFT: IdeaDraft = { kind: "Web app", title: "", details: "", from: "" };

export type Idea = {
  subject: string;
  message: string;
  /** Reply address, only when the visitor typed a valid email. */
  email: string;
  isComplete: boolean;
};

/** Turn raw form input into a safe, ready-to-send idea. */
export function normalizeIdea(draft: IdeaDraft): Idea {
  const title = clean(draft.title, LIMITS.title).replace(/\n/g, " ");
  const details = clean(draft.details, LIMITS.details);
  const from = clean(draft.from, LIMITS.from).replace(/\n/g, " ");

  const message = [
    `Type: ${draft.kind}`,
    `Idea: ${title}`,
    `Description: ${details}`,
    from ? `\nReply to: ${from}` : "",
  ]
    .join("\n")
    .trim();

  return {
    subject: `Project idea: ${title}`,
    message,
    email: isEmail(from) ? from : "",
    isComplete: Boolean(title && details),
  };
}
