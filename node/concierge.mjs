/**
 * Concierge domain boundary: tenant-safe evidence retrieval and safe escalation.
 * This deterministic baseline does not fabricate LLM functionality.
 */
const WORDS = /[\p{L}\p{N}]+/gu;
const SENSITIVE = new Set(["cancel", "refund", "charge", "book", "unlock", "change"]);
export function tokenize(value) {
  return new Set((value.toLocaleLowerCase("en").match(WORDS) ?? []));
}
export function handleGuestRequest({ tenantId, message, policies }) {
  if (typeof tenantId !== "string" || !tenantId.trim() ||
      typeof message !== "string" || !message.trim() ||
      message.length > 2000 || !Array.isArray(policies) || policies.length > 1000) {
    throw new TypeError("Invalid request");
  }
  const terms = tokenize(message);
  if ([...terms].some(word => SENSITIVE.has(word))) {
    return { status: "staff_review", response: "An authorized team member must approve this request.", citations: [] };
  }
  const results = policies
    .filter(p => p?.tenantId === tenantId && p.active === true &&
            typeof p.id === "string" && typeof p.text === "string")
    .map(p => ({ policy: p, score: [...terms].filter(word => tokenize(p.text).has(word)).length }))
    .filter(row => row.score > 0)
    .sort((a, b) => b.score - a.score || a.policy.id.localeCompare(b.policy.id));
  if (!results.length) {
    return { status: "insufficient_evidence", response: "No verified property policy matches that request.", citations: [] };
  }
  return { status: "answered", response: results[0].policy.text, citations: [results[0].policy.id] };
}
