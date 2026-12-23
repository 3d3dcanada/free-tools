/**
 * What the tools in app/growth-lab need from the page around them. This file is the
 * standalone build's side of the seam; the 3D3D site has its own copy of the same names.
 *
 * Nothing here is sent anywhere by default. Set these in a `.env` file (see `.env.example`).
 */

/** Where the feedback and correction forms post. `null` (the default) hides both forms. */
export const FEEDBACK_ENDPOINT: string | null = (import.meta.env.VITE_FEEDBACK_ENDPOINT ?? "").trim() || null;

/** What a valid acknowledgement reference from that endpoint looks like. */
export const FEEDBACK_RECEIPT = /^[A-Za-z0-9._:-]{1,100}$/;

/** A Cloudflare Turnstile site key, for an endpoint that verifies a human check. */
export const TURNSTILE_SITE_KEY: string | null = (import.meta.env.VITE_TURNSTILE_SITE_KEY ?? "").trim() || null;

/** Prefix for links from a tool to a page of the 3D3D site. */
export const SITE_BASE = "https://3d3d.ca";

/** The 3D3D site can turn a document into a link its customer opens; this copy has no server, so it renders nothing. */
export function SendBill(_props: { bill: unknown; problem: string; lang: "en" | "fr"; onProblem?: () => void }): null {
  return null;
}

/** The 3D3D site shows its row of 3D makers here; this copy has none. */
export function MakerShelf(_props: { lang?: "en" | "fr"; without?: string }): null {
  return null;
}

/** The 3D3D site shows its page visit count at the foot of a tool's How This Works sheet; this copy has no analytics. */
export function VisitCount(_props: { fr: boolean; className?: string }): null {
  return null;
}

/** Seller mode photo picker: the 3D3D site fills this with its own published work; this copy has none, so the picker hides. */
/** Academy unit photos: the 3D3D site supplies its own; this copy ships none. */
export const ACADEMY_UNIT_PHOTOS: { src: string; alt: string; altFr: string }[] = [];

export const SELLER_PHOTOS: { src: string; label: string }[] = [];

/** The 3D3D site can turn a business card into a printed one that opens on a tap; this copy has no printer, so it renders nothing. */
export function TapCard(_props: { lang: "en" | "fr"; place: "menu" | "after"; card: unknown }): null {
  return null;
}

/** The 3D3D site can keep a person's work and brand in their free account; this copy has no accounts, so both render nothing. */
export function KeepWork(_props: { onDevice?: boolean; className?: string; kind: string; name: string; value: unknown; valid: unknown; onLoad: unknown; pic?: unknown; lang: "en" | "fr" }): null {
  return null;
}
export function KeepBrand(_props: { value: unknown; onLoad: unknown; lang: "en" | "fr" }): null {
  return null;
}

/** Asked before a tool hands over a file. This copy never asks for anything. */
export async function mayTake(_kind?: string): Promise<boolean> {
  return true;
}

/** The one line that says what the tools ask for. */
export const FREE_LINE = {
  en: "Free, with no account and no limit.",
  fr: "Gratuit, sans compte et sans limite.",
};
