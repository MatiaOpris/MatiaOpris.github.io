import { PROFILE } from "@/content";
import { isAccessKey, type Idea } from "./sanitize";

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 10_000;
const COOLDOWN_MS = 60_000;
const COOLDOWN_KEY = "mo-idea-last";
const MAX_MAILTO_LENGTH = 1800;

/** Thrown with a message that is safe to show to visitors (never server-provided text). */
export class DeliveryError extends Error {}

/** Direct sending needs a valid Web3Forms key; without one the visitor's email app is used instead. */
export const canSendDirect = () => isAccessKey(PROFILE.web3formsKey);

function readLastSent() {
  try {
    return Number(localStorage.getItem(COOLDOWN_KEY)) || 0;
  } catch {
    return 0;
  }
}

export const isOnCooldown = () => Date.now() - readLastSent() < COOLDOWN_MS;

function markSent() {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
  } catch {
    /* storage unavailable */
  }
}

/** Open the visitor's email app with the idea pre-filled. Everything is URL-encoded and length-capped. */
export function openMailApp({ subject, message }: Idea) {
  const base = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=`;
  let body = message;
  // Mail clients and browsers truncate very long mailto links.
  while (base.length + encodeURIComponent(body).length > MAX_MAILTO_LENGTH && body.length > 50)
    body = body.slice(0, -50);
  window.location.href = base + encodeURIComponent(body);
}

/** Send the idea through Web3Forms (free form-to-email service). Throws DeliveryError on failure. */
export async function sendViaWeb3Forms({ subject, message, email }: Idea) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: PROFILE.web3formsKey,
        subject,
        from_name: "Portfolio idea box",
        message,
        ...(email ? { email } : {}),
      }),
    });
    const json = await response.json().catch(() => null);
    if (!response.ok || !json?.success) {
      throw new DeliveryError(
        response.status === 429
          ? "Too many requests right now."
          : "The message could not be delivered.",
      );
    }
    markSent();
  } catch (error) {
    if (error instanceof DeliveryError) throw error;
    if (error instanceof DOMException && error.name === "AbortError")
      throw new DeliveryError("The request timed out.");
    throw new DeliveryError("Could not send the idea.");
  } finally {
    clearTimeout(timeout);
  }
}
