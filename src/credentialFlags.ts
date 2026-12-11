/**
 * Flags on the salted-hash credential sample.
 * signature is always not-checked. Not a W3C credential.
 */

import { SAMPLE_CREDENTIAL, present, verify } from "./credentials";
import { sha256 } from "./sha256";

/** SHA-256 of the empty string. NIST test vector. */
export const EMPTY_SHA256 =
  "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

export function emptySha256Matches(): boolean {
  return sha256("") === EMPTY_SHA256;
}

export function signatureUnchecked(): boolean {
  const shown = present(SAMPLE_CREDENTIAL, ["course"]);
  return verify(shown).signature === "not-checked";
}

export function sensitiveClaimKeys(): string[] {
  return SAMPLE_CREDENTIAL.claims.filter((claim) => claim.sensitive).map((claim) => claim.key);
}

export function hiddenWhenCourseOnly(): string[] {
  const shown = new Set(present(SAMPLE_CREDENTIAL, ["course"]).revealed.map((claim) => claim.key));
  return SAMPLE_CREDENTIAL.claims.filter((claim) => !shown.has(claim.key)).map((claim) => claim.key);
}

export function courseOnlyIsConsistent(): boolean {
  return verify(present(SAMPLE_CREDENTIAL, ["course"])).disclosureConsistent;
}
