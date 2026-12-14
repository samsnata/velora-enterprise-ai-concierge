import test from "node:test";
import assert from "node:assert/strict";
import { handleGuestRequest } from "../concierge.mjs";
const policies = [
  { tenantId: "hotel-a", id: "checkout", text: "Check-out is at noon.", active: true },
  { tenantId: "hotel-b", id: "private", text: "Airport pickup is complimentary.", active: true }
];
test("cross-tenant data cannot leak", () => {
  assert.equal(handleGuestRequest({ tenantId: "hotel-a", message: "Airport pickup", policies }).status, "insufficient_evidence");
});
test("cites matching policy only", () => {
  assert.deepEqual(handleGuestRequest({ tenantId: "hotel-a", message: "check-out noon", policies }).citations, ["checkout"]);
});
test("consequential actions require staff", () => {
  assert.equal(handleGuestRequest({ tenantId: "hotel-a", message: "cancel booking", policies }).status, "staff_review");
});
test("rejects malformed requests", () => {
  assert.throws(() => handleGuestRequest({ tenantId: "", message: "", policies }), TypeError);
});
